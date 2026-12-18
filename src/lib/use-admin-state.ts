"use client";

import * as React from "react";
import {
  apiFetch,
  downloadAuthenticatedFile,
  getStoredSession,
  notifyPortalSync,
  SYNC_EVENT,
} from "@/lib/api-client";
import {
  INITIAL_AUDIT_EVENTS,
  INITIAL_MANAGED_KEYS,
  RBAC_POLICY_MATRIX,
  SECURITY_GUARDRAILS,
  SERVICE_HEALTH_ITEMS,
  type AuditEvent,
  type AuditOutcome,
  type AuditSeverity,
  type ManagedKey,
  type RbacPolicyRow,
  type SecurityGuardrail,
  type ServiceHealth,
} from "@/lib/admin-data";
import { LEARNING_GUIDES } from "@/lib/employee-data";

const ADMIN_STORAGE_KEY = "project_retire_admin_state_v1";

interface StoredAdminState {
  keys: ManagedKey[];
  auditEvents: AuditEvent[];
  lastBackupAt: string;
  publishedGuideIds: string[];
}

const DEFAULT_ADMIN_STATE: StoredAdminState = {
  keys: INITIAL_MANAGED_KEYS,
  auditEvents: INITIAL_AUDIT_EVENTS,
  lastBackupAt: "Today, 09:00 UTC (Automated)",
  publishedGuideIds: LEARNING_GUIDES.map((g) => g.id),
};

function readAdminState(): StoredAdminState {
  if (typeof window === "undefined") return DEFAULT_ADMIN_STATE;
  try {
    const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (!raw) return DEFAULT_ADMIN_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredAdminState>;
    return {
      keys:
        Array.isArray(parsed.keys) && parsed.keys.length > 0
          ? parsed.keys
          : INITIAL_MANAGED_KEYS,
      auditEvents:
        Array.isArray(parsed.auditEvents) && parsed.auditEvents.length > 0
          ? parsed.auditEvents
          : INITIAL_AUDIT_EVENTS,
      lastBackupAt: parsed.lastBackupAt ?? DEFAULT_ADMIN_STATE.lastBackupAt,
      publishedGuideIds: Array.isArray(parsed.publishedGuideIds)
        ? parsed.publishedGuideIds
        : DEFAULT_ADMIN_STATE.publishedGuideIds,
    };
  } catch {
    return DEFAULT_ADMIN_STATE;
  }
}

