"use client";

import { devices } from "@/data/devices";
import type { Device } from "@/data/types";
import { Badge } from "@/components/ui/badge";

const roleLabel: Record<Device["role"], string> = {
  controller: "Controller",
  target: "Target",
  direct: "Direct",
  router: "Router",
};

export function DeviceList({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const controllers = devices.filter((d) => d.role === "controller");
  const targets = devices.filter((d) => d.role === "target" || d.role === "router");
  const directs = devices.filter((d) => d.role === "direct");

  return (
    <div className="device-list">
      <Section title="Controllers → map these">
        {controllers.map((d) => (
          <DeviceRow
            key={d.id}
            device={d}
            active={selectedId === d.id}
            onSelect={onSelect}
          />
        ))}
      </Section>
      <Section title="OSC targets">
        {targets.map((d) => (
          <DeviceRow
            key={d.id}
            device={d}
            active={selectedId === d.id}
            onSelect={onSelect}
          />
        ))}
      </Section>
      <Section title="Prefer direct">
        {directs.map((d) => (
          <DeviceRow
            key={d.id}
            device={d}
            active={selectedId === d.id}
            onSelect={onSelect}
          />
        ))}
      </Section>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="device-section">
      <h3 className="device-section__title">{title}</h3>
      <div className="device-section__items">{children}</div>
    </div>
  );
}

function DeviceRow({
  device,
  active,
  onSelect,
}: {
  device: Device;
  active: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      type="button"
      className={`device-row ${active ? "is-active" : ""}`}
      onClick={() => onSelect(device.id)}
    >
      <div className="device-row__top">
        <span className="device-row__name">{device.shortName}</span>
        <Badge variant="outline" className="device-row__role">
          {roleLabel[device.role]}
        </Badge>
      </div>
      <p className="device-row__meta">
        {device.nativeTransport}
        {device.namespace ? ` · ${device.namespace}` : ""}
      </p>
      {device.customConfig?.status === "needs-capture" && (
        <span className="device-row__flag">config needed</span>
      )}
      {device.usage === "avoid-surface" && (
        <span className="device-row__flag device-row__flag--muted">
          surface bypassed
        </span>
      )}
    </button>
  );
}
