import type { Actor } from "@/types";
import { Github, User, Cpu, Zap } from "lucide-react";

interface ActorBadgeProps {
  actor: Actor;
  label?: string;
  size?: "xs" | "sm";
}

const CONFIG: Record<Actor, { icon: React.ElementType; text: string; bg: string; border: string }> = {
  github:  { icon: Github, text: "text-[#9298b0]",  bg: "bg-[#1c1d26]", border: "border-[#363748]" },
  human:   { icon: User,   text: "text-amber-300",  bg: "bg-amber-950", border: "border-amber-900/60" },
  agent:   { icon: Cpu,    text: "text-violet-300", bg: "bg-violet-950",border: "border-violet-900/60" },
  system:  { icon: Zap,    text: "text-[#9298b0]",  bg: "bg-[#1c1d26]", border: "border-[#363748]" },
};

export default function ActorBadge({ actor, label, size = "sm" }: ActorBadgeProps) {
  const cfg = CONFIG[actor];
  const Icon = cfg.icon;
  const iconSize = size === "xs" ? "w-2.5 h-2.5" : "w-3 h-3";
  const padClass = size === "xs" ? "px-1.5 py-0.5" : "px-2 py-0.5";
  const textClass = size === "xs" ? "text-[10px]" : "text-[11px]";

  const display = label ?? actor;
  return (
    <span className={`inline-flex items-center gap-1 rounded border font-medium uppercase tracking-wider ${padClass} ${textClass} ${cfg.text} ${cfg.bg} ${cfg.border}`}>
      <Icon className={`${iconSize} flex-shrink-0`} />
      {display}
    </span>
  );
}
