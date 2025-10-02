import { ChevronDown, ChevronUp } from 'lucide-react';
import type { ColumnSchema, SortDirection } from '@/types/table.types';

interface ColumnHeaderProps {
  column: ColumnSchema;
  isSorted: boolean;
  sortDirection: SortDirection;
  onSort: (columnKey: string) => void;
}

const ColumnHeader: React.FC<ColumnHeaderProps> = ({
  column,
  isSorted,
  sortDirection,
  onSort,
}) => {
  return (
    <div
      className='flex-1 px-3 md:px-4 py-2 md:py-3 flex items-center gap-2 cursor-pointer hover:bg-gray-50 transition-colors min-w-0'
      onClick={() => onSort(column.accessor_key)}
    >
      <span
        title={column.header}
        className='text-xs md:text-sm font-semibold text-[#00011F] whitespace-nowrap truncate'
      >
        {column.header}
      </span>
      {column.enable_sorting && (
        <div className='flex flex-col flex-shrink-0'>
          <ChevronUp
            className={`w-3 h-3 md:w-4 md:h-4 -mb-1.5 ${
              isSorted && sortDirection === 'asc'
                ? 'text-[#00b4d8]'
                : 'text-[#e9e9e9]'
            }`}
          />
          <ChevronDown
            className={`w-3 h-3 md:w-4 md:h-4 ${
              isSorted && sortDirection === 'desc'
                ? 'text-[#00b4d8]'
                : 'text-[#e9e9e9]'
            }`}
          />
        </div>
      )}
    </div>
  );
};

export default ColumnHeader;
