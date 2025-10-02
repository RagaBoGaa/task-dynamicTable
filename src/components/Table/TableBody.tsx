import React from 'react';

const TableBody = ({ children }: { children: React.ReactNode }) => {
  return <div className='min-w-max'>{children}</div>;
};

export default TableBody;
