import type { Conflict, MappingRoute } from "./types";

export const routes: MappingRoute[] = [
  {
    id: "ss-modep-bypass",
    name: "SoftStep → /modep bypass & expression",
    priority: "primary",
    sourceId: "softstep",
    targetId: "modep",
    namespace: "/modep",
    description:
      "Feet own plugin on/off and expression as OSC paths. Prefer SoftStep Hosted OSC; Standalone MIDI is bridged to the same addresses.",
    sourceSurface: ["Keys 1–4", "Key 10 pressure"],
    targetPaths: [
      "/modep/fx/a/bypass",
      "/modep/fx/b/bypass",
      "/modep/fx/c/bypass",
      "/modep/fx/d/bypass",
      "/modep/board/expression",
    ],
    filter: {
      allowPathPrefixes: ["/modep/fx/", "/modep/board/expression"],
      dropMidiProgramChange: true,
      dropNotes: true,
    },
    learnSteps: [
      "Preferred: SoftStep Advanced Editor Hosted — Message Type OSC, prefixes matching /modep/fx/a–d/bypass and /modep/board/expression; point OSC out at Orange Pi bridge.",
      "Fallback: Standalone Toggle CC20–23 + Pressure CC24 → bridge table emits the same OSC paths.",
      "On the bridge: subscribe MODEP bindings to those paths (float/bool), not to raw CC.",
      "Verify latching bools and 0–1 expression with an OSC monitor (e.g. oscdump).",
    ],
    status: "needs-config",
    requiresBridge: true,
  },
  {
    id: "mft-modep-params",
    name: "MFT Bank 1 → /modep continuous",
    priority: "primary",
    sourceId: "mft",
    targetId: "modep",
    namespace: "/modep",
    description:
      "Sixteen absolute encoders bridged to /modep/fx/bank1/param/1–16. Switches → matching bypass bools.",
    sourceSurface: ["Bank 1 encoders", "Bank 1 switches"],
    targetPaths: [
      "/modep/fx/bank1/param/1",
      "/modep/fx/bank1/param/16",
      "/modep/fx/bank1/*/bypass",
    ],
    filter: {
      allowPathPrefixes: ["/modep/fx/bank1/"],
      dropMidiProgramChange: true,
      dropNotes: true,
    },
    learnSteps: [
      "Midi Fighter Utility: Bank 1 Absolute CC0–15 ch1; switches CC Toggle ch2.",
      "Bridge table: CC n → /modep/fx/bank1/param/(n+1) as float 0–1; switch CC → bypass bool.",
      "Export Utility settings into Flashed Config.",
      "Confirm with OSC monitor before binding plugins.",
    ],
    status: "needs-config",
    requiresBridge: true,
  },
  {
    id: "nks-modep-knobs-pads",
    name: "Nanokey knobs/pads → /modep",
    priority: "primary",
    sourceId: "nanokey",
    targetId: "modep",
    namespace: "/modep",
    description:
      "Desk-level redundant controls as OSC — knobs to params, pads to bypass — without stealing SoftStep feet.",
    sourceSurface: ["Knobs", "Pads"],
    targetPaths: [
      "/modep/fx/desk/param/1–8",
      "/modep/fx/desk/pad/1–8/bypass",
    ],
    filter: {
      allowPathPrefixes: ["/modep/fx/desk/"],
      dropMidiProgramChange: true,
      dropNotes: true,
      rewrite: "Keyboard notes → /notes (or raw MIDI), never /modep",
    },
    learnSteps: [
      "KORG scene: knobs CC40–47, pads CC Toggle 48–55, no Program Change.",
      "Bridge: CC40–47 → /modep/fx/desk/param/1–8; CC48–55 → /modep/fx/desk/pad/*/bypass.",
      "Record scene name in Flashed Config.",
    ],
    status: "needs-config",
    requiresBridge: true,
  },
  {
    id: "mft-shrub-macros",
    name: "MFT Bank 2 → /shrub macros",
    priority: "secondary",
    sourceId: "mft",
    targetId: "fm1-shrub",
    namespace: "/shrub",
    description:
      "Optional Twister bank into /shrub/macro/* and FX paths; bridge may re-emit MIDI CC to the FM-1.",
    sourceSurface: ["Bank 2 encoders"],
    targetPaths: [
      "/shrub/macro/1–4",
      "/shrub/wt/a",
      "/shrub/wt/b",
      "/shrub/fx/reverb",
      "/shrub/fx/delay",
    ],
    filter: {
      allowPathPrefixes: ["/shrub/"],
    },
    learnSteps: [
      "Remap Bank 2 in Utility; bridge maps to /shrub/* then to SHRUB CCs if needed.",
      "Never forward these paths into /modep consumers.",
    ],
    status: "planned",
    requiresBridge: true,
  },
  {
    id: "mft-blackbox-throws",
    name: "MFT Bank 3 → /blackbox throws",
    priority: "later",
    sourceId: "mft",
    targetId: "blackbox",
    namespace: "/blackbox",
    description:
      "Later: /blackbox/pad/*/fx/* with bridge→MIDI learn on the box (≤8 CC maps per pad).",
    sourceSurface: ["Bank 3 encoders"],
    targetPaths: ["/blackbox/pad/*/fx/*"],
    filter: {
      allowPathPrefixes: ["/blackbox/"],
      dropMidiProgramChange: true,
      dropNotes: true,
    },
    learnSteps: [
      "Assign Bank 3; bridge emits OSC then learned MIDI CC to Blackbox.",
      "Stay under 8 CC mappings per pad on the hardware side.",
    ],
    status: "planned",
    requiresBridge: true,
  },
  {
    id: "nks-notes-direct",
    name: "Nanokey / Yamaha notes → direct",
    priority: "secondary",
    sourceId: "nanokey",
    targetId: "yamaha",
    namespace: "/notes",
    description:
      "Note paths stay out of parameter namespaces. Yamaha remains a direct player.",
    sourceSurface: ["Keyboard notes"],
    targetPaths: ["/notes/nanokey", "/notes/yamaha"],
    filter: {
      allowPathPrefixes: ["/notes/"],
      dropMidiProgramChange: true,
    },
    learnSteps: [
      "Bridge routes note MIDI away from /modep subscribers.",
      "Yamaha DIN can stay a parallel direct cable.",
    ],
    status: "ready",
    requiresBridge: false,
  },
];

