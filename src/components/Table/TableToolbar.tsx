import { SlidersHorizontal } from 'lucide-react';

interface TableToolbarProps {
  showAllColumns: boolean;
  onToggleColumns: () => void;
}

const TableToolbar: React.FC<TableToolbarProps> = ({
  showAllColumns,
  onToggleColumns,
}) => {
  return (
    <div className='absolute right-0 top-2/4 -translate-y-2/4 w-10 md:w-12 flex items-center justify-center py-2 md:py-3 flex-shrink-0'>
      <button
        onClick={onToggleColumns}
        className='p-2 bg-white hover:bg-gray-100 rounded transition-colors cursor-pointer'
        title={showAllColumns ? 'Show default columns' : 'Show all columns'}
      >
        <SlidersHorizontal className='text-[#00b4d8] size-5 transition-colors' />
      </button>
    </div>
  );
};

export default TableToolbar;
