"use client";

import { useState } from "react";
import { RotateCcw, Check, X, ExternalLink, GitCompare, Loader2, Shield, ChevronDown, ChevronUp } from "lucide-react";
import type { AgentProposal } from "@/types";
import StatusBadge from "./StatusBadge";
import ActorBadge from "./ActorBadge";

interface ProposalCardProps {
  proposal: AgentProposal;
  approved: boolean;
  approving: boolean;
  onApprove: () => void;
  onDismiss: () => void;
}

const RISK_STATUS = { low: "success", medium: "warning", high: "error" } as const;

export default function ProposalCard({
  proposal, approved, approving, onApprove, onDismiss,
}: ProposalCardProps) {
  const [showWontChange, setShowWontChange] = useState(false);

  if (approved) {
    return (
      <div className="panel-slide flex flex-col h-full overflow-y-auto">
        <RecoveryComplete />
      </div>
    );
  }

  return (
    <div className="panel-slide flex flex-col h-full overflow-y-auto">
      {/* Header */}
      <div className="px-4 py-3 border-b border-rw-border sticky top-0 bg-rw-card z-10">
        <div className="flex items-center gap-2 mb-1">
          <RotateCcw className="w-3.5 h-3.5 text-blue-400" />
          <h3 className="text-sm font-semibold text-rw-text">Agent Proposal</h3>
          <span className="ml-auto">
            <ActorBadge actor="agent" size="xs" />
          </span>
        </div>
        <p className="text-xs font-medium text-rw-text">{proposal.title}</p>
      </div>

      <div className="flex flex-col gap-4 p-4">
        {/* CLI command */}
        <div className="rounded-lg border border-rw-border bg-rw-bg px-3 py-2">
          <p className="text-[10px] text-rw-text-3 uppercase tracking-widest mb-1">Command</p>
          <code className="text-xs mono text-green-300 break-all">{proposal.cliCommand}</code>
        </div>

        {/* Approval requirement */}
        {proposal.requiresApproval && (
          <div className="flex items-start gap-2 px-3 py-2 rounded-lg border border-amber-900/60 bg-amber-950/40">
            <Shield className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-amber-300 font-medium">Human approval required</p>
              <p className="text-[11px] text-amber-300/70 mt-0.5 leading-relaxed">
                This action affects production infrastructure. The Agent can suggest and prepare changes, but production-impacting actions require your approval.
              </p>
            </div>
          </div>
        )}

        {/* What will change */}
        <div>
          <p className="text-[10px] uppercase tracking-widest text-rw-text-3 font-semibold mb-2">
            What will change
          </p>
          <div className="flex flex-col gap-1.5">
            {proposal.whatWillChange.map((item, i) => (
              <div key={i} className="flex gap-2 text-xs">
                <span className="text-amber-400 flex-shrink-0 mt-0.5">+</span>
                <span className="text-rw-text-2 leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* What won't change (collapsible) */}
        <div>
          <button
            onClick={() => setShowWontChange(!showWontChange)}
            className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-rw-text-3 font-semibold hover:text-rw-text-2"
          >
            What will not change
            {showWontChange ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
          {showWontChange && (
            <div className="flex flex-col gap-1.5 mt-2">
              {proposal.whatWontChange.map((item, i) => (
                <div key={i} className="flex gap-2 text-xs">
                  <span className="text-rw-text-3 flex-shrink-0 mt-0.5">-</span>
                  <span className="text-rw-text-3 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Services affected */}
        <div>
          <p className="text-[10px] uppercase tracking-widest text-rw-text-3 font-semibold mb-1.5">
            Services affected
          </p>
          <div className="flex gap-1.5">
            {proposal.servicesAffected.map((s) => (
              <span key={s} className="mono text-xs px-2 py-0.5 rounded border border-rw-border bg-rw-surface text-rw-text-2">
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Expected outcome */}
        <div>
          <p className="text-[10px] uppercase tracking-widest text-rw-text-3 font-semibold mb-1.5">
            Expected outcome
          </p>
          <p className="text-xs text-rw-text-2 leading-relaxed">{proposal.expectedOutcome}</p>
        </div>

        {/* Risk + Reversibility */}
        <div className="flex gap-2">
          <StatusBadge status={RISK_STATUS[proposal.riskLevel]} label={`Risk: ${proposal.riskLevel}`} size="xs" />
          <StatusBadge status="success" label={`Reversible: ${proposal.reversibility}`} size="xs" />
        </div>

        {/* Action buttons */}
        <div className="flex flex-col gap-2 pt-1">
          {/* Primary: Approve */}
          <button
            onClick={onApprove}
            disabled={approving}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-green-700 text-white text-sm font-medium hover:bg-green-600 disabled:opacity-60 active:scale-[.98]"
          >
            {approving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Applying rollback...
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                Approve rollback
              </>
            )}
          </button>

          {/* Secondary actions */}
          <div className="flex gap-2">
            <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-rw-border bg-rw-surface text-rw-text-2 text-xs font-medium hover:border-rw-border-2 hover:text-rw-text">
              <ExternalLink className="w-3 h-3" />
              Open logs
            </button>
            <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-rw-border bg-rw-surface text-rw-text-2 text-xs font-medium hover:border-rw-border-2 hover:text-rw-text">
              <GitCompare className="w-3 h-3" />
              Compare deploys
            </button>
          </div>

          {/* Dismiss */}
          <button
            onClick={onDismiss}
            className="flex items-center justify-center gap-1.5 w-full px-3 py-1.5 text-xs text-rw-text-3 hover:text-rw-text-2"
          >
            <X className="w-3 h-3" />
            Dismiss proposal
          </button>
        </div>
      </div>
    </div>
  );
}

function RecoveryComplete() {
  return (
    <div className="flex flex-col gap-3 p-4">
      {/* Recovery banner */}
      <div className="rounded-lg border border-green-900/60 bg-green-950/60 px-3 py-3">
        <div className="flex items-center gap-2 mb-1">
          <Check className="w-4 h-4 text-green-400" />
          <span className="text-sm font-semibold text-green-300">Rollback completed</span>
        </div>
        <p className="text-xs text-green-300/70">api is running deployment v183. Recovery confirmed.</p>
      </div>

      {/* Recovery checklist */}
      <div className="rounded-lg border border-rw-border bg-rw-card p-3 flex flex-col gap-2">
        <p className="text-[10px] uppercase tracking-widest text-rw-text-3 font-semibold mb-1">
          Recovery sequence
        </p>
        {[
          { label: "Rollback to v183 complete",     time: "14:21:58", done: true },
          { label: "Healthchecks passing",           time: "14:22:10", done: true },
          { label: "Memory returned to baseline",    time: "14:22:45", done: true },
          { label: "Restart count stabilized",       time: "14:22:45", done: true },
          { label: "Incident summary ready",         time: "14:23:00", done: true },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-2.5">
            <div className="w-4 h-4 rounded-full bg-green-950 border border-green-900/60 flex items-center justify-center flex-shrink-0">
              <Check className="w-2.5 h-2.5 text-green-400" />
            </div>
            <span className="text-xs text-rw-text-2 flex-1">{item.label}</span>
            <span className="mono text-[10px] text-rw-text-3">{item.time}</span>
          </div>
        ))}
      </div>

      {/* Post-incident note */}
      <div className="rounded-lg border border-rw-border-2 bg-rw-surface p-3">
        <p className="text-[10px] uppercase tracking-widest text-rw-text-3 font-semibold mb-1.5">Next steps</p>
        <div className="flex flex-col gap-1.5 text-xs text-rw-text-3">
          <p>Review the memory profile of v184 before re-deploying.</p>
          <p>Consider setting a memory limit alert at 70% for early detection.</p>
          <p>Check the NODE_OPTIONS change at 14:12:58 for interaction effects.</p>
        </div>
      </div>
    </div>
  );
}
