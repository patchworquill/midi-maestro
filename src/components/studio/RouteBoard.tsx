"use client";

import { routes } from "@/data/routes";
import { getDevice } from "@/data/devices";
import { Badge } from "@/components/ui/badge";
import type { MappingRoute } from "@/data/types";

const priorityOrder = { primary: 0, secondary: 1, later: 2 } as const;

export function RouteBoard({
  namespaceFilter,
  focusTarget = "modep",
}: {
  namespaceFilter?: string | null;
  focusTarget?: string;
}) {
  const sorted = [...routes]
    .filter((r) =>
      namespaceFilter != null
        ? r.namespace === namespaceFilter ||
          r.namespace.startsWith(namespaceFilter)
        : true,
    )
    .sort(
      (a, b) =>
        priorityOrder[a.priority] - priorityOrder[b.priority] ||
        (a.targetId === focusTarget ? -1 : 0),
    );

  return (
    <div className="route-board">
      {sorted.map((route) => (
        <RouteCard key={route.id} route={route} />
      ))}
    </div>
  );
}

function RouteCard({ route }: { route: MappingRoute }) {
  const source = getDevice(route.sourceId);
  const target = getDevice(route.targetId);

  return (
    <article
      className={`route-card priority-${route.priority} status-${route.status}`}
    >
      <div className="route-card__top">
        <div className="route-card__path mono">
          <span>{source?.shortName ?? route.sourceId}</span>
          <span className="route-card__arrow">→</span>
          <span>{route.namespace}</span>
          {route.requiresBridge && (
            <span className="route-card__u">via bridge</span>
          )}
        </div>
        <div className="route-card__tags">
          <Badge variant="outline">{route.priority}</Badge>
          <Badge variant={route.status === "ready" ? "default" : "secondary"}>
            {route.status}
          </Badge>
        </div>
      </div>

      <h3>{route.name}</h3>
      <p>{route.description}</p>

      <div className="route-card__cols">
        <div>
          <h4>Source</h4>
          <ul>
            {route.sourceSurface.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4>OSC paths</h4>
          <ul className="mono">
            {route.targetPaths.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Filter</h4>
          <ul className="mono">
            {route.filter.allowPathPrefixes.map((p) => (
              <li key={p}>allow {p}</li>
            ))}
            {route.filter.dropMidiProgramChange && <li>drop MIDI PC</li>}
            {route.filter.dropNotes && <li>drop notes</li>}
            {route.filter.rewrite && <li>{route.filter.rewrite}</li>}
          </ul>
        </div>
      </div>

      <details className="route-card__steps">
        <summary>Enable steps</summary>
        <ol>
          {route.learnSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </details>
    </article>
  );
}
