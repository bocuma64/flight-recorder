"use client";

import { Info, GitBranch } from "lucide-react";
import type { TimelineEvent, AgentDiagnosis, AgentProposal } from "@/types";
import AgentDiagnosisPanel from "./AgentDiagnosisPanel";
import ProposalCard from "./ProposalCard";
import SummaryCard from "./SummaryCard";
import ActorBadge from "./ActorBadge";
import StatusBadge from "./StatusBadge";

interface DetailPanelProps {
  selectedEvent: TimelineEvent | null;
  diagnosis: AgentDiagnosis;
  proposal: AgentProposal;
  summary: string;
  approved: boolean;
  approving: boolean;
  showSummary: boolean;
  activeView: "event" | "diagnosis" | "proposal" | "summary" | null;
  onViewDiagnosis: () => void;
  onViewProposal: () => void;
  onApprove: () => void;
  onDismiss: () => void;
}

const SEVERITY_STATUS = {
  info: "info", success: "success", warning: "warning", error: "error",
} as const;

export default function DetailPanel({
  selectedEvent, diagnosis, proposal, summary,
  approved, approving, showSummary, activeView,
  onViewDiagnosis, onViewProposal, onApprove, onDismiss,
}: DetailPanelProps) {
  // Summary always wins when triggered
  if (showSummary && activeView === "summary") {
    return <SummaryCard summary={summary} />;
  }

  // Agent diagnosis event or explicit view
  if (activeView === "diagnosis" || selectedEvent?.id === "e9") {
    return (
      <AgentDiagnosisPanel diagnosis={diagnosis} onViewProposal={onViewProposal} />
    );
  }

  // Proposal event or explicit view
  if (activeView === "proposal" || selectedEvent?.id === "e10") {
    return (
      <ProposalCard
        proposal={proposal}
        approved={approved}
        approving={approving}
        onApprove={onApprove}
        onDismiss={onDismiss}
      />
    );
  }

  // Summary event
  if (selectedEvent?.id === "e16") {
    return <SummaryCard summary={summary} />;
  }

  // Generic event detail
  if (selectedEvent) {
    return <EventDetail event={selectedEvent} onViewDiagnosis={onViewDiagnosis} />;
  }

  // Empty state
  return <EmptyState />;
}

function EventDetail({ event, onViewDiagnosis }: { event: TimelineEvent; onViewDiagnosis: () => void }) {
  const TYPE_LABELS: Record<string, string> = {
    deploy: "Deploy", config: "Config change", metrics: "Metric",
    alerts: "Alert", agent_actions: "Agent action", recovery: "Recovery",
  };

  return (
    <div className="panel-slide flex flex-col h-full overflow-y-auto">
      {/* Header */}
      <div className="px-4 py-3 border-b border-rw-border sticky top-0 bg-rw-card z-10">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] uppercase tracking-widest text-rw-text-3">{TYPE_LABELS[event.type] ?? event.type}</span>
          <StatusBadge status={SEVERITY_STATUS[event.severity] ?? "info"} size="xs" />
        </div>
        <h3 className="text-sm font-semibold text-rw-text">{event.title}</h3>
      </div>

      <div className="flex flex-col gap-4 p-4">
        {/* Top meta */}
        <div className="flex flex-wrap gap-2">
          <ActorBadge actor={event.actor} label={event.actorLabel} size="xs" />
          <span className="mono text-[11px] px-1.5 py-0.5 rounded border border-rw-border text-rw-text-3 bg-rw-surface">
            {event.service}
          </span>
          <span className="mono text-[11px] text-rw-text-3">{event.timestamp}</span>
        </div>

        {/* Description */}
        <div className="rounded-lg border border-rw-border bg-rw-bg p-3">
          <p className="text-xs text-rw-text-2 leading-relaxed">{event.description}</p>
        </div>

        {/* Metadata */}
        {event.metadata && Object.keys(event.metadata).length > 0 && (
          <div>
            <p className="text-[10px] uppercase tracking-widest text-rw-text-3 font-semibold mb-2">Details</p>
            <div className="flex flex-col gap-1.5">
              {Object.entries(event.metadata).map(([k, v]) => (
                <div key={k} className="flex justify-between items-center py-1 border-b border-rw-border last:border-b-0">
                  <span className="text-xs text-rw-text-3">{k}</span>
                  <span className="text-xs mono text-rw-text-2">{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Causal note */}
        {event.causal && (
          <div className="flex items-start gap-2 px-3 py-2 rounded-lg border border-violet-900/40 bg-violet-950/30">
            <GitBranch className="w-3 h-3 text-violet-400 flex-shrink-0 mt-0.5" />
            <p className="text-[11px] text-violet-300/70">Part of the identified causal chain for this incident.</p>
          </div>
        )}

        {/* If agent event, offer to go deeper */}
        {event.type === "agent_actions" && event.id !== "e16" && (
          <button
            onClick={onViewDiagnosis}
            className="w-full px-3 py-2 rounded-lg border border-violet-800/60 bg-violet-950/40 text-violet-300 text-xs font-medium hover:bg-violet-900/40"
          >
            View full Agent diagnosis
          </button>
        )}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 text-center gap-4">
      <div className="w-10 h-10 rounded-xl border border-rw-border bg-rw-card flex items-center justify-center">
        <Info className="w-5 h-5 text-rw-text-3" />
      </div>
      <div>
        <p className="text-sm font-medium text-rw-text-2 mb-1.5">Select an event</p>
        <p className="text-xs text-rw-text-3 leading-relaxed max-w-[200px]">
          Click any event in the timeline or a step in the causal chain to inspect it here.
        </p>
      </div>
      <div className="w-full max-w-[220px] rounded-lg border border-rw-border bg-rw-card p-3 text-left">
        <p className="text-[10px] uppercase tracking-widest text-rw-text-3 font-semibold mb-2">Quick access</p>
        <div className="flex flex-col gap-1.5 text-[11px] text-rw-text-3">
          <p>Event e9: Agent diagnosis</p>
          <p>Event e10: Rollback proposal</p>
          <p>Event e16: Incident summary</p>
        </div>
      </div>
    </div>
  );
}
