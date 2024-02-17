import React from 'react';

export const DimensionValueContainer: React.FC<React.ComponentProps<'div'>> = (props) => (
  <div className='flex flex-col gap-y-4 bg-gray-50 border rounded p-4 group' {...props} />
);
