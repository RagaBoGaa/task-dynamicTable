import { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import type {
  TableRow as TableRowType,
  TableSchema,
} from '@/types/table.types';
import { useTableSort } from '@/hooks/useTableSort';
import { useTableGrouping } from '@/hooks/useTableGrouping';
import { useTableSelection } from '@/hooks/useTableSelection';
import { useTableColumns } from '@/hooks/useTableColumns';
import { useTableSearch } from '@/hooks/useTableSearch';
import { exportToCSV } from '@/utils/tableUtils';
import TableFiltersAndPagination from './Table/TableFiltersAndPagination';
import ColumnHeader from './Table/ColumnHeader';
import GroupHeader from './Table/GroupHeader';
import TableRow from './Table/TableRow';
import TableToolbar from './Table/TableToolbar';
import FilterDialog from './Table/FilterDialog';
import TableMainWrapper from './Table/TableMainWrapper';
import EmptyState from './Table/EmptyState';
import TableHeader from './Table/TableHeader';
import TableBody from './Table/TableBody';

interface DynamicTableProps {
  data: TableRowType[];
  schema: TableSchema;
}

export const DynamicTable: React.FC<DynamicTableProps> = ({
  data: initialData,
  schema: tableSchema,
}) => {
  const [data] = useState<TableRowType[]>(initialData);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);

  const { visibleColumns, showAllColumns, toggleShowAllColumns } =
    useTableColumns(tableSchema);

  const { searchValue, setSearchValue, filteredData } = useTableSearch(
    data,
    tableSchema
  );

  const { sortColumn, sortDirection, sortedData, handleSort } = useTableSort(
    filteredData,
    tableSchema.all_columns
  );

  const { groupBy, setGroupBy, groupedData, expandedGroups, toggleGroup } =
    useTableGrouping(sortedData, null, []);

  const { toggleRow, isSelected, toggleAll, isAllSelected } =
    useTableSelection();

  const handleExport = () => {
    exportToCSV(data, visibleColumns);
  };

  const totalRecords = data.length;
  const displayedRecords = Object.values(groupedData).flat().length;

  const visibleRowIds = Object.values(groupedData)
    .flat()
    .map((row) => row.id);

  return (
    <div className='w-full'>
      <TableFiltersAndPagination
        groupBy={groupBy}
        setGroupBy={setGroupBy}
        displayedRecords={displayedRecords}
        totalRecords={totalRecords}
        handleExport={handleExport}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onFilterClick={() => setFilterDialogOpen(true)}
      />

      <FilterDialog
        open={filterDialogOpen}
        onOpenChange={setFilterDialogOpen}
        columns={tableSchema.all_columns}
        groupBy={groupBy}
        onGroupByChange={setGroupBy}
      />

      <TableMainWrapper>
        <div className='overflow-x-auto'>
          <div className='inline-block min-w-full align-middle'>
            <div className='overflow-hidden'>
              <TableHeader>
                <div className='pl-3 w-10 md:w-12 flex items-center justify-center py-2 md:py-3 flex-shrink-0'>
                  <Checkbox
                    className='size-4 md:size-5 border-[#E2E2E2]'
                    checked={isAllSelected(visibleRowIds)}
                    onCheckedChange={() => toggleAll(visibleRowIds)}
                  />
                </div>
                {visibleColumns.map((col) => (
                  <ColumnHeader
                    key={col.accessor_key}
                    column={col}
                    isSorted={sortColumn === col.accessor_key}
                    sortDirection={sortDirection}
                    onSort={handleSort}
                  />
                ))}
                <TableToolbar
                  showAllColumns={showAllColumns}
                  onToggleColumns={toggleShowAllColumns}
                />
              </TableHeader>

              <TableBody>
                {displayedRecords === 0 ? (
                  <EmptyState
                    searchValue={searchValue}
                    setSearchValue={setSearchValue}
                  />
                ) : (
                  Object.entries(groupedData).map(([groupName, rows]) => (
                    <div key={groupName}>
                      {groupBy && (
                        <GroupHeader
                          groupName={groupName}
                          count={rows.length}
                          isExpanded={expandedGroups.has(groupName)}
                          onToggle={() => toggleGroup(groupName)}
                        />
                      )}
                      {(!groupBy || expandedGroups.has(groupName)) &&
                        rows.map((row, idx) => (
                          <TableRow
                            key={row.id}
                            row={row}
                            visibleColumns={visibleColumns}
                            isSelected={isSelected(row.id)}
                            onToggleSelection={toggleRow}
                            index={idx}
                          />
                        ))}
                    </div>
                  ))
                )}
              </TableBody>
            </div>
          </div>
        </div>
      </TableMainWrapper>
    </div>
  );
};
