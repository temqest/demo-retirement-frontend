"use client";

import * as React from "react";
import { ShieldCheck } from "lucide-react";
import { RBAC_POLICY_MATRIX } from "@/lib/admin-data";
import { LEARNING_GUIDES } from "@/lib/employee-data";
import { useAdminState } from "@/lib/use-admin-state";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

export default function AdminContentPage() {
  const { publishedGuideIds, toggleGuidePublish } = useAdminState();

  return (
    <div className="animate-editorial-enter space-y-8">
      <div>
        <p className="text-sm font-medium text-primary">
          Platform governance &amp; access control
        </p>
        <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Content &amp; role governance
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Control which educational guides are live for employees and review
          Zero-Trust role boundaries across the platform.
        </p>
      </div>

      {/* Learning Guide Publish Controls */}
      <section className="rounded-2xl border border-border bg-white p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl font-medium text-foreground">
              Learning hub content
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Toggle publication status. Every change is automatically recorded
              in Audit Logs.
            </p>
          </div>
          <Badge variant="teal">
            {publishedGuideIds.length} of {LEARNING_GUIDES.length} published
          </Badge>
        </div>

        <div className="mt-6 divide-y divide-border border-t border-border">
          {LEARNING_GUIDES.map((guide) => {
            const published = publishedGuideIds.includes(guide.id);
            return (
              <div
                key={guide.id}
                className="flex items-center justify-between gap-4 py-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-[#9A6812]">
                      {guide.category}
                    </span>
                    <Badge variant={published ? "teal" : "secondary"}>
                      {published ? "Published" : "Draft"}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {guide.title}
                  </p>
                </div>

                <Switch
                  checked={published}
                  onCheckedChange={() => toggleGuidePublish(guide.id, guide.title)}
                  aria-label={`Toggle publication for ${guide.title}`}
                  className="data-[state=checked]:bg-primary"
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* RBAC Policy Matrix */}
      <section className="rounded-2xl border border-border bg-white p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl font-medium text-foreground">
              Role-Based Access Control (RBAC) matrix
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Enforced at both the API authorization layer and PostgreSQL
              Row-Level Security.
            </p>
          </div>
          <ShieldCheck className="size-5 text-primary" />
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-border text-xs font-medium text-muted-foreground">
                <th className="pb-3 pr-4">Role</th>
                <th className="pb-3 px-3">Permitted scope</th>
                <th className="pb-3 px-3">PII boundary</th>
                <th className="pb-3 pl-3">Authentication</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {RBAC_POLICY_MATRIX.map((row) => (
                <tr key={row.role}>
                  <td className="whitespace-nowrap py-3.5 pr-4 font-semibold text-foreground">
                    {row.role}
                  </td>
                  <td className="py-3.5 px-3 text-muted-foreground">
                    {row.scope}
                  </td>
                  <td className="py-3.5 px-3 font-medium text-primary">
                    {row.piiAccess}
                  </td>
                  <td className="whitespace-nowrap py-3.5 pl-3 text-muted-foreground">
                    {row.authRequirement}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
