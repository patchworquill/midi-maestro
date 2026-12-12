"use client";

import { useCallback, useEffect, useState } from "react";
import type { DeviceRole } from "@/data/types";

const STORAGE_KEY = "midi-mapping-studio.custom-devices.v1";

export interface CustomDeviceDraft {
  name: string;
  manufacturer: string;
  role: DeviceRole;
  summary: string;
  universe: string;
  notes: string;
}

export interface CustomDevice {
  id: string;
  name: string;
  manufacturer: string;
  role: DeviceRole;
  summary: string;
  notes: string;
  universe: number | null;
  createdAt: string;
}

function read(): CustomDevice[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CustomDevice[];
  } catch {
    return [];
  }
}

function write(devices: CustomDevice[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(devices));
}

export function useCustomDevices() {
  const [devices, setDevices] = useState<CustomDevice[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setDevices(read());
    setHydrated(true);
  }, []);

  const addDevice = useCallback((draft: CustomDeviceDraft) => {
    const universeNum = draft.universe.trim()
      ? Number(draft.universe)
      : null;
    const next: CustomDevice = {
      ...draft,
      id: `custom-${Date.now()}`,
      universe:
        universeNum != null && Number.isFinite(universeNum)
          ? universeNum
          : null,
      createdAt: new Date().toISOString(),
    };
    setDevices((prev) => {
      const list = [...prev, next];
      write(list);
      return list;
    });
  }, []);

  const removeDevice = useCallback((id: string) => {
    setDevices((prev) => {
      const list = prev.filter((d) => d.id !== id);
      write(list);
      return list;
    });
  }, []);

  return { devices, hydrated, addDevice, removeDevice };
}
