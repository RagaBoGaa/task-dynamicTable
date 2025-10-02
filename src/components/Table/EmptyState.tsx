const EmptyState = ({
  searchValue,
  setSearchValue,
}: {
  searchValue: string;
  setSearchValue: (value: string) => void;
}) => (
  <div className='flex flex-col items-center justify-center py-12 md:py-16 px-4 text-center bg-white'>
    <div className='w-12 h-12 md:w-16 md:h-16 mb-3 md:mb-4 rounded-full bg-gray-100 flex items-center justify-center'>
      <svg
        className='w-6 h-6 md:w-8 md:h-8 text-gray-400'
        fill='none'
        stroke='currentColor'
        viewBox='0 0 24 24'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth={2}
          d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
        />
      </svg>
    </div>
    <h3 className='text-base md:text-lg font-semibold text-gray-900 mb-1 md:mb-2'>
      No results found
    </h3>
    <p className='text-xs md:text-sm text-gray-500 max-w-md'>
      {searchValue
        ? `No records match "${searchValue}". Try adjusting your search.`
        : 'No records to display.'}
    </p>
    {searchValue && (
      <button
        onClick={() => setSearchValue('')}
        className='mt-3 md:mt-4 px-3 md:px-4 py-1.5 md:py-2 bg-[#03045e] hover:bg-[#020336] text-white rounded-md text-xs md:text-sm font-medium transition-colors'
      >
        Clear search
      </button>
    )}
  </div>
);

export default EmptyState;
