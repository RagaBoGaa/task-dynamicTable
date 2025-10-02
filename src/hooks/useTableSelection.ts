import { useState, useCallback } from 'react';

export function useTableSelection(initialSelected: number[] = []) {
  const [selectedRows, setSelectedRows] = useState<Set<number>>(
    new Set(initialSelected)
  );

  const toggleRow = useCallback((id: number) => {
    setSelectedRows((prev) => {
      const newSelected = new Set(prev);
      if (newSelected.has(id)) {
        newSelected.delete(id);
      } else {
        newSelected.add(id);
      }
      return newSelected;
    });
  }, []);

  const selectAll = useCallback((ids: number[]) => {
    setSelectedRows(new Set(ids));
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedRows(new Set());
  }, []);

  const toggleAll = useCallback((ids: number[]) => {
    setSelectedRows((prev) => {
      if (prev.size === ids.length) {
        return new Set();
      }
      return new Set(ids);
    });
  }, []);

  return {
    selectedRows,
    toggleRow,
    selectAll,
    clearSelection,
    toggleAll,
    isSelected: (id: number) => selectedRows.has(id),
    isAllSelected: (ids: number[]) =>
      ids.length > 0 && selectedRows.size === ids.length,
  };
}
