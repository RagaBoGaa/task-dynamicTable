import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import type { TableHeaderProps } from '@/types/table.types';
import SearchBar from './SearchBar';
import RecordsCounter from './RecordsCounter';
import PaginationControls from './PaginationControls';
import SettingsDropdown from './SettingsDropdown';
import ViewControls from './ViewControls';

const TableFiltersAndPagination = ({
  groupBy,
  setGroupBy,
  displayedRecords,
  totalRecords,
  handleExport,
  searchValue,
  onSearchChange,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  pageRangeStart = 29,
  pageRangeEnd = 30,
  onAddClick,
  onFilterClick,
}: TableHeaderProps) => {
  return (
    <div className='flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 py-4 bg-white overflow-hidden'>
      <div className='flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full lg:flex-1 min-w-0'>
        <Button
          onClick={onAddClick}
          className='bg-[#03045e] hover:bg-[#020336] text-white h-9 px-4 rounded-md font-medium whitespace-nowrap flex-shrink-0'
        >
          <Plus className='w-4 h-4 mr-2' />
          Add
        </Button>

        <SearchBar
          searchValue={searchValue}
          onSearchChange={onSearchChange}
          groupBy={groupBy}
          setGroupBy={setGroupBy}
          onFilterClick={onFilterClick}
        />
      </div>

      <div className='flex flex-wrap items-center gap-2 sm:gap-4 w-full lg:w-auto justify-between lg:justify-end'>
        <RecordsCounter
          displayedRecords={displayedRecords}
          totalRecords={totalRecords}
        />

        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          pageRangeStart={pageRangeStart}
          pageRangeEnd={pageRangeEnd}
          onPageChange={onPageChange}
        />

        <SettingsDropdown handleExport={handleExport} />

        <ViewControls />
      </div>
    </div>
  );
};

export default TableFiltersAndPagination;
