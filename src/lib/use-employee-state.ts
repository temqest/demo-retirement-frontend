"use client";

import * as React from "react";
import {
  apiFetch,
  getStoredSession,
  notifyPortalSync,
  SYNC_EVENT,
} from "@/lib/api-client";
import {
  DEFAULT_CALCULATOR_INPUTS,
  LEARNING_GUIDES,
  type CalculatorInputs,
  type LearningGuide,
} from "@/lib/employee-data";

export interface EmployeeState {
  assessmentAnswers: Record<string, number>;
  assessmentScore: number | null;
  assessmentCompletedAt: string | null;
  calculator: CalculatorInputs;
  readGuideIds: string[];
  completedActionIds: string[];
  coachConsent: boolean;
}

interface EmployeeWorkspaceApiResponse {
  user: {
    email: string;
    displayName: string;
    role: string;
  };
  state: EmployeeState;
  publishedGuides: LearningGuide[];
}

const STORAGE_KEY = "project_retire_employee_state_v1";

const INITIAL_STATE: EmployeeState = {
  assessmentAnswers: {},
  assessmentScore: null,
  assessmentCompletedAt: null,
  calculator: DEFAULT_CALCULATOR_INPUTS,
  readGuideIds: [],
  completedActionIds: [],
  coachConsent: false,
};

function readStoredState(): EmployeeState {
  if (typeof window === "undefined") return INITIAL_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<EmployeeState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      calculator: {
        ...DEFAULT_CALCULATOR_INPUTS,
        ...(parsed.calculator ?? {}),
      },
    };
  } catch {
    return INITIAL_STATE;
  }
}

