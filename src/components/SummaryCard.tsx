"use client";

import { useState } from "react";
import { FileText, Copy, Check, ExternalLink } from "lucide-react";

interface SummaryCardProps {
  summary: string;
}

export default function SummaryCard({ summary }: SummaryCardProps) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(summary).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="panel-slide flex flex-col h-full overflow-y-auto">
      {/* Header */}
      <div className="px-4 py-3 border-b border-rw-border sticky top-0 bg-rw-card z-10 flex items-center gap-2">
        <FileText className="w-3.5 h-3.5 text-rw-text-2" />
        <h3 className="text-sm font-semibold text-rw-text">Incident Summary</h3>
        <span className="text-[10px] text-rw-text-3 ml-1 px-1.5 py-0.5 rounded border border-rw-border bg-rw-surface">
          Agent-generated
        </span>
      </div>

      <div className="flex flex-col gap-4 p-4">
        {/* Summary text */}
        <div className="rounded-lg border border-rw-border-2 bg-rw-bg p-3 relative group">
          <p className="text-xs text-rw-text-2 leading-relaxed">{summary}</p>
          <button
            onClick={handleCopy}
            className="absolute top-2 right-2 p-1 rounded border border-rw-border bg-rw-surface text-rw-text-3 hover:text-rw-text opacity-0 group-hover:opacity-100"
          >
            {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
          </button>
        </div>

        {/* Metadata */}
        <div className="rounded-lg border border-rw-border bg-rw-card p-3 flex flex-col gap-2">
          <p className="text-[10px] uppercase tracking-widest text-rw-text-3 font-semibold mb-1">Summary details</p>
          {[
            { label: "Generated at", value: "14:23:00" },
            { label: "Incident duration", value: "8 min" },
            { label: "Affected service", value: "api" },
            { label: "Environment", value: "Production" },
            { label: "Resolution", value: "Rollback to v183" },
            { label: "Approved by", value: "matt@acme.io" },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between items-center">
              <span className="text-xs text-rw-text-3">{label}</span>
              <span className="text-xs mono text-rw-text-2">{value}</span>
            </div>
          ))}
        </div>

        {/* Share destinations */}
        <div>
          <p className="text-[10px] uppercase tracking-widest text-rw-text-3 font-semibold mb-2">Share to</p>
          <div className="flex flex-col gap-1.5">
            {[
              { label: "Copy for Slack", desc: "Formatted plain text" },
              { label: "Copy for Linear",  desc: "Incident report format" },
              { label: "Export as JSON", desc: "Structured event log" },
            ].map(({ label, desc }) => (
              <button
                key={label}
                className="flex items-center justify-between px-3 py-2 rounded-lg border border-rw-border bg-rw-surface text-left hover:border-rw-border-2 group"
              >
                <div>
                  <p className="text-xs text-rw-text-2 group-hover:text-rw-text">{label}</p>
                  <p className="text-[10px] text-rw-text-3">{desc}</p>
                </div>
                <ExternalLink className="w-3 h-3 text-rw-text-3" />
              </button>
            ))}
          </div>
        </div>

        {/* Product framing note */}
        <div className="rounded-lg border border-rw-border-2 bg-[#14152099] px-3 py-2.5">
          <p className="text-[11px] text-rw-text-3 leading-relaxed italic">
            "Flight Recorder gives teams a causal memory of human, system, and agent changes, so fast infrastructure stays understandable, reviewable, and reversible."
          </p>
        </div>
      </div>
    </div>
  );
}
