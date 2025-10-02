import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  pageRangeStart: number;
  pageRangeEnd: number;
  onPageChange?: (page: number) => void;
}

const PaginationControls = ({
  currentPage,
  totalPages,
  pageRangeStart,
  pageRangeEnd,
  onPageChange,
}: PaginationControlsProps) => {
  const handlePrevPage = () => {
    if (currentPage > 1 && onPageChange) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages && onPageChange) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className='flex items-center justify-between gap-1 sm:gap-2 px-1 py-1.5 bg-white border border-[#e9e9e9] rounded-md flex-shrink-0'>
      <button
        onClick={handlePrevPage}
        disabled={currentPage === 1}
        className='hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0'
        aria-label='Previous page'
      >
        <ChevronLeft className='size-5 sm:size-6 text-[#819AA7]' />
      </button>
      <span className='text-xs sm:text-sm text-[#020336] font-medium whitespace-nowrap px-1'>
        {pageRangeStart} - {pageRangeEnd}
      </span>
      <button
        onClick={handleNextPage}
        disabled={currentPage === totalPages}
        className='hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0'
        aria-label='Next page'
      >
        <ChevronRight className='size-5 sm:size-6 text-[#819AA7]' />
      </button>
    </div>
  );
};

export default PaginationControls;
