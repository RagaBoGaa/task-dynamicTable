import { Search, Filter, LucideDelete } from 'lucide-react';
import { useState } from 'react';
import IconButton from '../IconButton';

interface SearchBarProps {
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  groupBy: string | null;
  setGroupBy: (value: string | null) => void;
  onFilterClick?: () => void;
}

const SearchBar = ({
  searchValue: externalSearchValue,
  onSearchChange,
  groupBy,
  setGroupBy,
  onFilterClick,
}: SearchBarProps) => {
  const [internalSearchValue, setInternalSearchValue] = useState('');
  const searchValue = externalSearchValue ?? internalSearchValue;

  const handleSearchChange = (value: string) => {
    if (onSearchChange) {
      onSearchChange(value);
    } else {
      setInternalSearchValue(value);
    }
  };

  return (
    <div className='flex items-center gap-2 border border-[#e9e9e9] rounded-md w-full min-w-0 overflow-hidden justify-between'>
      <div className='flex items-center gap-2'>
        <IconButton
          icon={Search}
          variant='accent'
          className='rotate-90 flex-shrink-0'
        />

        <input
          type='text'
          value={searchValue}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder='Search...'
          className='py-2 pr-2 text-sm outline-none bg-transparent min-w-0'
        />

        {groupBy && (
          <div className='flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 bg-[#f2f2f2] rounded-md text-xs sm:text-sm whitespace-nowrap flex-shrink-0'>
            <div className='w-3 h-3 sm:w-4 sm:h-4 grid grid-cols-2 gap-0.5 flex-shrink-0'>
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className='w-1 h-1 sm:w-1.5 sm:h-1.5 bg-[#00b4d8] rounded-sm'
                />
              ))}
            </div>
            <span className='text-[#8a8a8a] hidden sm:inline'>
              Group by &gt;
            </span>
            <span className='text-[#020336] font-medium capitalize truncate max-w-[80px] sm:max-w-none'>
              {groupBy}
            </span>
            <button
              onClick={() => setGroupBy(null)}
              className='ml-1 hover:bg-gray-200 rounded p-0.5 transition-colors flex-shrink-0'
              aria-label='Remove grouping'
            >
              <LucideDelete className='size-3 sm:size-4 text-[#8a8a8a]' />
            </button>
          </div>
        )}
      </div>

      <IconButton icon={Filter} variant='accent' onClick={onFilterClick} />
    </div>
  );
};

export default SearchBar;