function writeStoredState(next: EmployeeState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function useEmployeeState() {
  const [state, setState] = React.useState<EmployeeState>(INITIAL_STATE);
  const [publishedGuides, setPublishedGuides] =
    React.useState<LearningGuide[]>(LEARNING_GUIDES);
  const [userEmail, setUserEmail] = React.useState<string>(
    "alex.rivera@company.com"
  );
  const [serverDisplayName, setServerDisplayName] = React.useState<
    string | null
  >(null);
  const [hydrated, setHydrated] = React.useState(false);

  const loadFromBackendOrLocal = React.useCallback(async () => {
    const session = getStoredSession();
    if (session?.accessToken) {
      setUserEmail(session.user.email);
      setServerDisplayName(session.user.displayName);
      try {
        const res = await apiFetch<EmployeeWorkspaceApiResponse>(
          "/employee/state"
        );
        setState(res.state);
        setPublishedGuides(res.publishedGuides);
        setUserEmail(res.user.email);
        setServerDisplayName(res.user.displayName);
        writeStoredState(res.state);
        setHydrated(true);
        return;
      } catch {
        // Fallback cleanly to local demo state if backend is unreachable
      }
    }

    setState(readStoredState());
    try {
      const storedEmail = sessionStorage.getItem("project_retire_demo_user");
      if (storedEmail) setUserEmail(storedEmail);
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    let active = true;
    const frame = requestAnimationFrame(() => {
      if (active) {
        void loadFromBackendOrLocal();
      }
    });

    const handleSync = () => {
      void loadFromBackendOrLocal();
    };
    window.addEventListener(SYNC_EVENT, handleSync);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      window.removeEventListener(SYNC_EVENT, handleSync);
    };
  }, [loadFromBackendOrLocal]);

  const updateState = React.useCallback(
    (updater: (prev: EmployeeState) => EmployeeState) => {
      setState((prev) => {
        const next = updater(prev);
        writeStoredState(next);
        return next;
      });
    },
    []
  );

  const applyServerWorkspace = React.useCallback(
    (res: EmployeeWorkspaceApiResponse) => {
      setState(res.state);
      setPublishedGuides(res.publishedGuides);
      writeStoredState(res.state);
      notifyPortalSync();
    },
    []
  );

  const saveAssessment = React.useCallback(
    (answers: Record<string, number>, score: number) => {
      updateState((prev) => ({
        ...prev,
        assessmentAnswers: answers,
        assessmentScore: score,
        assessmentCompletedAt: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        completedActionIds: prev.completedActionIds.includes(
          "complete_assessment"
        )
          ? prev.completedActionIds
          : [...prev.completedActionIds, "complete_assessment"],
      }));

      if (getStoredSession()?.accessToken) {
        void apiFetch<EmployeeWorkspaceApiResponse>("/employee/assessment", {
          method: "POST",
          body: JSON.stringify({ answers }),
        })
          .then(applyServerWorkspace)
          .catch(() => {});
      }
    },
    [applyServerWorkspace, updateState]
  );

  const saveCalculator = React.useCallback(
    (calculator: CalculatorInputs) => {
      updateState((prev) => ({
        ...prev,
        calculator,
        completedActionIds: prev.completedActionIds.includes("run_calculator")
          ? prev.completedActionIds
          : [...prev.completedActionIds, "run_calculator"],
      }));

      if (getStoredSession()?.accessToken) {
        void apiFetch<EmployeeWorkspaceApiResponse>("/employee/calculator", {
          method: "PUT",
          body: JSON.stringify(calculator),
        })
          .then(applyServerWorkspace)
          .catch(() => {});
      }
    },
    [applyServerWorkspace, updateState]
  );

  const toggleGuideRead = React.useCallback(
    (guideId: string) => {
      updateState((prev) => {
        const exists = prev.readGuideIds.includes(guideId);
        const nextRead = exists
          ? prev.readGuideIds.filter((id) => id !== guideId)
          : [...prev.readGuideIds, guideId];
        const nextActions =
          nextRead.length > 0 &&
          !prev.completedActionIds.includes("read_first_guide")
            ? [...prev.completedActionIds, "read_first_guide"]
            : prev.completedActionIds;
        return {
          ...prev,
          readGuideIds: nextRead,
          completedActionIds: nextActions,
        };
      });

      if (getStoredSession()?.accessToken) {
        void apiFetch<EmployeeWorkspaceApiResponse>(
          `/employee/guides/${encodeURIComponent(guideId)}/toggle`,
          { method: "POST" }
        )
          .then(applyServerWorkspace)
          .catch(() => {});
      }
    },
    [applyServerWorkspace, updateState]
  );

  const toggleActionMilestone = React.useCallback(
    (actionId: string) => {
      updateState((prev) => {
        const exists = prev.completedActionIds.includes(actionId);
        return {
          ...prev,
          completedActionIds: exists
            ? prev.completedActionIds.filter((id) => id !== actionId)
            : [...prev.completedActionIds, actionId],
        };
      });

      if (getStoredSession()?.accessToken) {
        void apiFetch<EmployeeWorkspaceApiResponse>(
          `/employee/milestones/${encodeURIComponent(actionId)}/toggle`,
          { method: "POST" }
        )
          .then(applyServerWorkspace)
          .catch(() => {});
      }
    },
    [applyServerWorkspace, updateState]
  );

  const setCoachConsent = React.useCallback(
    (consent: boolean) => {
      updateState((prev) => ({
        ...prev,
        coachConsent: consent,
      }));

      if (getStoredSession()?.accessToken) {
        void apiFetch<EmployeeWorkspaceApiResponse>("/employee/consent", {
          method: "PATCH",
          body: JSON.stringify({ consent }),
        })
          .then(applyServerWorkspace)
          .catch(() => {});
      }
    },
    [applyServerWorkspace, updateState]
  );

  const resetDemoData = React.useCallback(() => {
    writeStoredState(INITIAL_STATE);
    setState(INITIAL_STATE);

    if (getStoredSession()?.accessToken) {
      void apiFetch<EmployeeWorkspaceApiResponse>("/employee/reset", {
        method: "POST",
      })
        .then(applyServerWorkspace)
        .catch(() => {});
    }
  }, [applyServerWorkspace]);

  const displayName = React.useMemo(() => {
    if (serverDisplayName) return serverDisplayName;
    const localPart = userEmail.split("@")[0] || "Alex";
    return localPart
      .split(/[._-]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
  }, [serverDisplayName, userEmail]);

  return {
    state,
    publishedGuides,
    hydrated,
    userEmail,
    displayName,
    saveAssessment,
    saveCalculator,
    toggleGuideRead,
    toggleActionMilestone,
    setCoachConsent,
    resetDemoData,
  };
}
