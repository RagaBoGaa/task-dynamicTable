import { Menu, PanelRight } from 'lucide-react';
import IconButton from '../IconButton';

const ViewControls = () => {
  return (
    <div className='hidden sm:flex items-center gap-2 bg-[#FAFAFA] rounded-md'>
      <IconButton icon={Menu} />
      <IconButton icon={PanelRight} variant='accent' />
    </div>
  );
};

export default ViewControls;
