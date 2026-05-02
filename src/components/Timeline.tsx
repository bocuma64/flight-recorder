"use client";

import type { TimelineEvent, IncidentCluster as ICluster } from "@/types";
import IncidentCluster from "./IncidentCluster";
import TimelineEventRow from "./TimelineEvent";

interface TimelineProps {
  events: TimelineEvent[];
  cluster: ICluster;
  selectedEventId: string | null;
  approved: boolean;
  onSelectEvent: (id: string | null) => void;
}

export default function Timeline({
  events, cluster, selectedEventId, approved, onSelectEvent,
}: TimelineProps) {
  return (
    <div className="flex-1 overflow-y-auto">
      {/* Incident cluster */}
      <IncidentCluster
        cluster={cluster}
        approved={approved}
        selectedEventId={selectedEventId}
        onSelectEvent={onSelectEvent}
      />

      {/* Section header */}
      <div className="flex items-center justify-between px-4 pt-3 pb-2">
        <p className="text-[10px] uppercase tracking-widest text-rw-text-3 font-semibold">
          All events
        </p>
      </div>

      {/* Event list */}
      <div>
        {events.length === 0 ? (
          <div className="px-4 py-8 text-center text-xs text-rw-text-3">
            No events match the current filters.
          </div>
        ) : (
          events.map((event, i) => (
            <TimelineEventRow
              key={event.id}
              event={event}
              isSelected={event.id === selectedEventId}
              isLast={i === events.length - 1}
              onClick={() => onSelectEvent(event.id === selectedEventId ? null : event.id)}
            />
          ))
        )}
      </div>

      {/* Bottom padding */}
      <div className="h-8" />
    </div>
  );
}
