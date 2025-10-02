import { useState, useMemo } from 'react';
import type { TableRow, TableSchema } from '@/types/table.types';

export function useTableSearch(data: TableRow[], schema: TableSchema) {
  const [searchValue, setSearchValue] = useState('');

  const filteredData = useMemo(() => {
    if (!searchValue.trim()) return data;

    const searchLower = searchValue.toLowerCase();
    const searchableKeys = schema.searchable_fields.map((field) => field.key);

    return data.filter((row) => {
      return searchableKeys.some((key) => {
        const value = row[key];
        if (value == null) return false;
        return String(value).toLowerCase().includes(searchLower);
      });
    });
  }, [data, searchValue, schema.searchable_fields]);

  return {
    searchValue,
    setSearchValue,
    filteredData,
  };
}
