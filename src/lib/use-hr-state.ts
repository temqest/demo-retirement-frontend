"use client";

import * as React from "react";
import { getReadinessTier } from "@/lib/employee-data";
import {
  INITIAL_CAMPAIGNS,
  INITIAL_COACHING_REQUESTS,
  type CampaignStatus,
  type CoachingRequest,
  type CoachingStatus,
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
  const [liveEmployeeReq, setLiveEmployeeReq] =
    React.useState<CoachingRequest | null>(null);
  const [hrEmail, setHrEmail] = React.useState<string>(
    "claire.santos@company.com"
  );

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => {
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
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const coachingRequests = React.useMemo(() => {
    const base = liveEmployeeReq
      ? [liveEmployeeReq, ...INITIAL_COACHING_REQUESTS]
      : INITIAL_COACHING_REQUESTS;
    return base.map((req) => ({
      ...req,
      status: stored.coachingStatuses[req.id] ?? req.status,
    }));
  }, [liveEmployeeReq, stored.coachingStatuses]);

  const updateCoachingStatus = React.useCallback(
    (id: string, status: CoachingStatus) => {
      setStored((prev) => {
        const next: StoredHrState = {
          ...prev,
          coachingStatuses: { ...prev.coachingStatuses, [id]: status },
        };
        writeHrState(next);
        return next;
      });
    },
    []
  );

  const cycleCampaignStatus = React.useCallback((id: string) => {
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
  }, []);

  const addCampaign = React.useCallback(
    (campaign: Omit<WellnessCampaign, "id" | "enrolled">) => {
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

  const displayName = React.useMemo(() => {
    const localPart = hrEmail.split("@")[0] || "Claire Santos";
    return localPart
      .split(/[._-]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
  }, [hrEmail]);

  return {
    hrEmail,
    displayName,
    coachingRequests,
    campaigns: stored.campaigns,
    hasLiveEmployeeConsent: Boolean(liveEmployeeReq),
    updateCoachingStatus,
    cycleCampaignStatus,
    addCampaign,
  };
}
