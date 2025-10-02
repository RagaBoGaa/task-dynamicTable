import { useState, useMemo } from 'react';
import type { TableSchema } from '@/types/table.types';

export function useTableColumns(schema: TableSchema) {
  const [showAllColumns, setShowAllColumns] = useState(false);
  const [customVisibleColumns, setCustomVisibleColumns] = useState<string[]>(
    []
  );

  const visibleColumns = useMemo(() => {
    if (customVisibleColumns.length > 0) {
      return schema.all_columns.filter((col) =>
        customVisibleColumns.includes(col.accessor_key)
      );
    }

    if (showAllColumns) {
      return schema.all_columns;
    }

    const visibleKeys = schema.default_visibility.map((v) => v.key);
    return schema.all_columns.filter((col) =>
      visibleKeys.includes(col.accessor_key)
    );
  }, [schema, showAllColumns, customVisibleColumns]);

  const toggleShowAllColumns = () => {
    setShowAllColumns((prev) => !prev);
    setCustomVisibleColumns([]);
  };

  const setVisibleColumns = (columnKeys: string[]) => {
    setCustomVisibleColumns(columnKeys);
    setShowAllColumns(false);
  };

  const toggleColumn = (columnKey: string) => {
    setCustomVisibleColumns((prev) => {
      const current =
        prev.length > 0 ? prev : visibleColumns.map((c) => c.accessor_key);
      if (current.includes(columnKey)) {
        return current.filter((key) => key !== columnKey);
      }
      return [...current, columnKey];
    });
  };

  return {
    visibleColumns,
    showAllColumns,
    toggleShowAllColumns,
    setVisibleColumns,
    toggleColumn,
  };
}
