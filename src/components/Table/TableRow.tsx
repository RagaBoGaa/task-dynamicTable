import { Checkbox } from '@/components/ui/checkbox';
import TableCell from './TableCell';
import type {
  TableRow as TableRowType,
  ColumnSchema,
} from '@/types/table.types';

interface TableRowProps {
  row: TableRowType;
  visibleColumns: ColumnSchema[];
  isSelected: boolean;
  onToggleSelection: (id: number) => void;
  index?: number;
}

const TableRow: React.FC<TableRowProps> = ({
  row,
  visibleColumns,
  isSelected,
  onToggleSelection,
  index = 0,
}) => {
  const isOdd = index % 2 !== 0;

  return (
    <div
      className={`flex items-center hover:bg-[#fafafa] transition-colors min-w-max ${
        isOdd ? 'bg-[#FAFAFA]' : 'bg-white'
      }`}
    >
      <div className='w-10 md:w-12 flex items-center justify-center py-2 md:py-3 flex-shrink-0 gap-2'>
        <div className='w-1 h-5 md:h-6 bg-[#F2F2F5] flex-shrink-0' />
        <Checkbox
          checked={isSelected}
          onCheckedChange={() => onToggleSelection(row.id)}
          className='size-5 border-[#E2E2E2]'
        />
      </div>
      {visibleColumns.map((column) => {
        const value = row[column.accessor_key];
        return (
          <div
            key={column.accessor_key}
            className='flex-1 px-2 md:px-4 py-2 md:py-3 min-w-0'
          >
            <TableCell column={column} value={value} />
          </div>
        );
      })}
    </div>
  );
};

export default TableRow;
