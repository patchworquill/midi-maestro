"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { sheetSource } from "@/data/sources";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  clearImportedSheets,
  csvToTable,
  loadImportedSheets,
  saveImportedSheets,
  type CsvTable,
  type ImportedSheetBundle,
} from "@/lib/csv";

export function ReportPanel() {
  const [bundle, setBundle] = useState<ImportedSheetBundle | null>(null);
  const [active, setActive] = useState(0);
  const [paste, setPaste] = useState("");
  const [pasteName, setPasteName] = useState("Sheet1");
  const [hydrated, setHydrated] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setBundle(loadImportedSheets());
    setHydrated(true);
  }, []);

  const table: CsvTable | null = bundle?.tables[active] ?? null;

  const stats = useMemo(() => {
    if (!bundle) return null;
    return {
      tables: bundle.tables.length,
      rows: bundle.tables.reduce((n, t) => n + t.rows.length, 0),
      cols: bundle.tables.reduce((n, t) => Math.max(n, t.headers.length), 0),
    };
  }, [bundle]);

  const persist = useCallback((next: ImportedSheetBundle) => {
    saveImportedSheets(next);
    setBundle(next);
    setActive(0);
  }, []);

  const ingestTexts = useCallback(
    (files: { name: string; text: string }[]) => {
      const tables = files.map((f) =>
        csvToTable(f.name.replace(/\.csv$/i, ""), f.text),
      );
      const next: ImportedSheetBundle = {
        sourceUrl: sheetSource.url,
        importedAt: new Date().toISOString(),
        tables: [...(bundle?.tables ?? []), ...tables],
      };
      persist(next);
      setNotice(
        `Imported ${tables.length} table${tables.length === 1 ? "" : "s"} · ${tables.reduce((n, t) => n + t.rows.length, 0)} rows. Ready to merge into the catalog.`,
      );
    },
    [bundle, persist],
  );

  async function onFiles(fileList: FileList | null) {
    if (!fileList?.length) return;
    const texts: { name: string; text: string }[] = [];
    for (const file of Array.from(fileList)) {
      if (!file.name.toLowerCase().endsWith(".csv") && file.type !== "text/csv") {
        setNotice(`Skipped ${file.name} — drop CSV exports (File → Download → CSV).`);
        continue;
      }
      texts.push({ name: file.name, text: await file.text() });
    }
    if (texts.length) ingestTexts(texts);
  }

  function onPasteImport() {
    if (!paste.trim()) return;
    ingestTexts([{ name: pasteName || "Pasted", text: paste }]);
    setPaste("");
  }

  function clearAll() {
    clearImportedSheets();
    setBundle(null);
    setNotice("Cleared imported sheet data from this browser.");
  }

  return (
    <div className="report-panel">
      <header className="report-panel__head">
        <div>
          <h2>Rig report</h2>
          <p>
            Pull your organized spreadsheet into OscBus, then promote rows into
            OSC paths, devices, and routes.
          </p>
        </div>
        <Badge variant="outline">
          {hydrated && bundle ? "imported" : sheetSource.status}
        </Badge>
      </header>

      <article className="report-source">
        <div>
          <p className="eyebrow">Source</p>
          <h3>{sheetSource.title}</h3>
          <a
            href={sheetSource.url}
            target="_blank"
            rel="noreferrer"
            className="report-source__link"
          >
            Open Google Sheet
          </a>
          <ul className="plain-list">
            {sheetSource.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <div className="report-source__access">
          <h4>Unlock for the agent</h4>
          <ol>
            <li>
              In the Sheet: <strong>Share → Anyone with the link → Viewer</strong>
            </li>
            <li>
              Or <strong>File → Download → Comma-separated values (.csv)</strong>{" "}
              for each tab and drop them below
            </li>
          </ol>
        </div>
      </article>

      <section className="report-import">
        <h3>Import CSV</h3>
        <label className="dropzone">
          <input
            type="file"
            accept=".csv,text/csv"
            multiple
            onChange={(e) => onFiles(e.target.files)}
          />
          <span>Drop CSV exports here, or click to choose files</span>
          <span className="dropzone__hint">
            One file per sheet tab · OSC paths, SoftStep / MFT / Nanokey / MODEP tabs welcome
          </span>
        </label>

        <div className="paste-block">
          <label>
            Table name
            <input
              className="border-input bg-transparent h-8 w-full rounded-lg border px-2.5 text-sm"
              value={pasteName}
              onChange={(e) => setPasteName(e.target.value)}
            />
          </label>
          <label className="paste-block__area">
            Or paste CSV text
            <textarea
              value={paste}
              onChange={(e) => setPaste(e.target.value)}
              placeholder={"Device,Channel,CC,Purpose\nSoftStep,1,20,MODEP bypass A"}
              rows={5}
            />
          </label>
          <div className="paste-block__actions">
            <Button type="button" onClick={onPasteImport} disabled={!paste.trim()}>
              Import pasted CSV
            </Button>
            {bundle && (
              <Button type="button" variant="ghost" onClick={clearAll}>
                Clear imports
              </Button>
            )}
          </div>
        </div>
      </section>

      {notice && <p className="report-notice">{notice}</p>}

      {stats && (
        <p className="report-stats mono">
          {stats.tables} table{stats.tables === 1 ? "" : "s"} · {stats.rows} rows ·
          up to {stats.cols} columns · imported{" "}
          {bundle ? new Date(bundle.importedAt).toLocaleString() : ""}
        </p>
      )}

      {bundle && bundle.tables.length > 0 && (
        <div className="report-tables">
          <div className="report-tabs">
            {bundle.tables.map((t, idx) => (
              <button
                key={`${t.name}-${idx}`}
                type="button"
                className={`report-tab ${active === idx ? "is-active" : ""}`}
                onClick={() => setActive(idx)}
              >
                {t.name}
                <span className="mono">{t.rows.length}</span>
              </button>
            ))}
          </div>

          {table && (
            <div className="table-wrap report-table">
              <Table>
                <TableHeader>
                  <TableRow>
                    {table.headers.map((h) => (
                      <TableHead key={h}>{h}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {table.rows.slice(0, 80).map((row, i) => (
                    <TableRow key={i}>
                      {table.headers.map((h) => (
                        <TableCell key={h}>{row[h]}</TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {table.rows.length > 80 && (
                <p className="report-truncate">
                  Showing first 80 of {table.rows.length} rows
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {!bundle && hydrated && (
        <p className="empty-state">
          No sheet data loaded yet. Share the link or import CSV to build the
          report.
        </p>
      )}
    </div>
  );
}
