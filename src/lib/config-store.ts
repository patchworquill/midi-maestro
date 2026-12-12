"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "midi-mapping-studio.flashed-configs.v1";

export type FlashedConfigMap = Record<string, Record<string, string>>;

function readStore(): FlashedConfigMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as FlashedConfigMap;
  } catch {
    return {};
  }
}

function writeStore(data: FlashedConfigMap) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useFlashedConfigs() {
  const [configs, setConfigs] = useState<FlashedConfigMap>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setConfigs(readStore());
    setHydrated(true);
  }, []);

  const setField = useCallback(
    (deviceId: string, fieldId: string, value: string) => {
      setConfigs((prev) => {
        const next = {
          ...prev,
          [deviceId]: {
            ...(prev[deviceId] ?? {}),
            [fieldId]: value,
          },
        };
        writeStore(next);
        return next;
      });
    },
    [],
  );

  const getField = useCallback(
    (deviceId: string, fieldId: string, fallback = "") => {
      return configs[deviceId]?.[fieldId] ?? fallback;
    },
    [configs],
  );

  const markCaptured = useCallback((deviceId: string) => {
    setField(deviceId, "__status", "captured");
  }, [setField]);

  return { configs, hydrated, setField, getField, markCaptured };
}
