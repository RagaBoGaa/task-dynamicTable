const TableHeader = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='relative flex items-center bg-[#fafafa] min-w-max'>
      {children}
    </div>
  );
};

export default TableHeader;
