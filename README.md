# midi-maestro (OscBus)

OSC-first mapping studio and control router for a MODEP-centric hardware rig.

Unique OSC paths instead of shared MIDI CC cells. SoftStep can speak OSC natively; Midi Fighter Twister and nanoKEY Studio bridge MIDI → OSC once. Direct instruments (Blackbox, SHRUB, TX-6, Yamaha) stay direct until you open their namespaces.

Licensed under **GPL-3.0** (see `LICENSE`).

## Rig focus

| Prefer mapped (hands-on → OSC) | Prefer direct |
| --- | --- |
| SoftStep 2 (native OSC in Hosted mode) | 1010 Blackbox (JOEBOX) |
| Midi Fighter Twister (MIDI → bridge) | FM-1 / SHRUB |
| Korg nanoKEY Studio (MIDI → bridge) | Yamaha MIDI piano |
| → **MODEP** `/modep` (primary) | TX-6 |

## Namespaces

| Root | Purpose |
| --- | --- |
| `/modep` | SoftStep + MFT Bank1 + Nanokey knobs/pads |
| `/shrub` | Optional MFT Bank2 macros |
| `/blackbox` | Later throw FX |
| `/notes` | Nanokey keys / Yamaha |
| `/tx6` | Reserved / direct |

## Why OSC (not MIDI learn)

MIDI shares 16×128 CC cells across a merged bus. OSC paths are destination-specific end-to-end. Controllers that only speak MIDI still work: the Orange Pi (later FPGA) bridge translates them **once** into paths.

Stock MODEP TouchOSC on UDP `12101` is MIDI-over-UDP (`touchosc2midi`) — not this path table. Prefer the bridge + `/modep/...` subscribers.

## Clone & run

```bash
git clone https://github.com/patchworquill/midi-maestro.git
cd midi-maestro
npm install
npm run dev
```

Open [http://127.0.0.1:4317](http://127.0.0.1:4317).


## Device toolkits (submodules)

| Path | Upstream |
| --- | --- |
| `devices/korg` | [korg-kontrol-config](https://github.com/patchworquill/korg-kontrol-config) — plain-text Kontrol Editor codecs |
| `devices/mft` | Midi Fighter Twister open firmware |
| `devices/launchpad` | Launchpad core firmware |
| `softstep_editor` | SoftStep editor (open source) |

```bash
git submodule update --init --recursive
cd devices/korg && python3 -m pip install -e ".[dev]"
korg-kontrol summary fixtures/nanokey_studio/2026-08-30-first-try.nanokey_st_set
```

## Spreadsheet source

https://docs.google.com/spreadsheets/d/15oa2qz3b5g23gR8GaYYjJM07TAn60jnWSdz0V5KDjGI/edit?usp=drivesdk

Share **Anyone with the link → Viewer**, or import CSV under **Report**.

## Data

- `src/data/devices.ts` — OSC addresses + MIDI bridge hints
- `src/data/routes.ts` — mappings, filters, path registry
- `src/data/universes.ts` — namespace table

## History

This repository started as an experimental Linux MIDI stream router stub and is now the home of OscBus — the mapping studio and future MIDI→OSC / FPGA router plan for the same problem space.
