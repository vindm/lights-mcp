import React, { useEffect, useRef } from 'react';

export const DimensionValueContainer: React.FC<
  React.ComponentProps<'div'> & {
    referenceValue?: string;
  }
> = (props) => {
  const { id, referenceValue, ...rest } = props;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (referenceValue && referenceValue === id) {
      ref.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }, []);

  return (
    <div
      ref={ref}
      className='flex flex-col gap-y-4 bg-gray-50 border rounded p-4 group'
      {...rest}
    />
  );
};
