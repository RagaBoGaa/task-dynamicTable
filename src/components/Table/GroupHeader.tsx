import { ChevronDown, ChevronUp } from 'lucide-react';

interface GroupHeaderProps {
  groupName: string;
  count: number;
  isExpanded: boolean;
  onToggle: () => void;
}

const GroupHeader: React.FC<GroupHeaderProps> = ({
  groupName,
  count,
  isExpanded,
  onToggle,
}) => {
  return (
    <div
      className='flex items-center gap-2 px-3 md:px-4 py-2 md:py-2.5 cursor-pointer hover:bg-gray-50 transition-colors min-w-max'
      onClick={onToggle}
    >
      {isExpanded ? (
        <ChevronDown className='size-5 text-[#333333] flex-shrink-0' />
      ) : (
        <ChevronUp className='size-5 text-[#333333] flex-shrink-0' />
      )}
      <span className='text-xs md:text-sm font-semibold text-[#333333] truncate'>
        {groupName} ({count})
      </span>
    </div>
  );
};

export default GroupHeader;
