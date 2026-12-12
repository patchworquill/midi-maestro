"use client";

import { modepPathPlan } from "@/data/routes";
import { getDevice } from "@/data/devices";

const ownerColor: Record<string, string> = {
  mft: "#3dccc7",
  softstep: "#e8a838",
  nanokey: "#d97757",
};

export function CcMatrix() {
  return (
    <div className="cc-matrix path-matrix">
      <header>
        <h3>/modep path registry</h3>
        <p>
          End-to-end OSC addresses — no shared CC collisions once the bridge
          owns translation.
        </p>
        <div className="cc-legend">
          {Object.entries(ownerColor).map(([id, color]) => (
            <span key={id} style={{ ["--c" as string]: color }}>
              {getDevice(id)?.shortName ?? id}
            </span>
          ))}
        </div>
      </header>
      <ul className="path-list">
        {modepPathPlan.map((row) => (
          <li
            key={row.path}
            className="path-row"
            style={{ ["--c" as string]: ownerColor[row.owner] ?? "#888" }}
          >
            <span className="mono path-row__addr">{row.path}</span>
            <span className="path-row__who">
              {getDevice(row.owner)?.shortName ?? row.owner}
            </span>
            <span className="path-row__why">{row.purpose}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
