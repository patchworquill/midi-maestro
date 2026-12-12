/** External knowledge sources the studio should absorb into the catalog/report. */
export const sheetSource = {
  id: "rig-spreadsheet",
  title: "Rig MIDI spreadsheet",
  url: "https://docs.google.com/spreadsheets/d/15oa2qz3b5g23gR8GaYYjJM07TAn60jnWSdz0V5KDjGI/edit?usp=drivesdk",
  status: "awaiting-access" as const,
  notes: [
    "Owner already organized rig control data here (OSC-first).",
    "Needs link sharing (Anyone with the link → Viewer) or a CSV/XLSX export dropped into OscBus Report → Import.",
    "Once imported, rows become the report backbone and can be promoted into src/data/devices.ts + routes.ts as OSC paths.",
  ],
};
