"use client";

import { AlertTriangle, CheckCircle, Clock, Layers } from "lucide-react";
import type { IncidentCluster, CausalStep } from "@/types";
import StatusBadge from "./StatusBadge";

interface IncidentClusterProps {
  cluster: IncidentCluster;
  approved: boolean;
  onSelectEvent: (id: string) => void;
  selectedEventId: string | null;
}

const STEP_COLORS: Record<CausalStep["kind"], { bg: string; border: string; text: string; dot: string }> = {
  cause:     { bg: "bg-amber-950",  border: "border-amber-900/60",  text: "text-amber-300",  dot: "bg-amber-400" },
  symptom:   { bg: "bg-red-950",    border: "border-red-900/60",    text: "text-red-300",    dot: "bg-red-400" },
  diagnosis: { bg: "bg-violet-950", border: "border-violet-900/60", text: "text-violet-300", dot: "bg-violet-400" },
  action:    { bg: "bg-blue-950",   border: "border-blue-900/60",   text: "text-blue-300",   dot: "bg-blue-400" },
  outcome:   { bg: "bg-green-950",  border: "border-green-900/60",  text: "text-green-300",  dot: "bg-green-400" },
};

function CausalStepPill({
  step, isSelected, onClick,
}: { step: CausalStep; isSelected: boolean; onClick: () => void }) {
  const cfg = STEP_COLORS[step.kind];
  return (
    <button
      onClick={onClick}
      className={`flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-medium transition-all ${cfg.bg} ${cfg.border} ${cfg.text} ${
        isSelected ? "ring-1 ring-white/20 scale-105" : "hover:opacity-80"
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {step.label}
    </button>
  );
}

export default function IncidentCluster({
  cluster, approved, onSelectEvent, selectedEventId,
}: IncidentClusterProps) {
  const statusLabel = approved ? "Recovered" : cluster.currentState === "active" ? "Active" : "Recovered";
  const statusSeverity = approved ? "recovered" : cluster.currentState === "active" ? "error" : "recovered";
  const Icon = (approved || cluster.currentState === "recovered") ? CheckCircle : AlertTriangle;
  const iconColor = (approved || cluster.currentState === "recovered") ? "text-green-400" : "text-amber-400";

  return (
    <div className="mx-4 mt-4 mb-2 rounded-xl border border-rw-border-2 bg-rw-card overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between px-4 py-3 border-b border-rw-border">
        <div className="flex items-start gap-2.5">
          <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${iconColor}`} />
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-[10px] uppercase tracking-widest font-semibold text-rw-text-3">
                <Layers className="w-2.5 h-2.5 inline mr-1" />Incident cluster
              </span>
            </div>
            <h2 className="text-sm font-semibold text-rw-text">{cluster.title}</h2>
          </div>
        </div>
        <StatusBadge
          status={statusSeverity}
          label={statusLabel}
          pulse={!approved && cluster.currentState === "active"}
        />
      </div>

      {/* Meta row */}
      <div className="flex items-center gap-4 px-4 py-2.5 border-b border-rw-border bg-[#161720]">
        <MetaItem icon={<Clock className="w-3 h-3" />} label={cluster.startTime} />
        <Divider />
        <MetaItem label={cluster.duration} sublabel="duration" />
        <Divider />
        <MetaItem mono label={cluster.affectedService} sublabel="service" />
        <Divider />
        <MetaItem label={cluster.environment} sublabel="environment" />
        <Divider />
        <div>
          <span className="text-xs text-rw-text-2">{cluster.suspectedCause}</span>
          <span className="text-[10px] text-rw-text-3 ml-1.5">({cluster.confidence} confidence)</span>
        </div>
      </div>

      {/* Causal chain */}
      <div className="px-4 py-3 border-b border-rw-border">
        <p className="text-[10px] uppercase tracking-widest text-rw-text-3 font-semibold mb-2.5">Causal chain</p>
        <div className="flex items-center gap-0 overflow-x-auto pb-1">
          {cluster.causalSteps.map((step, i) => (
            <div key={step.id} className="flex items-center flex-shrink-0">
              <CausalStepPill
                step={step}
                isSelected={selectedEventId === step.eventId}
                onClick={() => onSelectEvent(step.eventId)}
              />
              {i < cluster.causalSteps.length - 1 && (
                <div className="causal-arrow mx-1" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Impact */}
      <div className="px-4 py-3">
        <p className="text-[10px] uppercase tracking-widest text-rw-text-3 font-semibold mb-1.5">Impact</p>
        <div className="flex flex-wrap gap-x-4 gap-y-0.5">
          {cluster.impact.map((item, i) => (
            <span key={i} className="text-xs text-rw-text-2 before:content-['·'] before:mr-1.5 before:text-rw-text-3">
              {item}
            </span>
          ))}
        </div>
        <p className="text-xs text-rw-text-3 mt-1.5">
          Recovery: <span className="text-rw-text-2">{cluster.recovery}</span>
        </p>
      </div>
    </div>
  );
}

function MetaItem({ label, sublabel, mono, icon }: { label: string; sublabel?: string; mono?: boolean; icon?: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <span className={`text-xs text-rw-text-2 flex items-center gap-1 ${mono ? "font-mono" : ""}`}>
        {icon}{label}
      </span>
      {sublabel && <span className="text-[10px] text-rw-text-3">{sublabel}</span>}
    </div>
  );
}

function Divider() {
  return <div className="w-px h-6 bg-rw-border flex-shrink-0" />;
}
