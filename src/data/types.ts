export type DeviceRole =
  | "controller"
  | "target"
  | "direct"
  | "router";

export type UsagePreference = "prefer-direct" | "prefer-mapped" | "avoid-surface";

/** How a controller leaves the hardware before the bridge. */
export type TransportKind = "osc" | "midi" | "midi+osc" | "none";

export type ValueKind = "float01" | "bool" | "int" | "trigger" | "any";

export interface OscEndpoint {
  /** Full OSC address, e.g. /modep/fx/a/bypass */
  path: string;
  direction: "tx" | "rx" | "both";
  value: ValueKind;
  notes?: string;
}

export interface MidiBridgeHint {
  kind: "cc" | "note" | "program" | "pitchbend";
  channel?: number | string;
  number?: number | string;
  value?: string;
  notes?: string;
}

export interface ControlSurface {
  id: string;
  label: string;
  /** Canonical address after the bridge — always OSC in this studio */
  oscPath: string;
  value: ValueKind;
  /** Raw hardware transport before translation */
  transport: TransportKind;
  midiHint?: MidiBridgeHint;
  bank?: string;
  notes?: string;
  customConfigSlot?: boolean;
}

export interface FlashedConfigField {
  id: string;
  label: string;
  hint: string;
  value: string;
}

export interface Device {
  id: string;
  name: string;
  shortName: string;
  manufacturer: string;
  firmware?: string;
  role: DeviceRole;
  usage: UsagePreference;
  summary: string;
  /** Preferred egress from the device itself */
  nativeTransport: TransportKind;
  ports: string[];
  /** OSC namespace root for this device as a destination */
  namespace?: string;
  osc: OscEndpoint[];
  /** Optional MIDI facts kept only as bridge/source hints */
  midiHints: MidiBridgeHint[];
  controls: ControlSurface[];
  mappingNotes: string[];
  customConfig?: {
    editor: string;
    status: "factory-defaults" | "needs-capture" | "captured";
    fields: FlashedConfigField[];
    fileHint: string;
  };
}

export interface RouteFilter {
  /** Only these OSC path prefixes pass */
  allowPathPrefixes: string[];
  dropMidiProgramChange?: boolean;
  dropNotes?: boolean;
  rewrite?: string;
}

export interface MappingRoute {
  id: string;
  name: string;
  priority: "primary" | "secondary" | "later";
  sourceId: string;
  targetId: string;
  namespace: string;
  description: string;
  sourceSurface: string[];
  targetPaths: string[];
  filter: RouteFilter;
  learnSteps: string[];
  status: "planned" | "ready" | "needs-config";
  /** true when hardware speaks MIDI and the Orange Pi/FPGA bridge emits OSC */
  requiresBridge: boolean;
}

export interface Conflict {
  id: string;
  severity: "warn" | "block";
  address: string;
  message: string;
  involved: string[];
}

export interface NamespacePlan {
  id: string;
  name: string;
  targetId: string;
  /** OSC root, e.g. /modep */
  root: string;
  purpose: string;
  color: string;
  udpHint?: string;
}
