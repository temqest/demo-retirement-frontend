"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api-client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface GetStartedDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GetStartedDialog({
  open,
  onOpenChange,
}: GetStartedDialogProps) {
  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [serverSaved, setServerSaved] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubmitting(true);
    try {
      await apiFetch("/public/preview-signup", {
        method: "POST",
        body: JSON.stringify({ email: trimmed }),
        skipAuth: true,
      });
      setServerSaved(true);
    } catch {
      setServerSaved(false);
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const handleOpenChange = (nextOpen: boolean) => {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      setTimeout(() => {
        setSubmitted(false);
        setServerSaved(false);
        setEmail("");
      }, 200);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        {submitted ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckCircle2 className="size-6" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-medium text-foreground">
              You’re on the preview list
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {serverSaved ? (
                <>
                  We registered{" "}
                  <span className="font-medium text-foreground">{email}</span>{" "}
                  for preview updates. You can also sign in immediately to try
                  the Employee, HR, or Admin workspace.
                </>
              ) : (
                <>
                  This is an interactive design prototype for Project Retire. No
                  real account was created and{" "}
                  <span className="font-medium text-foreground">{email}</span>{" "}
                  was not stored.
                </>
              )}
            </p>
            <Button
              type="button"
              className="mt-6 w-full"
              onClick={() => handleOpenChange(false)}
            >
              Return to page
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Begin your readiness check</DialogTitle>
              <DialogDescription>
                Sign in with your employee email to access your private
                retirement readiness workspace.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="mt-2 space-y-4">
              <div>
                <label
                  htmlFor="employee-email"
                  className="block text-sm font-medium text-foreground"
                >
                  Work email
                </label>
                <input
                  id="employee-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 flex h-12 w-full rounded-md border border-input bg-white px-3.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-11 sm:text-sm"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="w-full"
              >
                {submitting ? "Submitting..." : "Continue"}
              </Button>

              <p className="text-center text-xs leading-relaxed text-muted-foreground">
                Already have access?{" "}
                <Link
                  href="/sign-in"
                  onClick={() => handleOpenChange(false)}
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Sign in to workspace
                </Link>
              </p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
