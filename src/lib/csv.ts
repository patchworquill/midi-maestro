/** Minimal CSV parser — handles quoted fields and newlines inside quotes. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let i = 0;
  let inQuotes = false;

  const pushCell = () => {
    row.push(cell);
    cell = "";
  };
  const pushRow = () => {
    // skip trailing empty line
    if (row.length === 1 && row[0] === "" && rows.length > 0) {
      row = [];
      return;
    }
    rows.push(row);
    row = [];
  };

  while (i < text.length) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i += 2;
          continue;
        }
        inQuotes = false;
        i += 1;
        continue;
      }
      cell += ch;
      i += 1;
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
      i += 1;
      continue;
    }
    if (ch === ",") {
      pushCell();
      i += 1;
      continue;
    }
    if (ch === "\r") {
      i += 1;
      continue;
    }
    if (ch === "\n") {
      pushCell();
      pushRow();
      i += 1;
      continue;
    }
    cell += ch;
    i += 1;
  }

  if (cell.length > 0 || row.length > 0) {
    pushCell();
    pushRow();
  }

  return rows;
}

export interface CsvTable {
  name: string;
  headers: string[];
  rows: Record<string, string>[];
  raw: string[][];
}

export function csvToTable(name: string, text: string): CsvTable {
  const raw = parseCsv(text.trim());
  if (raw.length === 0) {
    return { name, headers: [], rows: [], raw };
  }
  const headers = raw[0].map((h, idx) => h.trim() || `col_${idx + 1}`);
  const rows = raw.slice(1).filter((r) => r.some((c) => c.trim() !== "")).map((r) => {
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => {
      obj[h] = (r[idx] ?? "").trim();
    });
    return obj;
  });
  return { name, headers, rows, raw };
}

const IMPORT_KEY = "midi-mapping-studio.sheet-imports.v1";

export interface ImportedSheetBundle {
  sourceUrl: string;
  importedAt: string;
  tables: CsvTable[];
}

export function loadImportedSheets(): ImportedSheetBundle | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(IMPORT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ImportedSheetBundle;
  } catch {
    return null;
  }
}

export function saveImportedSheets(bundle: ImportedSheetBundle) {
  window.localStorage.setItem(IMPORT_KEY, JSON.stringify(bundle));
}

export function clearImportedSheets() {
  window.localStorage.removeItem(IMPORT_KEY);
}
