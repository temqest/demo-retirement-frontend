"use client";

import * as React from "react";
import {
  apiFetch,
  downloadAuthenticatedFile,
  getStoredSession,
  notifyPortalSync,
  SYNC_EVENT,
} from "@/lib/api-client";
import { getReadinessTier } from "@/lib/employee-data";
import {
  buildAnonymizedCsv,
  COHORT_RECORDS,
  INITIAL_CAMPAIGNS,
  INITIAL_COACHING_REQUESTS,
  type AgeBracket,
  type CampaignStatus,
  type CoachingRequest,
  type CoachingStatus,
  type CohortRecord,
  type Department,
  type WellnessCampaign,
} from "@/lib/hr-data";

const HR_STORAGE_KEY = "project_retire_hr_state_v1";
const EMPLOYEE_STORAGE_KEY = "project_retire_employee_state_v1";

interface StoredHrState {
  coachingStatuses: Record<string, CoachingStatus>;
  campaigns: WellnessCampaign[];
}

const DEFAULT_HR_STATE: StoredHrState = {
  coachingStatuses: {},
  campaigns: INITIAL_CAMPAIGNS,
};

function readHrState(): StoredHrState {
  if (typeof window === "undefined") return DEFAULT_HR_STATE;
  try {
    const raw = localStorage.getItem(HR_STORAGE_KEY);
    if (!raw) return DEFAULT_HR_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredHrState>;
    return {
      coachingStatuses: parsed.coachingStatuses ?? {},
      campaigns:
        Array.isArray(parsed.campaigns) && parsed.campaigns.length > 0
          ? parsed.campaigns
          : INITIAL_CAMPAIGNS,
    };
  } catch {
    return DEFAULT_HR_STATE;
  }
}

function writeHrState(next: StoredHrState) {
  try {
    localStorage.setItem(HR_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
}

function readLiveEmployeeConsentRequest(): CoachingRequest | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(EMPLOYEE_STORAGE_KEY);
    if (!raw) return null;
    const emp = JSON.parse(raw) as {
      coachConsent?: boolean;
      assessmentScore?: number | null;
      assessmentCompletedAt?: string | null;
    };
    if (!emp.coachConsent) return null;

    const score = emp.assessmentScore ?? 65;
    const tier = getReadinessTier(score);

    return {
      id: "req-live-employee",
      maskedCode: "EMP-DEMO",
      department: "Engineering",
      ageBracket: "30–39",
      readinessScore: score,
      readinessTier: tier.label,
      primaryTopic: "Opted in via Employee Privacy & Settings",
      requestedAt: emp.assessmentCompletedAt ?? "Just now",
      status: "Pending",
      talkingPoints: [
        ...tier.recommendations.slice(0, 2),
        "Synced live from the Employee Dashboard consent toggle — raw salary and exact balances remain hidden.",
      ],
      isLiveEmployeeSync: true,
    };
  } catch {
    return null;
  }
}