function writeAdminState(next: StoredAdminState) {
  try {
    localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
}

function nowUtcLabel() {
  const d = new Date();
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const min = String(d.getUTCMinutes()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd} ${hh}:${min} UTC`;
}

export function useAdminState() {
  const [state, setState] =
    React.useState<StoredAdminState>(DEFAULT_ADMIN_STATE);
  const [services, setServices] =
    React.useState<ServiceHealth[]>(SERVICE_HEALTH_ITEMS);
  const [guardrails, setGuardrails] =
    React.useState<SecurityGuardrail[]>(SECURITY_GUARDRAILS);
  const [rbacMatrix, setRbacMatrix] =
    React.useState<RbacPolicyRow[]>(RBAC_POLICY_MATRIX);
  const [adminEmail, setAdminEmail] = React.useState<string>(
    "patrick.admin@company.com"
  );
  const [serverDisplayName, setServerDisplayName] = React.useState<
    string | null
  >(null);

  const loadAdminData = React.useCallback(async () => {
    const session = getStoredSession();
    const canUseAdminApi =
      session?.accessToken && session.user.role === "admin";

    if (canUseAdminApi) {
      setAdminEmail(session.user.email);
      setServerDisplayName(session.user.displayName);
      try {
        const [overviewRes, securityRes, auditRes, contentRes] =
          await Promise.all([
            apiFetch<{
              services: ServiceHealth[];
              lastBackupAt: string;
            }>("/admin/overview"),
            apiFetch<{
              keys: ManagedKey[];
              guardrails: SecurityGuardrail[];
            }>("/admin/security"),
            apiFetch<{ events: AuditEvent[] }>("/admin/audit-logs"),
            apiFetch<{
              publishedGuideIds: string[];
              rbacMatrix: RbacPolicyRow[];
            }>("/admin/content"),
          ]);

        setServices(overviewRes.services);
        setGuardrails(securityRes.guardrails);
        setRbacMatrix(contentRes.rbacMatrix);
        setState({
          keys: securityRes.keys,
          auditEvents: auditRes.events,
          lastBackupAt: overviewRes.lastBackupAt,
          publishedGuideIds: contentRes.publishedGuideIds,
        });
        return;
      } catch {
        // Fallback to local state if backend is offline
      }
    }

    setState(readAdminState());
    try {
      const storedEmail = sessionStorage.getItem("project_retire_demo_user");
      const storedRole = sessionStorage.getItem("project_retire_demo_role");
      if (storedEmail && storedRole === "admin") {
        setAdminEmail(storedEmail);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    const frame = requestAnimationFrame(() => {
      if (active) {
        void loadAdminData();
      }
    });

    const handleSync = () => {
      void loadAdminData();
    };
    window.addEventListener(SYNC_EVENT, handleSync);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      window.removeEventListener(SYNC_EVENT, handleSync);
    };
  }, [loadAdminData]);

  const update = React.useCallback(
    (updater: (prev: StoredAdminState) => StoredAdminState) => {
      setState((prev) => {
        const next = updater(prev);
        writeAdminState(next);
        return next;
      });
    },
    []
  );

  const rotateKey = React.useCallback(
    (keyId: string) => {
      const session = getStoredSession();
      if (session?.accessToken && session.user.role === "admin") {
        void apiFetch<{ key: ManagedKey; auditEvent: AuditEvent }>(
          `/admin/keys/${encodeURIComponent(keyId)}/rotate`,
          { method: "POST" }
        )
          .then((res) => {
            setState((prev) => ({
              ...prev,
              keys: prev.keys.map((k) => (k.id === keyId ? res.key : k)),
              auditEvents: [res.auditEvent, ...prev.auditEvents],
            }));
            notifyPortalSync();
          })
          .catch(() => {});
        return;
      }

      const stamp = nowUtcLabel();
      const shortDate = new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      });

      update((prev) => {
        const target = prev.keys.find((k) => k.id === keyId);
        const nextVersion = target ? target.version + 1 : 2;
        const newEvent: AuditEvent = {
          id: `aud-${Date.now()}`,
          timestamp: stamp,
          actor: adminEmail,
          action: "KEY_ROTATION_TRIGGERED",
          resource: `${target?.service ?? "KMS"} · ${target?.name ?? keyId} (v${nextVersion})`,
          severity: "Info",
          outcome: "Allowed",
        };
        return {
          ...prev,
          keys: prev.keys.map((k) =>
            k.id === keyId
              ? { ...k, version: nextVersion, lastRotated: shortDate }
              : k
          ),
          auditEvents: [newEvent, ...prev.auditEvents],
        };
      });
    },
    [adminEmail, update]
  );

  const triggerBackupSnapshot = React.useCallback(() => {
    const session = getStoredSession();
    if (session?.accessToken && session.user.role === "admin") {
      void apiFetch<{ lastBackupAt: string; auditEvent: AuditEvent }>(
        "/admin/backups",
        { method: "POST" }
      )
        .then((res) => {
          setState((prev) => ({
            ...prev,
            lastBackupAt: res.lastBackupAt,
            auditEvents: [res.auditEvent, ...prev.auditEvents],
          }));
          notifyPortalSync();
        })
        .catch(() => {});
      return;
    }

    const stamp = nowUtcLabel();
    update((prev) => {
      const newEvent: AuditEvent = {
        id: `aud-${Date.now()}`,
        timestamp: stamp,
        actor: adminEmail,
        action: "MANUAL_RDS_SNAPSHOT_CREATED",
        resource: "rds-prod-retire (AES-256 KMS)",
        severity: "Info",
        outcome: "Allowed",
      };
      return {
        ...prev,
        lastBackupAt: `${stamp} (Manual)`,
        auditEvents: [newEvent, ...prev.auditEvents],
      };
    });
  }, [adminEmail, update]);

  const toggleGuidePublish = React.useCallback(
    (guideId: string, title: string) => {
      const session = getStoredSession();
      if (session?.accessToken && session.user.role === "admin") {
        void apiFetch<{
          publishedGuideIds: string[];
          auditEvent: AuditEvent;
        }>(`/admin/guides/${encodeURIComponent(guideId)}/publish`, {
          method: "PATCH",
        })
          .then((res) => {
            setState((prev) => ({
              ...prev,
              publishedGuideIds: res.publishedGuideIds,
              auditEvents: [res.auditEvent, ...prev.auditEvents],
            }));
            notifyPortalSync();
          })
          .catch(() => {});
        return;
      }

      const stamp = nowUtcLabel();
      update((prev) => {
        const isPublished = prev.publishedGuideIds.includes(guideId);
        const nextPublished = isPublished
          ? prev.publishedGuideIds.filter((id) => id !== guideId)
          : [...prev.publishedGuideIds, guideId];
        const newEvent: AuditEvent = {
          id: `aud-${Date.now()}`,
          timestamp: stamp,
          actor: adminEmail,
          action: isPublished ? "GUIDE_UNPUBLISHED" : "GUIDE_PUBLISHED",
          resource: `learning_hub.${guideId} ("${title.slice(0, 32)}...")`,
          severity: "Info",
          outcome: "Allowed",
        };
        return {
          ...prev,
          publishedGuideIds: nextPublished,
          auditEvents: [newEvent, ...prev.auditEvents],
        };
      });
    },
    [adminEmail, update]
  );

  const exportAuditJson = React.useCallback(
    async (
      outcome: "All" | AuditOutcome,
      severity: "All" | AuditSeverity,
      fallbackEvents: AuditEvent[]
    ) => {
      const params = new URLSearchParams();
      if (outcome !== "All") params.set("outcome", outcome);
      if (severity !== "All") params.set("severity", severity);
      const query = params.toString() ? `?${params.toString()}` : "";

      const downloaded = await downloadAuthenticatedFile(
        `/admin/audit-logs/export${query}`,
        "project-retire-audit-logs.json"
      );
      if (downloaded) {
        notifyPortalSync();
        return;
      }

      const json = JSON.stringify(fallbackEvents, null, 2);
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "project-retire-audit-logs.json";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    },
    []
  );

  const displayName = React.useMemo(() => {
    if (serverDisplayName) return serverDisplayName;
    const localPart = adminEmail.split("@")[0] || "Patrick Admin";
    return localPart
      .split(/[._-]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
  }, [adminEmail, serverDisplayName]);

  return {
    adminEmail,
    displayName,
    services,
    guardrails,
    rbacMatrix,
    keys: state.keys,
    auditEvents: state.auditEvents,
    lastBackupAt: state.lastBackupAt,
    publishedGuideIds: state.publishedGuideIds,
    rotateKey,
    triggerBackupSnapshot,
    toggleGuidePublish,
    exportAuditJson,
  };
}
