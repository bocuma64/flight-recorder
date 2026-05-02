"use client";

import { useState, useMemo } from "react";
import AppShell from "@/components/AppShell";
import FilterBar from "@/components/FilterBar";
import Timeline from "@/components/Timeline";
import DetailPanel from "@/components/DetailPanel";
import { mockEvents, mockDiagnosis, mockProposal, mockCluster, mockSummary } from "@/data/mockData";
import type { TimelineEvent } from "@/types";

type ActiveView = "event" | "diagnosis" | "proposal" | "summary" | null;

export default function FlightRecorderPage() {
  // Selection state
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<ActiveView>(null);

  // Filter state
  const [actorFilter, setActorFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [causalChainOnly, setCausalChainOnly] = useState(false);

  // Approval flow
  const [approved, setApproved] = useState(false);
  const [approving, setApproving] = useState(false);

  // Summary visibility
  const [showSummary, setShowSummary] = useState(false);

  // Derived state
  const selectedEvent: TimelineEvent | null =
    mockEvents.find((e) => e.id === selectedEventId) ?? null;

  const filteredEvents = useMemo(() => {
    let events = mockEvents;
    if (causalChainOnly) events = events.filter((e) => e.causal);
    if (actorFilter !== "all") events = events.filter((e) => e.actor === actorFilter);
    if (typeFilter !== "all") events = events.filter((e) => e.type === typeFilter);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      events = events.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q) ||
          e.service.toLowerCase().includes(q)
      );
    }
    return events;
  }, [causalChainOnly, actorFilter, typeFilter, searchQuery]);

  // Handlers
  function handleSelectEvent(id: string | null) {
    setSelectedEventId(id);
    setShowSummary(false);
    if (id === "e9") setActiveView("diagnosis");
    else if (id === "e10") setActiveView("proposal");
    else if (id === "e16") { setActiveView("summary"); setShowSummary(true); }
    else setActiveView("event");
  }

  function handleGenerateSummary() {
    setShowSummary(true);
    setActiveView("summary");
    setSelectedEventId("e16");
  }

  function handleAskAgent() {
    setActiveView("diagnosis");
    setSelectedEventId("e9");
  }

  function handleViewDiagnosis() {
    setActiveView("diagnosis");
    setSelectedEventId("e9");
  }

  function handleViewProposal() {
    setActiveView("proposal");
    setSelectedEventId("e10");
  }

  async function handleApprove() {
    setApproving(true);
    await new Promise((r) => setTimeout(r, 1600));
    setApproved(true);
    setApproving(false);
    setActiveView("proposal");
  }

  function handleDismiss() {
    setSelectedEventId(null);
    setActiveView(null);
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-rw-bg">
      {/* Top navigation */}
      <AppShell
        approved={approved}
        onGenerateSummary={handleGenerateSummary}
        onAskAgent={handleAskAgent}
      />

      {/* Filter bar */}
      <FilterBar
        actorFilter={actorFilter}
        typeFilter={typeFilter}
        searchQuery={searchQuery}
        causalChainOnly={causalChainOnly}
        onActorFilter={setActorFilter}
        onTypeFilter={setTypeFilter}
        onSearch={setSearchQuery}
        onToggleCausalChain={() => setCausalChainOnly((v) => !v)}
        totalCount={mockEvents.length}
        filteredCount={filteredEvents.length}
      />

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Timeline column */}
        <div className="flex flex-col flex-1 min-w-0 overflow-hidden border-r border-rw-border">
          <Timeline
            events={filteredEvents}
            cluster={mockCluster}
            selectedEventId={selectedEventId}
            approved={approved}
            onSelectEvent={handleSelectEvent}
          />
        </div>

        {/* Detail panel column */}
        <div className="w-80 xl:w-96 flex-shrink-0 bg-rw-card overflow-hidden flex flex-col">
          <DetailPanel
            selectedEvent={selectedEvent}
            diagnosis={mockDiagnosis}
            proposal={mockProposal}
            summary={mockSummary}
            approved={approved}
            approving={approving}
            showSummary={showSummary}
            activeView={activeView}
            onViewDiagnosis={handleViewDiagnosis}
            onViewProposal={handleViewProposal}
            onApprove={handleApprove}
            onDismiss={handleDismiss}
          />
        </div>
      </div>
    </div>
  );
}
