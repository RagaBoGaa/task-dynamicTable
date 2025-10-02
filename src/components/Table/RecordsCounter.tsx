import { ChevronDown } from 'lucide-react';

interface RecordsCounterProps {
  displayedRecords: number;
  totalRecords: number;
}

const RecordsCounter = ({
  displayedRecords,
  totalRecords,
}: RecordsCounterProps) => {
  return (
    <div className='flex items-center justify-between gap-1 sm:gap-2 px-2 py-1.5 bg-white border border-[#e9e9e9] rounded-md flex-shrink-0'>
      <div className='flex items-center gap-1'>
        <span className='text-xs sm:text-sm font-semibold whitespace-nowrap'>
          {displayedRecords}
        </span>
        <span className='text-xs sm:text-sm text-[#8a8a8a] whitespace-nowrap'>
          / {totalRecords.toLocaleString()}
        </span>
      </div>
      <button className='p-1 hover:bg-gray-100 rounded transition-colors flex-shrink-0'>
        <ChevronDown className='size-3 sm:size-4 text-[#00B4D8]' />
      </button>
    </div>
  );
};

export default RecordsCounter;
