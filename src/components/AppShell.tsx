"use client";

import { ChevronDown, Clock, Sparkles, MessageSquare, Radio } from "lucide-react";
import StatusBadge from "./StatusBadge";

interface AppShellProps {
  approved: boolean;
  onGenerateSummary: () => void;
  onAskAgent: () => void;
}

export default function AppShell({ approved, onGenerateSummary, onAskAgent }: AppShellProps) {
  const status = approved ? "recovered" : "error";
  const statusLabel = approved ? "Incident recovered" : "Incident active";

  return (
    <header className="flex-shrink-0 h-14 flex items-center justify-between px-4 border-b border-rw-border bg-rw-surface">
      {/* Left: project / feature path */}
      <div className="flex items-center gap-3">
        {/* Railway wordmark / logo placeholder */}
        <div className="flex items-center gap-1.5 text-rw-text-2 text-sm font-medium">
          <Radio className="w-4 h-4 text-rw-purple" />
          <span className="mono text-xs text-rw-text-3">railway</span>
        </div>
        <span className="text-rw-border text-lg">/</span>
        <div className="flex items-center gap-1 text-sm">
          <span className="font-semibold text-rw-text mono">acme-api</span>
          <ChevronDown className="w-3.5 h-3.5 text-rw-text-3" />
        </div>
        <span className="text-rw-border text-lg">/</span>
        <span className="text-sm font-medium text-rw-text-2">Flight Recorder</span>
      </div>

      {/* Center: environment + status */}
      <div className="flex items-center gap-2">
        <button className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-rw-border bg-rw-card text-xs text-rw-text-2 hover:border-rw-border-2">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
          Production
          <ChevronDown className="w-3 h-3" />
        </button>
        <StatusBadge status={status} label={statusLabel} pulse={!approved} />
      </div>

      {/* Right: controls */}
      <div className="flex items-center gap-2">
        {/* Time range */}
        <button className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-rw-border bg-rw-card text-xs text-rw-text-2 hover:border-rw-border-2">
          <Clock className="w-3 h-3" />
          Last 24 hours
          <ChevronDown className="w-3 h-3" />
        </button>

        {/* Ask Agent */}
        <button
          onClick={onAskAgent}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-violet-900/60 bg-violet-950 text-violet-300 text-xs font-medium hover:bg-violet-900/40 active:scale-95"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          Ask Agent
        </button>

        {/* Generate summary */}
        <button
          onClick={onGenerateSummary}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-rw-border bg-rw-card text-rw-text-2 text-xs font-medium hover:border-rw-border-2 hover:text-rw-text active:scale-95"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Generate summary
        </button>
      </div>
    </header>
  );
}
