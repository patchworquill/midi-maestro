import type { Device } from "./types";

export const devices: Device[] = [
  {
    id: "modep",
    name: "MODEP",
    shortName: "MODEP",
    manufacturer: "Blokas (Patchbox / Orange Pi)",
    firmware: "MODEP on Patchbox OS",
    role: "target",
    usage: "avoid-surface",
    summary:
      "Primary OSC destination. Stock MODEP often reaches parameters via TouchOSC→MIDI (port 12101) — this studio instead targets unique OSC paths through a host bridge so addresses stay end-to-end like ArtNet, not shared CC space.",
    nativeTransport: "osc",
    ports: ["UDP OSC (bridge)", "USB MIDI (legacy learn)", "ALSA seq"],
    namespace: "/modep",
    osc: [
      {
        path: "/modep/fx/*/bypass",
        direction: "rx",
        value: "bool",
        notes: "0 / 1 latching. SoftStep + Nanokey pads preferred.",
      },
      {
        path: "/modep/fx/*/param/*",
        direction: "rx",
        value: "float01",
        notes: "Normalized 0–1 continuous params from MFT / Nanokey knobs.",
      },
      {
        path: "/modep/board/expression",
        direction: "rx",
        value: "float01",
        notes: "SoftStep pressure / Y-inc expression bus.",
      },
      {
        path: "/modep/board/scene",
        direction: "rx",
        value: "int",
        notes: "Optional scene / pedalboard index.",
      },
    ],
    midiHints: [
      {
        kind: "cc",
        channel: "any",
        number: "learned",
        notes:
          "Legacy path: MIDI learn still works. Prefer bridge OSC→plugin bind so paths are stable across boards.",
      },
    ],
    controls: [],
    mappingNotes: [
      "Tiny onboard surface is intentionally bypassed — controllers own hands-on via OSC.",
      "TouchOSC on :12101 is MIDI-over-OSC branding; do not confuse with this path table.",
      "Bind bridge subscribers once per pedalboard template; keep path names stable.",
    ],
  },
  {
    id: "fm1-shrub",
    name: "M-VAVE FM-1 (SHRUB)",
    shortName: "SHRUB",
    manufacturer: "M-VAVE / Xfer Records",
    firmware: "SHRUB (Xfer)",
    role: "direct",
    usage: "prefer-direct",
    summary:
      "Prefer playing SHRUB directly. Optional /shrub/* OSC from Twister bank via bridge (MIDI CC → OSC, or future native).",
    nativeTransport: "midi",
    ports: ["USB device", "USB host", "TRS MIDI", "Bluetooth MIDI"],
    namespace: "/shrub",
    osc: [
      { path: "/shrub/macro/1", direction: "rx", value: "float01", notes: "Maps from CC16" },
      { path: "/shrub/macro/2", direction: "rx", value: "float01", notes: "Maps from CC17" },
      { path: "/shrub/macro/3", direction: "rx", value: "float01", notes: "Maps from CC18" },
      { path: "/shrub/macro/4", direction: "rx", value: "float01", notes: "Maps from CC19" },
      { path: "/shrub/wt/a", direction: "rx", value: "float01", notes: "Maps from CC20" },
      { path: "/shrub/wt/b", direction: "rx", value: "float01", notes: "Maps from CC21" },
      { path: "/shrub/fx/reverb", direction: "rx", value: "float01", notes: "Maps from CC91" },
      { path: "/shrub/fx/delay", direction: "rx", value: "float01", notes: "Maps from CC94" },
    ],
    midiHints: [
      { kind: "cc", number: 16, notes: "Macro 1" },
      { kind: "cc", number: 17, notes: "Macro 2" },
      { kind: "cc", number: 18, notes: "Macro 3" },
      { kind: "cc", number: 19, notes: "Macro 4" },
      { kind: "cc", number: 20, notes: "Wavetable A" },
      { kind: "cc", number: 21, notes: "Wavetable B" },
      { kind: "note", channel: "any", notes: "OMNI / 1–16 / MPE" },
    ],
    controls: [
      {
        id: "shrub-macro-1",
        label: "Macro 1",
        oscPath: "/shrub/macro/1",
        value: "float01",
        transport: "midi",
        midiHint: { kind: "cc", number: 16 },
      },
      {
        id: "shrub-macro-2",
        label: "Macro 2",
        oscPath: "/shrub/macro/2",
        value: "float01",
        transport: "midi",
        midiHint: { kind: "cc", number: 17 },
      },
      {
        id: "shrub-macro-3",
        label: "Macro 3",
        oscPath: "/shrub/macro/3",
        value: "float01",
        transport: "midi",
        midiHint: { kind: "cc", number: 18 },
      },
      {
        id: "shrub-macro-4",
        label: "Macro 4",
        oscPath: "/shrub/macro/4",
        value: "float01",
        transport: "midi",
        midiHint: { kind: "cc", number: 19 },
      },
    ],
    mappingNotes: [
      "Keep playable from the panel; OSC macros are optional reach-for controls.",
      "Bridge may re-emit MIDI CC to SHRUB until an OSC listener exists on the FM-1 path.",
    ],
  },
  {
    id: "blackbox",
    name: "1010music Blackbox (JOEBOX)",
    shortName: "Blackbox",
    manufacturer: "1010music / Justin Joe mod",
    firmware: "JOEBOX 2 on stock 3.1.9",
    role: "direct",
    usage: "prefer-direct",
    summary:
      "Direct performer. /blackbox/* addresses planned for throw FX; hardware still learns MIDI CC (≤8 per pad).",
    nativeTransport: "midi",
    ports: ["USB MIDI", "DIN MIDI"],
    namespace: "/blackbox",
    osc: [
      {
        path: "/blackbox/pad/*/fx/*",
        direction: "rx",
        value: "float01",
        notes: "Bridge translates to learned CC until native OSC appears.",
      },
      {
        path: "/blackbox/preset",
        direction: "rx",
        value: "int",
        notes: "Program change wrapper.",
      },
    ],
    midiHints: [
      {
        kind: "cc",
        number: "learned",
        notes: "INFO → Learn. Max 8 CC maps per pad.",
      },
      { kind: "cc", number: 1, notes: "Mod wheel" },
      { kind: "program", notes: "Preset recall 0–127" },
    ],
    controls: [],
    mappingNotes: [
      "JOEBOX keeps stock MIDI learn — OSC namespace is the studio address of record.",
    ],
  },
  {
    id: "tx6",
    name: "Teenage Engineering TX-6",
    shortName: "TX-6",
    manufacturer: "Teenage Engineering",
    role: "direct",
    usage: "prefer-direct",
    summary: "Field mixer used directly. /tx6/* reserved if remoting later.",
    nativeTransport: "midi",
    ports: ["USB-C", "BLE MIDI"],
    namespace: "/tx6",
    osc: [
      { path: "/tx6/track/*/volume", direction: "rx", value: "float01", notes: "From CC7 ch1–6" },
      { path: "/tx6/track/*/mute", direction: "rx", value: "bool", notes: "From CC120" },
      { path: "/tx6/main/volume", direction: "rx", value: "float01", notes: "From CC7 ch7" },
    ],
    midiHints: [
      { kind: "cc", channel: "1–6", number: 7, notes: "Track volume" },
      { kind: "cc", channel: "1–6", number: 120, notes: "Mute/solo" },
      { kind: "cc", channel: 1, number: "1–37", notes: "Controller-mode TX — keep off MODEP bus" },
    ],
    controls: [],
    mappingNotes: [
      "Do not merge TX-6 controller-mode MIDI into the /modep bridge without filters.",
    ],
  },
  {
    id: "yamaha",
    name: "Yamaha MIDI Piano",
    shortName: "Yamaha",
    manufacturer: "Yamaha",
    role: "direct",
    usage: "prefer-direct",
    summary: "Played directly. Notes stay under /notes or raw MIDI — never parameter namespaces.",
    nativeTransport: "midi",
    ports: ["DIN MIDI out", "USB MIDI (if equipped)"],
    namespace: "/notes",
    osc: [
      {
        path: "/notes/yamaha",
        direction: "tx",
        value: "any",
        notes: "Optional OSC note wrapper; default is DIN MIDI direct.",
      },
    ],
    midiHints: [
      { kind: "note", channel: 1, notes: "Primary note stream" },
      { kind: "cc", channel: 1, number: 64, notes: "Sustain" },
    ],
    controls: [],
    mappingNotes: ["Treat as a note source only in the router plan."],
  },
  {
    id: "mft",
    name: "Midi Fighter Twister",
    shortName: "MFT",
    manufacturer: "DJ TechTools",
    role: "controller",
    usage: "prefer-mapped",
    summary:
      "MIDI-native knobs. Bridge maps Bank 1 encoders → /modep/fx/.../param/*, Bank 2 → /shrub/*, Bank 3 → /blackbox/*.",
    nativeTransport: "midi",
    ports: ["USB MIDI"],
    osc: [],
    midiHints: [
      { kind: "cc", channel: 1, number: "0–15", notes: "Bank 1 encoders (factory)" },
      { kind: "cc", channel: 1, number: "16–31", notes: "Bank 2 encoders" },
      { kind: "cc", channel: 2, number: "0–63", notes: "Encoder switches" },
    ],
    controls: Array.from({ length: 16 }, (_, i) => ({
      id: `mft-enc-${i + 1}`,
      label: `Encoder ${i + 1}`,
      oscPath: `/modep/fx/bank1/param/${i + 1}`,
      value: "float01" as const,
      transport: "midi" as const,
      midiHint: { kind: "cc" as const, channel: 1, number: i },
      bank: "Bank 1 → /modep",
      customConfigSlot: true,
    })),
    mappingNotes: [
      "Utility: absolute CC for stable bridge scaling to 0–1 floats.",
      "Switches: CC Toggle → /modep/fx/.../bypass bool.",
      "Record Utility export after flash.",
    ],
    customConfig: {
      editor: "Midi Fighter Utility",
      status: "needs-capture",
      fileHint: "Export settings after Send to Midi Fighter",
      fields: [
        {
          id: "mft-file",
          label: "Flashed settings file / name",
          hint: "e.g. MODEP-OSC-Bank1-v1",
          value: "",
        },
        {
          id: "mft-bank1",
          label: "Bank 1 → OSC",
          hint: "Bridge table: CC0–15 → /modep/fx/bank1/param/1–16",
          value: "/modep continuous",
        },
        {
          id: "mft-bank2",
          label: "Bank 2 → OSC",
          hint: "CC→/shrub/macro/* etc.",
          value: "/shrub macros",
        },
        {
          id: "mft-bank3",
          label: "Bank 3 → OSC",
          hint: "Later /blackbox throws",
          value: "/blackbox throws — later",
        },
      ],
    },
  },
  {
    id: "softstep",
    name: "Keith McMillen SoftStep 2",
    shortName: "SoftStep",
    manufacturer: "Keith McMillen Instruments",
    role: "controller",
    usage: "prefer-mapped",
    summary:
      "Can emit OSC natively (Advanced Editor, Hosted mode, message type OSC) or MIDI in Standalone. Prefer OSC prefixes under /modep for bypass + expression.",
    nativeTransport: "midi+osc",
    ports: ["USB MIDI", "OSC UDP (hosted editor)", "exp / CV"],
    osc: [
      {
        path: "/modep/fx/a/bypass",
        direction: "tx",
        value: "bool",
        notes: "Key 1 — SoftStep OSC prefix or bridge from Toggle CC",
      },
      {
        path: "/modep/board/expression",
        direction: "tx",
        value: "float01",
        notes: "Key 10 pressure",
      },
    ],
    midiHints: [
      {
        kind: "cc",
        number: "per-key",
        notes: "Standalone Toggle/Pressure CCs if not using Hosted OSC",
      },
    ],
    controls: Array.from({ length: 10 }, (_, i) => ({
      id: `ss-key-${i + 1}`,
      label: `Key ${i + 1}`,
      oscPath:
        i < 4
          ? `/modep/fx/${String.fromCharCode(97 + i)}/bypass`
          : i === 9
            ? "/modep/board/expression"
            : `/modep/fx/extra/${i + 1}`,
      value: (i < 4 ? "bool" : i === 9 ? "float01" : "bool") as "bool" | "float01",
      transport: "midi+osc" as const,
      customConfigSlot: true,
      notes:
        i < 4
          ? "OSC bypass (or MIDI Toggle → bridge)"
          : i === 9
            ? "Pressure → expression"
            : "Assign in SoftStep Editor",
    })),
    mappingNotes: [
      "Hosted OSC: Settings → I/O → OSC out IP/port; modline Message Type = OSC; prefix e.g. /modep/fx/a/bypass.",
      "Standalone: MIDI only — bridge translates to the same OSC paths.",
      "Capture preset + whether Hosted OSC or Standalone MIDI.",
    ],
    customConfig: {
      editor: "SoftStep Basic / Advanced Editor",
      status: "needs-capture",
      fileHint: "Preset name + Hosted OSC vs Standalone",
      fields: [
        {
          id: "ss-preset",
          label: "Flashed preset name",
          hint: "As shown in SoftStep Editor",
          value: "",
        },
        {
          id: "ss-mode",
          label: "Transport mode",
          hint: "Hosted OSC (preferred) or Standalone MIDI→bridge",
          value: "",
        },
        {
          id: "ss-keys-1-4",
          label: "Keys 1–4 OSC paths",
          hint: "/modep/fx/a–d/bypass",
          value: "/modep/fx/a|b|c|d/bypass",
        },
        {
          id: "ss-keys-9-10",
          label: "Key 10 expression",
          hint: "/modep/board/expression",
          value: "/modep/board/expression",
        },
        {
          id: "ss-osc-port",
          label: "OSC out IP:port",
          hint: "Default editor 127.0.0.1:7000 — point at Orange Pi bridge",
          value: "",
        },
      ],
    },
  },
  {
    id: "nanokey",
    name: "Korg nanoKEY Studio",
    shortName: "Nanokey",
    manufacturer: "Korg",
    role: "controller",
    usage: "prefer-mapped",
    summary:
      "MIDI-native. Bridge: knobs → /modep/.../param/*, pads → /modep/.../bypass, keys → /notes (or raw MIDI).",
    nativeTransport: "midi",
    ports: ["USB MIDI", "Bluetooth MIDI"],
    osc: [],
    midiHints: [
      { kind: "note", notes: "Keyboard → /notes namespace or direct MIDI" },
      { kind: "cc", number: "knobs", notes: "Scene CCs → bridge → OSC floats" },
      { kind: "program", notes: "Drop before /modep" },
    ],
    controls: [
      ...Array.from({ length: 8 }, (_, i) => ({
        id: `nks-knob-${i + 1}`,
        label: `Knob ${i + 1}`,
        oscPath: `/modep/fx/desk/param/${i + 1}`,
        value: "float01" as const,
        transport: "midi" as const,
        midiHint: { kind: "cc" as const, number: 40 + i },
        notes: "Planned CC40–47 → OSC",
        customConfigSlot: true,
      })),
      ...Array.from({ length: 8 }, (_, i) => ({
        id: `nks-pad-${i + 1}`,
        label: `Pad ${i + 1}`,
        oscPath: `/modep/fx/desk/pad/${i + 1}/bypass`,
        value: "bool" as const,
        transport: "midi" as const,
        midiHint: { kind: "cc" as const, number: 48 + i, value: "toggle 0/127" },
        notes: "CC Toggle → OSC bool",
        customConfigSlot: true,
      })),
    ],
    mappingNotes: [
      "KORG KONTROL scene MODEP: knobs CC40–47, pads CC Toggle 48–55, no Program Change.",
      "Keyboard channel separate — bridge routes notes away from /modep.",
    ],
    customConfig: {
      editor: "KORG KONTROL Editor",
      status: "needs-capture",
      fileHint: "Scene name + dump",
      fields: [
        {
          id: "nks-scene",
          label: "Active scene",
          hint: "e.g. Scene 1 · MODEP-OSC",
          value: "",
        },
        {
          id: "nks-knobs",
          label: "Knob → OSC map",
          hint: "CC40–47 → /modep/fx/desk/param/1–8",
          value: "/modep/fx/desk/param/1–8",
        },
        {
          id: "nks-pads",
          label: "Pad → OSC map",
          hint: "CC Toggle 48–55 → /modep/fx/desk/pad/*/bypass",
          value: "/modep/fx/desk/pad/1–8/bypass",
        },
      ],
    },
  },
  {
    id: "router",
    name: "OSC Router (Orange Pi / future FPGA)",
    shortName: "Router",
    manufacturer: "Plan",
    role: "router",
    usage: "prefer-mapped",
    summary:
      "The ArtNet moment for this rig: every control becomes a unique OSC path. MIDI controllers are translated once; destinations subscribe to paths, not shared CC numbers.",
    nativeTransport: "osc",
    ports: ["UDP OSC", "USB MIDI host", "ALSA", "DIN merge (future FPGA)"],
    osc: [
      {
        path: "/bridge/status",
        direction: "both",
        value: "any",
        notes: "Health / namespace table version",
      },
    ],
    midiHints: [],
    controls: [],
    mappingNotes: [
      "Phase 1: Python/Node midiin → osc-js on Orange Pi using this path table.",
      "SoftStep Hosted OSC can skip MIDI and hit the same paths directly.",
      "Phase 2: FPGA router burns the same path table.",
      "MODEP plugin binds subscribe to /modep/... ; never to raw CC.",
    ],
  },
];

export function getDevice(id: string): Device | undefined {
  return devices.find((d) => d.id === id);
}