/** Planned OSC path registry for /modep */
export const modepPathPlan: {
  path: string;
  owner: string;
  purpose: string;
}[] = [
  ...Array.from({ length: 16 }, (_, i) => ({
    path: `/modep/fx/bank1/param/${i + 1}`,
    owner: "mft",
    purpose: `MFT Bank1 encoder ${i + 1}`,
  })),
  ...["a", "b", "c", "d"].map((letter, i) => ({
    path: `/modep/fx/${letter}/bypass`,
    owner: "softstep",
    purpose: `SoftStep key ${i + 1} bypass`,
  })),
  {
    path: "/modep/board/expression",
    owner: "softstep",
    purpose: "SoftStep key 10 expression",
  },
  ...Array.from({ length: 8 }, (_, i) => ({
    path: `/modep/fx/desk/param/${i + 1}`,
    owner: "nanokey",
    purpose: `Nanokey knob ${i + 1}`,
  })),
  ...Array.from({ length: 8 }, (_, i) => ({
    path: `/modep/fx/desk/pad/${i + 1}/bypass`,
    owner: "nanokey",
    purpose: `Nanokey pad ${i + 1} bypass`,
  })),
];

export function detectConflicts(): Conflict[] {
  const conflicts: Conflict[] = [];
  const seen = new Map<string, string>();

  for (const row of modepPathPlan) {
    const prev = seen.get(row.path);
    if (prev && prev !== row.owner) {
      conflicts.push({
        id: `path-${row.path}`,
        severity: "block",
        address: row.path,
        message: `OSC path claimed by both ${prev} and ${row.owner}`,
        involved: [prev, row.owner],
      });
    } else {
      seen.set(row.path, row.owner);
    }
  }

  conflicts.push({
    id: "modep-touchosc-midi",
    severity: "warn",
    address: "UDP:12101",
    message:
      "Stock MODEP TouchOSC support is MIDI-over-UDP (touchosc2midi), not path-addressed OSC. Use the Orange Pi bridge + /modep paths instead of fighting CC learn collisions.",
    involved: ["modep", "router"],
  });

  conflicts.push({
    id: "mft-midi-before-bridge",
    severity: "warn",
    address: "MIDI ch1 CC16–31",
    message:
      "Factory MFT Bank 2 CCs collide with SoftStep MIDI fallback CCs if both hit a merged MIDI bus before the bridge. Translate each controller on its own port into OSC first.",
    involved: ["mft", "softstep"],
  });

  conflicts.push({
    id: "softstep-hosted-osc",
    severity: "warn",
    address: "/modep/*",
    message:
      "SoftStep OSC message type works in Hosted mode only. Standalone SoftStep is MIDI — same OSC paths must come from the bridge table.",
    involved: ["softstep", "router"],
  });

  conflicts.push({
    id: "tx6-controller-mode",
    severity: "warn",
    address: "/tx6 vs MIDI CC1–37",
    message:
      "TX-6 controller-mode MIDI must never enter the /modep bridge without an allowlist.",
    involved: ["tx6", "modep"],
  });

  return conflicts;
}
