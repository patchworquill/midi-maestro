"use client";

import { namespaces } from "@/data/universes";

const phases = [
  {
    title: "Phase 1 — Orange Pi OSC bridge",
    body: "USB controllers into the Orange Pi. SoftStep Hosted OSC can hit the bridge directly; MFT and Nanokey MIDI are translated once into /modep, /shrub, /blackbox paths. MODEP (and later tools) subscribe to paths — never to raw CC.",
  },
  {
    title: "Phase 2 — One path table",
    body: "This app’s /modep registry is the source of truth. Same JSON drives the bridge today and an FPGA router later. Adding a device means adding paths, not renegotiating CC ownership.",
  },
  {
    title: "Phase 3 — FPGA router (optional)",
    body: "When USB/DIN topology needs hardware speed, burn the same OSC path table into an FPGA MIDI→OSC / OSC router. Controllers stay simple; addresses stay specific end-to-end — the ArtNet property MIDI never had.",
  },
];

export function RouterPlan() {
  return (
    <div className="router-plan">
      <header>
        <h3>Why OSC (and ArtNet) beat MIDI here</h3>
        <p>
          MIDI merges everything into 16×128 CC cells. OSC gives hierarchical,
          destination-specific paths. Controllers that only speak MIDI still
          join — the bridge translates them once into paths.
        </p>
      </header>

      <div className="universe-cards">
        {namespaces.map((u) => (
          <article
            key={u.id}
            className="universe-card"
            style={{ ["--u-color" as string]: u.color }}
          >
            <span className="mono">{u.root}</span>
            <h4>{u.name}</h4>
            <p className="mono">{u.targetId}</p>
            <p>{u.purpose}</p>
          </article>
        ))}
      </div>

      <ol className="phase-list">
        {phases.map((p) => (
          <li key={p.title}>
            <h4>{p.title}</h4>
            <p>{p.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
