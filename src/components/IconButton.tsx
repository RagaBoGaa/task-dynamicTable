import type { LucideIcon } from 'lucide-react';

const IconButton = ({
  icon: Icon,
  onClick,
  className = '',
  variant = 'default',
}: {
  icon: LucideIcon;
  onClick?: () => void;
  className?: string;
  variant?: 'default' | 'accent' | 'primary';
}) => {
  const colorMap = {
    default: 'text-[#8a8a8a]',
    accent: 'text-[#00b4d8]',
    primary: 'text-[#03045E]',
  };

  return (
    <button
      onClick={onClick}
      className={`p-2 hover:bg-gray-100 rounded-md transition-colors ${className}`}
    >
      <Icon className={`w-5 h-5 ${colorMap[variant]}`} />
    </button>
  );
};

export default IconButton;
