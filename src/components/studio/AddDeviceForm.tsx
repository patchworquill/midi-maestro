"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCustomDevices, type CustomDeviceDraft } from "@/lib/custom-devices";

export function AddDeviceForm() {
  const { devices, addDevice, removeDevice, hydrated } = useCustomDevices();
  const [draft, setDraft] = useState<CustomDeviceDraft>({
    name: "",
    manufacturer: "",
    role: "controller",
    summary: "",
    universe: "",
    notes: "",
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.name.trim()) return;
    addDevice(draft);
    setDraft({
      name: "",
      manufacturer: "",
      role: "controller",
      summary: "",
      universe: "",
      notes: "",
    });
  }

  return (
    <div className="add-device">
      <header>
        <h3>Add a device</h3>
        <p>
          Extend the catalog when something new joins the rig. Stored in this
          browser; promote into <span className="mono">src/data/devices.ts</span>{" "}
          when a mapping is proven.
        </p>
      </header>

      <form className="add-device__form" onSubmit={submit}>
        <label>
          Name
          <Input
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            placeholder="e.g. Midex 3×3"
            required
          />
        </label>
        <label>
          Manufacturer
          <Input
            value={draft.manufacturer}
            onChange={(e) =>
              setDraft({ ...draft, manufacturer: e.target.value })
            }
            placeholder="Brand"
          />
        </label>
        <label>
          Role
          <select
            className="border-input bg-transparent h-8 w-full rounded-lg border px-2.5 text-sm"
            value={draft.role}
            onChange={(e) =>
              setDraft({
                ...draft,
                role: e.target.value as CustomDeviceDraft["role"],
              })
            }
          >
            <option value="controller">Controller</option>
            <option value="target">Target</option>
            <option value="direct">Direct</option>
            <option value="router">Router</option>
          </select>
        </label>
        <label>
          Universe (optional)
          <Input
            value={draft.universe}
            onChange={(e) => setDraft({ ...draft, universe: e.target.value })}
            placeholder="6"
            inputMode="numeric"
          />
        </label>
        <label className="span-2">
          Summary
          <Input
            value={draft.summary}
            onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
            placeholder="What it does in this rig"
          />
        </label>
        <label className="span-2">
          Implementation notes
          <Input
            value={draft.notes}
            onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
            placeholder="Known CCs, learn quirks, file locations…"
          />
        </label>
        <Button type="submit" className="span-2">
          Add to catalog
        </Button>
      </form>

      {hydrated && devices.length > 0 && (
        <ul className="custom-device-list">
          {devices.map((d) => (
            <li key={d.id}>
              <div>
                <strong>{d.name}</strong>
                <span className="mono">
                  {d.role}
                  {d.universe != null ? ` · U${d.universe}` : ""}
                </span>
                <p>{d.summary || d.notes || "No notes yet"}</p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeDevice(d.id)}
              >
                Remove
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
