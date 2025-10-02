import type { TableRow, ColumnSchema } from '@/types/table.types';

export function exportToCSV(
  data: TableRow[],
  columns: ColumnSchema[],
  filename = 'export.csv'
) {
  const csv = [
    columns.map((col) => col.header).join(','),
    ...data.map((row) =>
      columns
        .map((col) => {
          const value = row[col.accessor_key];
          if (Array.isArray(value)) {
            return `"${value.join(', ')}"`;
          }
          return value ?? '—';
        })
        .join(',')
    ),
  ].join('\n');

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function getImageUrl(value: string | null, baseUrl?: string): string {
  if (!value || typeof value !== 'string') {
    return 'https://community.softr.io/uploads/db9110/original/2X/7/74e6e7e382d0ff5d7773ca9a87e6f6f8817a68a6.jpeg';
  }

  if (value.startsWith('http')) {
    return value;
  }

  return baseUrl ? `${baseUrl}${value}` : value;
}

export function formatCellValue(
  value: string | string[] | number | null
): string {
  if (value === null || value === undefined) {
    return '—';
  }

  if (Array.isArray(value)) {
    return value.join(', ');
  }

  return String(value);
}