export function useHrState() {
  const [stored, setStored] = React.useState<StoredHrState>(DEFAULT_HR_STATE);
  const [cohorts, setCohorts] = React.useState<CohortRecord[]>(COHORT_RECORDS);
  const [serverRequests, setServerRequests] = React.useState<
    CoachingRequest[] | null
  >(null);
  const [serverHasLiveConsent, setServerHasLiveConsent] = React.useState<
    boolean | null
  >(null);
  const [liveEmployeeReq, setLiveEmployeeReq] =
    React.useState<CoachingRequest | null>(null);
  const [hrEmail, setHrEmail] = React.useState<string>(
    "claire.santos@company.com"
  );
  const [serverDisplayName, setServerDisplayName] = React.useState<
    string | null
  >(null);

  const loadHrData = React.useCallback(async () => {
    const session = getStoredSession();
    const canUseHrApi =
      session?.accessToken &&
      (session.user.role === "hr" || session.user.role === "admin");

    if (canUseHrApi) {
      setHrEmail(session.user.email);
      setServerDisplayName(session.user.displayName);
      try {
        const [cohortsRes, coachingRes, campaignsRes] = await Promise.all([
          apiFetch<{ records: CohortRecord[] }>("/hr/cohorts"),
          apiFetch<{
            requests: CoachingRequest[];
            hasLiveEmployeeConsent: boolean;
          }>("/hr/coaching"),
          apiFetch<{ campaigns: WellnessCampaign[] }>("/hr/campaigns"),
        ]);

        setCohorts(cohortsRes.records);
        setServerRequests(coachingRes.requests);
        setServerHasLiveConsent(coachingRes.hasLiveEmployeeConsent);
        setStored((prev) => ({
          ...prev,
          campaigns: campaignsRes.campaigns,
        }));
        return;
      } catch {
        // Fallback to local state if backend is offline
      }
    }

    setServerRequests(null);
    setServerHasLiveConsent(null);
    setStored(readHrState());
    setLiveEmployeeReq(readLiveEmployeeConsentRequest());
    try {
      const storedEmail = sessionStorage.getItem("project_retire_demo_user");
      const storedRole = sessionStorage.getItem("project_retire_demo_role");
      if (storedEmail && storedRole === "hr") {
        setHrEmail(storedEmail);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    const frame = requestAnimationFrame(() => {
      if (active) {
        void loadHrData();
      }
    });

    const handleSync = () => {
      void loadHrData();
    };
    window.addEventListener(SYNC_EVENT, handleSync);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      window.removeEventListener(SYNC_EVENT, handleSync);
    };
  }, [loadHrData]);

  const coachingRequests = React.useMemo(() => {
    if (serverRequests) return serverRequests;
    const base = liveEmployeeReq
      ? [liveEmployeeReq, ...INITIAL_COACHING_REQUESTS]
      : INITIAL_COACHING_REQUESTS;
    return base.map((req) => ({
      ...req,
      status: stored.coachingStatuses[req.id] ?? req.status,
    }));
  }, [liveEmployeeReq, serverRequests, stored.coachingStatuses]);

  const updateCoachingStatus = React.useCallback(
    (id: string, status: CoachingStatus) => {
      if (serverRequests) {
        setServerRequests((prev) =>
          prev
            ? prev.map((r) => (r.id === id ? { ...r, status } : r))
            : prev
        );
        void apiFetch<{ request: CoachingRequest }>(
          `/hr/coaching/${encodeURIComponent(id)}/status`,
          {
            method: "PATCH",
            body: JSON.stringify({ status }),
          }
        )
          .then(() => notifyPortalSync())
          .catch(() => {});
        return;
      }

      setStored((prev) => {
        const next: StoredHrState = {
          ...prev,
          coachingStatuses: { ...prev.coachingStatuses, [id]: status },
        };
        writeHrState(next);
        return next;
      });
    },
    [serverRequests]
  );

  const cycleCampaignStatus = React.useCallback(
    (id: string) => {
      const order: CampaignStatus[] = ["Draft", "Scheduled", "Active"];
      setStored((prev) => {
        const next: StoredHrState = {
          ...prev,
          campaigns: prev.campaigns.map((c) => {
            if (c.id !== id) return c;
            const idx = order.indexOf(c.status);
            return { ...c, status: order[(idx + 1) % order.length] };
          }),
        };
        writeHrState(next);
        return next;
      });

      const session = getStoredSession();
      if (
        session?.accessToken &&
        (session.user.role === "hr" || session.user.role === "admin")
      ) {
        void apiFetch<{ campaign: WellnessCampaign }>(
          `/hr/campaigns/${encodeURIComponent(id)}/status`,
          {
            method: "PATCH",
            body: JSON.stringify({}),
          }
        )
          .then(() => notifyPortalSync())
          .catch(() => {});
      }
    },
    []
  );

  const addCampaign = React.useCallback(
    (campaign: Omit<WellnessCampaign, "id" | "enrolled">) => {
      const session = getStoredSession();
      if (
        session?.accessToken &&
        (session.user.role === "hr" || session.user.role === "admin")
      ) {
        void apiFetch<{ campaign: WellnessCampaign }>("/hr/campaigns", {
          method: "POST",
          body: JSON.stringify(campaign),
        })
          .then((res) => {
            setStored((prev) => ({
              ...prev,
              campaigns: [res.campaign, ...prev.campaigns],
            }));
            notifyPortalSync();
          })
          .catch(() => {});
        return;
      }

      setStored((prev) => {
        const next: StoredHrState = {
          ...prev,
          campaigns: [
            {
              ...campaign,
              id: `camp-${Date.now()}`,
              enrolled: 0,
            },
            ...prev.campaigns,
          ],
        };
        writeHrState(next);
        return next;
      });
    },
    []
  );

  const exportCohortsCsv = React.useCallback(
    async (
      department: "All" | Department,
      ageBracket: "All" | AgeBracket,
      filteredFallback: CohortRecord[]
    ) => {
      const params = new URLSearchParams();
      if (department !== "All") params.set("department", department);
      if (ageBracket !== "All") params.set("ageBracket", ageBracket);
      const query = params.toString() ? `?${params.toString()}` : "";

      const downloaded = await downloadAuthenticatedFile(
        `/hr/cohorts/export${query}`,
        "project-retire-anonymized-cohorts.csv"
      );
      if (downloaded) return;

      const csv = buildAnonymizedCsv(filteredFallback);
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "project-retire-anonymized-cohorts.csv";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    },
    []
  );

  const displayName = React.useMemo(() => {
    if (serverDisplayName) return serverDisplayName;
    const localPart = hrEmail.split("@")[0] || "Claire Santos";
    return localPart
      .split(/[._-]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
  }, [hrEmail, serverDisplayName]);

  return {
    hrEmail,
    displayName,
    cohorts,
    coachingRequests,
    campaigns: stored.campaigns,
    hasLiveEmployeeConsent:
      serverHasLiveConsent !== null
        ? serverHasLiveConsent
        : Boolean(liveEmployeeReq),
    updateCoachingStatus,
    cycleCampaignStatus,
    addCampaign,
    exportCohortsCsv,
  };
}
