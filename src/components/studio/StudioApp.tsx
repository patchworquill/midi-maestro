"use client";

import { useState } from "react";
import { namespaces } from "@/data/universes";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UniverseStrip } from "./UniverseStrip";
import { DeviceList } from "./DeviceList";
import { DeviceDetail } from "./DeviceDetail";
import { RouteBoard } from "./RouteBoard";
import { ConflictPanel } from "./ConflictPanel";
import { CcMatrix } from "./CcMatrix";
import { RouterPlan } from "./RouterPlan";
import { AddDeviceForm } from "./AddDeviceForm";
import { ReportPanel } from "./ReportPanel";

export function StudioApp() {
  const [deviceId, setDeviceId] = useState("modep");
  const [nsId, setNsId] = useState<string | null>("modep");

  const activeRoot =
    namespaces.find((n) => n.id === nsId)?.root ?? null;

  return (
    <div className="studio">
      <header className="studio-hero">
        <div className="studio-hero__copy">
          <p className="brand">OscBus</p>
          <h1>OSC mapping studio for a MODEP-first rig</h1>
          <p className="lede">
            Unique paths instead of CC soup. SoftStep can speak OSC; Twister and
            Nanokey bridge MIDI → OSC once. Direct instruments stay direct.
          </p>
        </div>
        <div className="studio-hero__panel">
          <p className="eyebrow">Primary focus</p>
          <p className="mono hero-focus">
            SoftStep + MFT + Nanokey → /modep
          </p>
          <p className="hero-aside">
            SHRUB / Blackbox / TX-6 / Yamaha remain prefer-direct until you open
            their namespaces.
          </p>
        </div>
      </header>

      <UniverseStrip
        active={nsId ?? undefined}
        onSelect={(id) => setNsId((prev) => (prev === id ? null : id))}
      />

      <Tabs defaultValue="routes" className="studio-tabs">
        <TabsList className="studio-tabs__list">
          <TabsTrigger value="routes">Routes</TabsTrigger>
          <TabsTrigger value="devices">Devices</TabsTrigger>
          <TabsTrigger value="cc-map">/modep paths</TabsTrigger>
          <TabsTrigger value="conflicts">Conflicts</TabsTrigger>
          <TabsTrigger value="router">Router plan</TabsTrigger>
          <TabsTrigger value="report">Report</TabsTrigger>
          <TabsTrigger value="extend">Extend</TabsTrigger>
        </TabsList>

        <TabsContent value="routes" className="studio-tabs__panel">
          <div className="panel-intro">
            <h2>Enable these first</h2>
            <p>
              Primary routes feed /modep. Expand a card for SoftStep OSC or
              MIDI→OSC bridge steps.
              {activeRoot ? ` Showing ${activeRoot}.` : " Showing all namespaces."}
            </p>
          </div>
          <RouteBoard namespaceFilter={activeRoot} />
        </TabsContent>

        <TabsContent value="devices" className="studio-tabs__panel">
          <div className="devices-layout">
            <DeviceList selectedId={deviceId} onSelect={setDeviceId} />
            <DeviceDetail deviceId={deviceId} />
          </div>
        </TabsContent>

        <TabsContent value="cc-map" className="studio-tabs__panel">
          <CcMatrix />
        </TabsContent>

        <TabsContent value="conflicts" className="studio-tabs__panel">
          <ConflictPanel />
        </TabsContent>

        <TabsContent value="router" className="studio-tabs__panel">
          <RouterPlan />
        </TabsContent>

        <TabsContent value="report" className="studio-tabs__panel">
          <ReportPanel />
        </TabsContent>

        <TabsContent value="extend" className="studio-tabs__panel">
          <AddDeviceForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}
