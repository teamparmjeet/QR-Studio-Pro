import Papa from 'papaparse';
import { FILE_LIMITS } from '../../constants/limits';

export interface CSVParseResult {
  headers: string[];
  rows: Record<string, string>[];
  rowCount: number;
}

export function parseCSVText(text: string): { items: { value: string; label?: string }[] } {
  if (!text || !text.trim()) return { items: [] };

  const parsed = Papa.parse<string[]>(text.trim(), {
    skipEmptyLines: true,
  });

  const rawRows = parsed.data || [];
  if (rawRows.length === 0) return { items: [] };

  // Detect and skip header row if it starts with 'url', 'link', 'text', 'value'
  let startIndex = 0;
  const firstCol = String(rawRows[0][0] || '').toLowerCase();
  if (firstCol.includes('url') || firstCol.includes('text') || firstCol.includes('value') || firstCol.includes('qr')) {
    startIndex = 1;
  }

  const items: { value: string; label?: string }[] = [];
  for (let i = startIndex; i < rawRows.length && items.length < FILE_LIMITS.MAX_BATCH_ROWS; i++) {
    const row = rawRows[i];
    if (!row || row.length === 0) continue;
    const value = String(row[0] || '').trim();
    if (!value) continue;
    const label = row[1] ? String(row[1]).trim() : undefined;
    items.push({ value, label });
  }

  return { items };
}

export function parseCSVFile(file: File): Promise<CSVParseResult> {
  return new Promise((resolve, reject) => {
    if (file.size > FILE_LIMITS.MAX_CSV_SIZE_BYTES) {
      reject(new Error(`CSV file exceeds maximum limit of ${FILE_LIMITS.MAX_CSV_SIZE_MB}MB.`));
      return;
    }

    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: 'greedy',
      dynamicTyping: false,
      transformHeader: (header) => header.trim(),
      complete: (results) => {
        if (results.errors && results.errors.length > 0) {
          const criticalErr = results.errors.find(
            (e) => e.type === 'FieldMismatch' || e.type === 'Quotes'
          );
          if (criticalErr && (!results.data || results.data.length === 0)) {
            reject(new Error(`CSV Parse Error (line ${criticalErr.row}): ${criticalErr.message}`));
            return;
          }
        }

        const headers = results.meta.fields || [];
        if (headers.length === 0) {
          reject(new Error('No column headers found in CSV file. Please include a header row.'));
          return;
        }

        const cleanRows = (results.data || []).slice(0, FILE_LIMITS.MAX_BATCH_ROWS);
        resolve({
          headers,
          rows: cleanRows,
          rowCount: cleanRows.length,
        });
      },
      error: (err) => {
        reject(new Error(`Failed to parse CSV: ${err.message}`));
      },
    });
  });
}
