import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { ColumnSchema, GroupByField } from '@/types/table.types';

interface FilterDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  columns: ColumnSchema[];
  groupBy: GroupByField;
  onGroupByChange: (groupBy: GroupByField) => void;
}

export default function FilterDialog({
  open,
  onOpenChange,
  columns,
  groupBy,
  onGroupByChange,
}: FilterDialogProps) {
  const groupableColumns = columns.filter((col) => col.enable_grouping);

  const handleGroupBySelect = (columnKey: string) => {
    if (groupBy === columnKey) {
      onGroupByChange(null);
    } else {
      onGroupByChange(columnKey);
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-md'>
        <DialogHeader>
          <DialogTitle>Group By</DialogTitle>
          <DialogDescription hidden>
            Select a column to group your table data by, or choose no grouping
            to view all records.
          </DialogDescription>
        </DialogHeader>
        <div className='space-y-2 py-4'>
          <Button
            onClick={() => {
              onGroupByChange(null);
              onOpenChange(false);
            }}
            variant={groupBy === null ? 'default' : 'outline'}
            className='w-full justify-start'
          >
            No Grouping
          </Button>
          {groupableColumns.map((column) => (
            <Button
              key={column.accessor_key}
              onClick={() => handleGroupBySelect(column.accessor_key)}
              variant={groupBy === column.accessor_key ? 'default' : 'outline'}
              className='w-full justify-start'
            >
              {column.header}
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
