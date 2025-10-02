import type { ColumnSchema } from '@/types/table.types';
import { getImageUrl } from '@/utils/tableUtils';

interface TableCellProps {
  column: ColumnSchema;
  value: string | string[] | number | null;
}

const TableCell: React.FC<TableCellProps> = ({ column, value }) => {
  if (column.type === 'image') {
    if (!value || typeof value !== 'string') {
      return (
        <div className='w-6 h-6 md:w-8 md:h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0'>
          <span className='text-xs text-gray-400'>N/A</span>
        </div>
      );
    }

    const imageUrl = getImageUrl(value, column.url);

    return (
      <img
        src={imageUrl}
        alt='Profile'
        className='w-6 h-6 md:w-8 md:h-8 rounded-full object-cover flex-shrink-0'
        onError={(e) => {
          (e.target as HTMLImageElement).src = getImageUrl(null);
        }}
      />
    );
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return <span className='text-xs md:text-sm text-[#606060]'>—</span>;
    }
    return (
      <div className='flex gap-1 flex-wrap'>
        {value.map((tag, idx) => (
          <span
            key={idx}
            className='px-1.5 md:px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full whitespace-nowrap'
          >
            {tag}
          </span>
        ))}
      </div>
    );
  }

  return (
    <span className='text-xs md:text-sm text-[#606060] truncate'>
      {value ?? 'N/A'}
    </span>
  );
};

export default TableCell;
