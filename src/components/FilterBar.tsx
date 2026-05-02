"use client";

import { Search, Link2 } from "lucide-react";

interface FilterBarProps {
  actorFilter: string;
  typeFilter: string;
  searchQuery: string;
  causalChainOnly: boolean;
  onActorFilter: (v: string) => void;
  onTypeFilter: (v: string) => void;
  onSearch: (v: string) => void;
  onToggleCausalChain: () => void;
  totalCount: number;
  filteredCount: number;
}

const ACTORS = [
  { value: "all", label: "All actors" },
  { value: "human", label: "Human" },
  { value: "agent", label: "Agent" },
  { value: "system", label: "System" },
  { value: "github", label: "GitHub" },
];

const TYPES = [
  { value: "all", label: "All types" },
  { value: "deploy", label: "Deploys" },
  { value: "config", label: "Config" },
  { value: "metrics", label: "Metrics" },
  { value: "alerts", label: "Alerts" },
  { value: "agent_actions", label: "Agent actions" },
  { value: "recovery", label: "Recovery" },
];

export default function FilterBar({
  actorFilter, typeFilter, searchQuery, causalChainOnly,
  onActorFilter, onTypeFilter, onSearch, onToggleCausalChain,
  totalCount, filteredCount,
}: FilterBarProps) {
  return (
    <div className="flex-shrink-0 h-11 flex items-center gap-3 px-4 border-b border-rw-border bg-rw-surface">
      {/* Actor filter */}
      <select
        value={actorFilter}
        onChange={(e) => onActorFilter(e.target.value)}
        className="h-7 px-2 text-xs rounded border border-rw-border bg-rw-card text-rw-text-2 focus:outline-none focus:border-rw-border-2 cursor-pointer"
      >
        {ACTORS.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
      </select>

      {/* Type filter */}
      <select
        value={typeFilter}
        onChange={(e) => onTypeFilter(e.target.value)}
        className="h-7 px-2 text-xs rounded border border-rw-border bg-rw-card text-rw-text-2 focus:outline-none focus:border-rw-border-2 cursor-pointer"
      >
        {TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
      </select>

      {/* Search */}
      <div className="relative flex items-center">
        <Search className="absolute left-2 w-3 h-3 text-rw-text-3 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search events..."
          className="h-7 pl-7 pr-3 text-xs rounded border border-rw-border bg-rw-card text-rw-text placeholder-rw-text-3 focus:outline-none focus:border-rw-border-2 w-52"
        />
      </div>

      {/* Divider */}
      <div className="w-px h-5 bg-rw-border" />

      {/* Causal chain toggle */}
      <button
        onClick={onToggleCausalChain}
        className={`inline-flex items-center gap-1.5 h-7 px-2.5 rounded border text-xs font-medium transition-colors ${
          causalChainOnly
            ? "border-violet-700 bg-violet-950 text-violet-300"
            : "border-rw-border bg-rw-card text-rw-text-3 hover:text-rw-text-2 hover:border-rw-border-2"
        }`}
      >
        <Link2 className="w-3 h-3" />
        Causal chain only
      </button>

      {/* Event count */}
      <div className="ml-auto text-xs text-rw-text-3 mono">
        {filteredCount !== totalCount
          ? <><span className="text-rw-text-2">{filteredCount}</span> / {totalCount} events</>
          : <><span className="text-rw-text-2">{totalCount}</span> events</>
        }
      </div>
    </div>
  );
}
