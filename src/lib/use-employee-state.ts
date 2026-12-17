"use client";

import * as React from "react";
import {
  DEFAULT_CALCULATOR_INPUTS,
  type CalculatorInputs,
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
  const [userEmail, setUserEmail] = React.useState<string>("alex.rivera@company.com");
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setState(readStoredState());
      try {
        const storedEmail = sessionStorage.getItem("project_retire_demo_user");
        if (storedEmail) setUserEmail(storedEmail);
      } catch {
        // Ignore storage errors
      }
      setHydrated(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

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
        completedActionIds: prev.completedActionIds.includes("complete_assessment")
          ? prev.completedActionIds
          : [...prev.completedActionIds, "complete_assessment"],
      }));
    },
    [updateState]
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
    },
    [updateState]
  );

  const toggleGuideRead = React.useCallback(
    (guideId: string) => {
      updateState((prev) => {
        const exists = prev.readGuideIds.includes(guideId);
        const nextRead = exists
          ? prev.readGuideIds.filter((id) => id !== guideId)
          : [...prev.readGuideIds, guideId];
        const nextActions =
          nextRead.length > 0 && !prev.completedActionIds.includes("read_first_guide")
            ? [...prev.completedActionIds, "read_first_guide"]
            : prev.completedActionIds;
        return {
          ...prev,
          readGuideIds: nextRead,
          completedActionIds: nextActions,
        };
      });
    },
    [updateState]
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
    },
    [updateState]
  );

  const setCoachConsent = React.useCallback(
    (consent: boolean) => {
      updateState((prev) => ({
        ...prev,
        coachConsent: consent,
      }));
    },
    [updateState]
  );

  const resetDemoData = React.useCallback(() => {
    writeStoredState(INITIAL_STATE);
    setState(INITIAL_STATE);
  }, []);

  const displayName = React.useMemo(() => {
    const localPart = userEmail.split("@")[0] || "Alex";
    return localPart
      .split(/[._-]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
  }, [userEmail]);

  return {
    state,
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
