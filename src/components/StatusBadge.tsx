import type { Severity } from "@/types";

interface StatusBadgeProps {
  status: Severity | "recovered" | "investigating";
  label?: string;
  pulse?: boolean;
  size?: "xs" | "sm";
}

const CONFIG = {
  info:          { dot: "bg-blue-400",   text: "text-blue-300",   bg: "bg-blue-950",   border: "border-blue-900/60",   label: "info" },
  success:       { dot: "bg-green-400",  text: "text-green-300",  bg: "bg-green-950",  border: "border-green-900/60",  label: "healthy" },
  warning:       { dot: "bg-amber-400",  text: "text-amber-300",  bg: "bg-amber-950",  border: "border-amber-900/60",  label: "warning" },
  error:         { dot: "bg-red-400",    text: "text-red-300",    bg: "bg-red-950",    border: "border-red-900/60",    label: "error" },
  recovered:     { dot: "bg-teal-400",   text: "text-teal-300",   bg: "bg-teal-950",   border: "border-teal-900/60",   label: "recovered" },
  investigating: { dot: "bg-violet-400", text: "text-violet-300", bg: "bg-violet-950", border: "border-violet-900/60", label: "investigating" },
};

export default function StatusBadge({ status, label, pulse, size = "sm" }: StatusBadgeProps) {
  const cfg = CONFIG[status] ?? CONFIG.info;
  const padClass = size === "xs" ? "px-1.5 py-0.5" : "px-2 py-0.5";
  const textClass = size === "xs" ? "text-[10px]" : "text-xs";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md border font-medium ${padClass} ${textClass} ${cfg.bg} ${cfg.border} ${cfg.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${cfg.dot} ${pulse ? "animate-pulse-dot" : ""}`} />
      {label ?? cfg.label}
    </span>
  );
}
