"use client";

import type { Device } from "@/data/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useFlashedConfigs } from "@/lib/config-store";

export function FlashedConfigPanel({ device }: { device: Device }) {
  const cfg = device.customConfig;
  const { hydrated, getField, setField, markCaptured, configs } =
    useFlashedConfigs();

  if (!cfg) return null;

  const status =
    (hydrated && configs[device.id]?.__status === "captured"
      ? "captured"
      : cfg.status) ?? "needs-capture";

  return (
    <section className="flash-panel">
      <div className="flash-panel__head">
        <div>
          <h3>Flashed config</h3>
          <p>
            Record what is actually on the hardware after {cfg.editor}. Local to
            this browser until you export a dump.
          </p>
        </div>
        <Badge variant={status === "captured" ? "default" : "outline"}>
          {status === "captured" ? "captured" : "needs capture"}
        </Badge>
      </div>

      <p className="flash-panel__hint mono">{cfg.fileHint}</p>

      <div className="flash-fields">
        {cfg.fields.map((field) => (
          <label key={field.id} className="flash-field">
            <span>{field.label}</span>
            <Input
              value={
                hydrated
                  ? getField(device.id, field.id, field.value)
                  : field.value
              }
              placeholder={field.hint}
              onChange={(e) => setField(device.id, field.id, e.target.value)}
            />
            <span className="flash-field__hint">{field.hint}</span>
          </label>
        ))}
      </div>

      <Button
        type="button"
        variant="secondary"
        onClick={() => markCaptured(device.id)}
      >
        Mark flashed config captured
      </Button>
    </section>
  );
}
