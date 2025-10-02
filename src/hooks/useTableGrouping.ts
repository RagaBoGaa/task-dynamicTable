import { useState, useMemo } from 'react';
import type { GroupByField, TableRow, GroupedData } from '@/types/table.types';

export function useTableGrouping(
  data: TableRow[],
  initialGroupBy: GroupByField = null,
  initialExpandedGroups: string[] = []
) {
  const [groupBy, setGroupBy] = useState<GroupByField>(initialGroupBy);
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(
    new Set(initialExpandedGroups)
  );

  const groupedData = useMemo(() => {
    if (!groupBy) return { All: data };

    const groups: GroupedData = {};
    data.forEach((row) => {
      const groupValue = row[groupBy];
      const key = groupValue ? String(groupValue) : 'N/A';
      if (!groups[key]) groups[key] = [];
      groups[key].push(row);
    });

    return groups;
  }, [data, groupBy]);

  const toggleGroup = (groupName: string) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(groupName)) {
      newExpanded.delete(groupName);
    } else {
      newExpanded.add(groupName);
    }
    setExpandedGroups(newExpanded);
  };

  const expandAll = () => {
    setExpandedGroups(new Set(Object.keys(groupedData)));
  };

  const collapseAll = () => {
    setExpandedGroups(new Set());
  };

  return {
    groupBy,
    setGroupBy,
    groupedData,
    expandedGroups,
    toggleGroup,
    expandAll,
    collapseAll,
  };
}
