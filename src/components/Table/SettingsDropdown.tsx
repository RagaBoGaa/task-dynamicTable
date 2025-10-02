import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Settings } from 'lucide-react';

interface SettingsDropdownProps {
  handleExport: () => void;
}

const SettingsDropdown = ({ handleExport }: SettingsDropdownProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className='p-1.5 sm:p-2 bg-[#FAFAFA] hover:bg-gray-100 rounded-md transition-colors'>
          <Settings className='w-4 h-4 sm:w-5 sm:h-5 text-[#03045E]' />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        <DropdownMenuItem onClick={handleExport}>Export</DropdownMenuItem>
        <DropdownMenuItem>Import</DropdownMenuItem>
        <DropdownMenuItem>Merge</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default SettingsDropdown;
