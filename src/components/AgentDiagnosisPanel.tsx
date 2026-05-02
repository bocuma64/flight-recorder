"use client";

import { Cpu, Eye, Brain, AlertCircle, Lightbulb, Shield, RotateCcw, ChevronRight } from "lucide-react";
import type { AgentDiagnosis } from "@/types";
import StatusBadge from "./StatusBadge";

interface AgentDiagnosisPanelProps {
  diagnosis: AgentDiagnosis;
  onViewProposal: () => void;
}

const CONFIDENCE_STATUS = {
  "low":         "warning",
  "medium":      "warning",
  "medium-high": "info",
  "high":        "success",
} as const;

const RISK_STATUS = {
  low:    "success",
  medium: "warning",
  high:   "error",
} as const;

export default function AgentDiagnosisPanel({ diagnosis, onViewProposal }: AgentDiagnosisPanelProps) {
  return (
    <div className="panel-slide flex flex-col h-full overflow-y-auto">
      {/* Header */}
      <div className="px-4 py-3 border-b border-rw-border flex items-center gap-2 sticky top-0 bg-rw-card z-10">
        <Cpu className="w-3.5 h-3.5 text-violet-400" />
        <h3 className="text-sm font-semibold text-rw-text">Agent Diagnosis</h3>
        <span className="ml-auto text-[10px] text-rw-text-3 mono">14:14:22 - 14:15:10</span>
      </div>

      <div className="flex flex-col gap-4 p-4">
        {/* Observations */}
        <Section icon={<Eye className="w-3.5 h-3.5 text-rw-text-2" />} title="Observations">
          <div className="flex flex-col gap-2">
            {diagnosis.observations.map((obs) => (
              <div key={obs.id} className="flex gap-2.5">
                <div className="w-1 flex-shrink-0 rounded-full bg-rw-border-2 mt-1" />
                <div>
                  <p className="text-xs text-rw-text-2 leading-relaxed">{obs.text}</p>
                  <span className="inline-block mt-0.5 text-[10px] mono text-rw-text-3 px-1.5 py-0.5 rounded border border-rw-border bg-rw-surface">
                    {obs.evidenceType}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Inference */}
        <Section icon={<Brain className="w-3.5 h-3.5 text-violet-400" />} title="Inference">
          <p className="text-xs text-rw-text-2 leading-relaxed">{diagnosis.inference}</p>
          <div className="flex items-center gap-2 mt-2.5">
            <StatusBadge
              status={CONFIDENCE_STATUS[diagnosis.confidence]}
              label={`Confidence: ${diagnosis.confidence}`}
              size="xs"
            />
          </div>
          <p className="text-[11px] text-rw-text-3 mt-1.5 leading-relaxed italic">
            {diagnosis.confidenceNote}
          </p>
        </Section>

        {/* Evidence used */}
        <Section icon={<Shield className="w-3.5 h-3.5 text-rw-text-2" />} title="Evidence used">
          <div className="flex flex-wrap gap-1.5">
            {diagnosis.evidenceUsed.map((e, i) => (
              <span key={i} className="text-[11px] px-2 py-1 rounded border border-rw-border bg-rw-surface text-rw-text-3">
                {e}
              </span>
            ))}
          </div>
        </Section>

        {/* Limitations */}
        <Section icon={<AlertCircle className="w-3.5 h-3.5 text-amber-400" />} title="Limitations">
          <div className="flex flex-col gap-1.5">
            {diagnosis.limitations.map((lim, i) => (
              <p key={i} className="text-[11px] text-amber-300/70 leading-relaxed flex gap-1.5">
                <span className="flex-shrink-0 mt-0.5">!</span>
                {lim}
              </p>
            ))}
          </div>
        </Section>

        {/* Recommendation */}
        <Section icon={<Lightbulb className="w-3.5 h-3.5 text-blue-400" />} title="Recommended action">
          <p className="text-xs text-rw-text font-medium">{diagnosis.recommendedAction}</p>
          <div className="flex items-center gap-2 mt-2">
            <StatusBadge status={RISK_STATUS[diagnosis.riskLevel]} label={`Risk: ${diagnosis.riskLevel}`} size="xs" />
            <StatusBadge status="success" label={`Reversible: ${diagnosis.reversibility}`} size="xs" />
          </div>
        </Section>

        {/* CTA */}
        <button
          onClick={onViewProposal}
          className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg border border-violet-800/60 bg-violet-950/60 text-violet-300 text-xs font-medium hover:bg-violet-900/40 active:scale-[.98]"
        >
          <div className="flex items-center gap-2">
            <RotateCcw className="w-3.5 h-3.5" />
            Review rollback proposal
          </div>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 mb-2">
        {icon}
        <h4 className="text-[10px] uppercase tracking-widest font-semibold text-rw-text-3">{title}</h4>
      </div>
      {children}
    </div>
  );
}
