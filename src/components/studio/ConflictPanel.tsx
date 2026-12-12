"use client";

import { detectConflicts } from "@/data/routes";
import { Badge } from "@/components/ui/badge";

export function ConflictPanel() {
  const conflicts = detectConflicts();

  return (
    <div className="conflict-panel">
      <header className="conflict-panel__head">
        <h3>Path conflicts & bridge warnings</h3>
        <p>
          OSC fixes MIDI’s shared address space: each control gets a unique
          path. Warnings below catch pre-bridge MIDI collisions and MODEP’s
          TouchOSC-as-MIDI trap.
        </p>
      </header>
      <ul className="conflict-list">
        {conflicts.map((c) => (
          <li key={c.id} className={`conflict-item severity-${c.severity}`}>
            <div className="conflict-item__top">
              <span className="mono conflict-item__addr">{c.address}</span>
              <Badge variant={c.severity === "block" ? "destructive" : "outline"}>
                {c.severity}
              </Badge>
            </div>
            <p>{c.message}</p>
            <p className="conflict-item__who mono">{c.involved.join(" · ")}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
