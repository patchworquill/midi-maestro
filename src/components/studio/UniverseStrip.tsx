"use client";

import { namespaces } from "@/data/universes";

export function UniverseStrip({
  active,
  onSelect,
}: {
  active?: string;
  onSelect?: (id: string) => void;
}) {
  return (
    <div className="universe-strip">
      {namespaces.map((u) => {
        const isActive = active === u.id;
        return (
          <button
            key={u.id}
            type="button"
            className={`universe-chip ${isActive ? "is-active" : ""}`}
            style={{ ["--u-color" as string]: u.color }}
            onClick={() => onSelect?.(u.id)}
          >
            <span className="universe-chip__id mono">{u.root}</span>
            <span className="universe-chip__name">{u.name}</span>
            <span className="universe-chip__addr">{u.targetId}</span>
          </button>
        );
      })}
    </div>
  );
}
