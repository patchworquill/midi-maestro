import type { NamespacePlan } from "./types";

/**
 * OSC namespaces — ArtNet-like end-to-end addresses.
 * Compact form: /modep/fx/a/bypass   (not ch+CC soup)
 */
export const namespaces: NamespacePlan[] = [
  {
    id: "modep",
    name: "MODEP Core",
    targetId: "modep",
    root: "/modep",
    purpose:
      "Primary hands-on control. SoftStep + Twister + Nanokey land here as OSC paths after the bridge.",
    color: "#3dccc7",
    udpHint: "UDP → Orange Pi host (bridge :9000 in · MODEP consumers as configured)",
  },
  {
    id: "shrub",
    name: "Shrub Macros",
    targetId: "fm1-shrub",
    root: "/shrub",
    purpose:
      "Optional Twister bank → SHRUB macros / wavetable / FX. Isolated namespace, no MODEP bleed.",
    color: "#e8a838",
  },
  {
    id: "blackbox",
    name: "Blackbox Throws",
    targetId: "blackbox",
    root: "/blackbox",
    purpose:
      "Later: throw FX addresses. Bridge may still emit MIDI CC learn for Blackbox until native OSC exists.",
    color: "#d97757",
  },
  {
    id: "notes",
    name: "Notes Direct",
    targetId: "yamaha",
    root: "/notes",
    purpose:
      "Keyboard note streams stay out of parameter namespaces. Optional OSC note wrappers; usually MIDI notes direct.",
    color: "#8fb3a0",
  },
  {
    id: "tx6",
    name: "TX-6 Field",
    targetId: "tx6",
    root: "/tx6",
    purpose:
      "TX-6 stays mostly direct. Reserved namespace if you later remote gain/mute/FX over OSC.",
    color: "#7a8cff",
  },
];

/** @deprecated alias — UI still imports universes in a few places during rename */
export const universes = namespaces.map((n, i) => ({
  universe: i + 1,
  name: n.name,
  targetId: n.targetId,
  channel: i + 1,
  purpose: n.purpose,
  color: n.color,
  root: n.root,
  id: n.id,
}));

export function formatOscPath(...parts: string[]): string {
  return (
    "/" +
    parts
      .map((p) => p.replace(/^\/+|\/+$/g, ""))
      .filter(Boolean)
      .join("/")
  );
}
