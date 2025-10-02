import React from 'react';

const TableMainWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='bg-white rounded-md md:rounded-lg overflow-hidden'>
      {children}
    </div>
  );
};

export default TableMainWrapper;
