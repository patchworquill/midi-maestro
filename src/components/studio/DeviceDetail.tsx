"use client";

import { getDevice } from "@/data/devices";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FlashedConfigPanel } from "./FlashedConfigPanel";

export function DeviceDetail({ deviceId }: { deviceId: string }) {
  const device = getDevice(deviceId);
  if (!device) {
    return <p className="empty-state">Select a device.</p>;
  }

  return (
    <div className="device-detail">
      <header className="device-detail__header">
        <div>
          <p className="eyebrow">{device.manufacturer}</p>
          <h2>{device.name}</h2>
          {device.firmware && (
            <p className="device-detail__fw">{device.firmware}</p>
          )}
        </div>
        <div className="device-detail__badges">
          <Badge>{device.role}</Badge>
          <Badge variant="outline">{device.nativeTransport}</Badge>
          {device.namespace && (
            <Badge variant="outline">{device.namespace}</Badge>
          )}
          {device.usage === "avoid-surface" && (
            <Badge variant="secondary">hands-on via OSC</Badge>
          )}
          {device.usage === "prefer-direct" && (
            <Badge variant="secondary">prefer direct</Badge>
          )}
        </div>
      </header>

      <p className="device-detail__summary">{device.summary}</p>

      <div className="detail-grid">
        <section>
          <h3>Ports</h3>
          <ul className="plain-list">
            {device.ports.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
        <section>
          <h3>Mapping notes</h3>
          <ul className="plain-list">
            {device.mappingNotes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="impl-section">
        <h3>OSC addresses</h3>
        {device.osc.length === 0 ? (
          <p className="empty-state">
            No native OSC — bridge translates hardware MIDI into the control
            surface paths below.
          </p>
        ) : (
          <div className="table-wrap">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Path</TableHead>
                  <TableHead>Dir</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {device.osc.map((row) => (
                  <TableRow key={row.path}>
                    <TableCell className="mono">{row.path}</TableCell>
                    <TableCell className="mono">{row.direction}</TableCell>
                    <TableCell className="mono">{row.value}</TableCell>
                    <TableCell>{row.notes}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>

      {device.midiHints.length > 0 && (
        <section className="impl-section">
          <h3>MIDI bridge hints</h3>
          <p className="device-detail__fw">
            Hardware facts used only until/unless the device speaks OSC.
          </p>
          <div className="table-wrap">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Kind</TableHead>
                  <TableHead>Ch</TableHead>
                  <TableHead>#</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {device.midiHints.map((row, i) => (
                  <TableRow key={`${row.kind}-${i}`}>
                    <TableCell className="mono">{row.kind}</TableCell>
                    <TableCell className="mono">
                      {row.channel != null ? String(row.channel) : "—"}
                    </TableCell>
                    <TableCell className="mono">
                      {row.number != null ? String(row.number) : "—"}
                    </TableCell>
                    <TableCell>{row.notes}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>
      )}

      {device.controls.length > 0 && (
        <section className="impl-section">
          <h3>Control → OSC map</h3>
          <div className="control-grid">
            {device.controls.map((c) => (
              <div key={c.id} className="control-tile">
                <span className="control-tile__label">{c.label}</span>
                <span className="control-tile__addr mono">{c.oscPath}</span>
                <span className="control-tile__beh">
                  {c.value} · {c.transport}
                </span>
                {c.notes && <span className="control-tile__notes">{c.notes}</span>}
              </div>
            ))}
          </div>
        </section>
      )}

      {device.customConfig && <FlashedConfigPanel device={device} />}
    </div>
  );
}
