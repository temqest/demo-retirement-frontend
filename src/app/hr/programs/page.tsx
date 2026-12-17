"use client";

import * as React from "react";
import { Plus, RefreshCw } from "lucide-react";
import type { CampaignStatus } from "@/lib/hr-data";
import { useHrState } from "@/lib/use-hr-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function HrProgramsPage() {
  const { campaigns, cycleCampaignStatus, addCampaign } = useHrState();
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [targetCohort, setTargetCohort] = React.useState(
    "Ages 30–39 · All Departments"
  );
  const [format, setFormat] = React.useState("45-min virtual workshop");
  const [status, setStatus] = React.useState<CampaignStatus>("Scheduled");
  const [summary, setSummary] = React.useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    addCampaign({
      title: title.trim(),
      targetCohort: targetCohort.trim() || "All Employees",
      format: format.trim() || "Workshop",
      status,
      summary: summary.trim(),
    });
    setTitle("");
    setSummary("");
    setDialogOpen(false);
  };

  return (
    <div className="animate-editorial-enter space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">
            Targeted workplace initiatives
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Wellness programs &amp; campaigns
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Launch workshops and plain-language learning nudges matched to the
            readiness gaps surfaced in Cohort Analytics.
          </p>
        </div>

        <Button
          type="button"
          onClick={() => setDialogOpen(true)}
          className="self-start bg-[#0D3B40] text-white hover:bg-[#0A2F33] sm:self-auto"
        >
          <Plus className="size-4" />
          New campaign
        </Button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {campaigns.map((camp) => (
          <article
            key={camp.id}
            className="flex flex-col justify-between rounded-2xl border border-border bg-white p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <Badge
                  variant={
                    camp.status === "Active"
                      ? "teal"
                      : camp.status === "Scheduled"
                        ? "amber"
                        : "secondary"
                  }
                >
                  {camp.status}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {camp.enrolled} enrolled
                </span>
              </div>

              <h2 className="mt-3 font-serif text-xl font-medium leading-snug text-foreground">
                {camp.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-primary">
                {camp.targetCohort} · {camp.format}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {camp.summary}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
              <span className="text-xs text-muted-foreground">
                Click to update rollout status
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => cycleCampaignStatus(camp.id)}
              >
                <RefreshCw className="size-3.5" />
                Cycle status
              </Button>
            </div>
          </article>
        ))}
      </div>

      {/* Create Campaign Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">
              Create wellness campaign
            </DialogTitle>
            <DialogDescription>
              Plan a targeted workshop or learning nudge for a specific
              anonymized employee cohort.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreate} className="mt-2 space-y-4">
            <div>
              <label
                htmlFor="camp-title"
                className="block text-sm font-medium text-foreground"
              >
                Campaign title
              </label>
              <input
                id="camp-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Payday Automation Clinic"
                className="mt-1.5 flex h-10 w-full rounded-md border border-input bg-white px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="camp-cohort"
                  className="block text-sm font-medium text-foreground"
                >
                  Target cohort
                </label>
                <input
                  id="camp-cohort"
                  type="text"
                  value={targetCohort}
                  onChange={(e) => setTargetCohort(e.target.value)}
                  className="mt-1.5 flex h-10 w-full rounded-md border border-input bg-white px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                />
              </div>

              <div>
                <label
                  htmlFor="camp-status"
                  className="block text-sm font-medium text-foreground"
                >
                  Initial status
                </label>
                <select
                  id="camp-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as CampaignStatus)}
                  className="mt-1.5 flex h-10 w-full rounded-md border border-input bg-white px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <option value="Draft">Draft</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Active">Active</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="camp-format"
                className="block text-sm font-medium text-foreground"
              >
                Format
              </label>
              <input
                id="camp-format"
                type="text"
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="mt-1.5 flex h-10 w-full rounded-md border border-input bg-white px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              />
            </div>

            <div>
              <label
                htmlFor="camp-summary"
                className="block text-sm font-medium text-foreground"
              >
                Goal &amp; summary
              </label>
              <textarea
                id="camp-summary"
                required
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Describe which readiness gap this campaign addresses..."
                className="mt-1.5 w-full rounded-md border border-input bg-white p-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-[#0D3B40] text-white hover:bg-[#0A2F33]"
              >
                Save campaign
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
