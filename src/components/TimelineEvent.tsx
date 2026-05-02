"use client";

import type { TimelineEvent as TEvent } from "@/types";
import ActorBadge from "./ActorBadge";
import { ChevronRight } from "lucide-react";

interface TimelineEventProps {
  event: TEvent;
  isSelected: boolean;
  isLast: boolean;
  onClick: () => void;
}

const SEVERITY_DOT: Record<string, string> = {
  info:    "bg-[#4a4d62]",
  success: "bg-green-400",
  warning: "bg-amber-400",
  error:   "bg-red-400",
};

const SEVERITY_LINE: Record<string, string> = {
  info:    "bg-rw-border",
  success: "bg-green-900/40",
  warning: "bg-amber-900/40",
  error:   "bg-red-900/40",
};

const TYPE_LABELS: Record<string, string> = {
  deploy: "deploy",
  config: "config",
  metrics: "metrics",
  alerts: "alert",
  agent_actions: "agent",
  recovery: "recovery",
};

export default function TimelineEventRow({ event, isSelected, isLast, onClick }: TimelineEventProps) {
  const dotColor = SEVERITY_DOT[event.severity] ?? SEVERITY_DOT.info;
  const lineColor = SEVERITY_LINE[event.severity] ?? SEVERITY_LINE.info;
  const isAgent = event.actor === "agent";

  return (
    <div
      onClick={onClick}
      className={`relative flex gap-4 px-4 py-3 cursor-pointer group ${
        isSelected
          ? "bg-[#1c1d26] border-l-2 border-l-violet-600"
          : "border-l-2 border-l-transparent hover:bg-[#16171f]"
      }`}
    >
      {/* Timeline track + dot */}
      <div className="flex flex-col items-center flex-shrink-0 w-4 -ml-1">
        {/* Dot */}
        <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 z-10 ${dotColor} ${isSelected ? "ring-2 ring-offset-1 ring-offset-rw-bg ring-violet-600/50" : ""}`} />
        {/* Line below */}
        {!isLast && (
          <div className={`w-px flex-1 mt-1 min-h-[16px] ${lineColor}`} />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pb-1">
        {/* Row 1: timestamp + badges */}
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <span className="mono text-[11px] text-rw-text-3">{event.timestamp}</span>
          <ActorBadge actor={event.actor} label={event.actorLabel} size="xs" />
          <span className="mono text-[10px] px-1.5 py-0.5 rounded border border-rw-border text-rw-text-3 bg-rw-surface">
            {event.service}
          </span>
          <span className={`text-[10px] uppercase tracking-wider ${isAgent ? "text-violet-400" : "text-rw-text-3"}`}>
            {TYPE_LABELS[event.type] ?? event.type}
          </span>
        </div>

        {/* Row 2: title */}
        <p className={`text-sm font-medium leading-tight ${isSelected ? "text-rw-text" : "text-rw-text-2 group-hover:text-rw-text"}`}>
          {event.title}
        </p>

        {/* Row 3: description */}
        <p className="text-xs text-rw-text-3 mt-0.5 leading-relaxed">{event.description}</p>

        {/* Metadata pills */}
        {isSelected && event.metadata && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {Object.entries(event.metadata).map(([k, v]) => (
              <span key={k} className="inline-flex items-center gap-1 text-[10px] mono rounded border border-rw-border bg-rw-surface px-1.5 py-0.5 text-rw-text-3">
                <span className="text-rw-text-3">{k}:</span>
                <span className="text-rw-text-2">{v}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Selection indicator */}
      {isSelected && (
        <ChevronRight className="w-3.5 h-3.5 text-rw-text-3 flex-shrink-0 mt-1.5" />
      )}
    </div>
  );
}
