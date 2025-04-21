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
  }, [id, referenceValue]);

  return (
    <div
      ref={ref}
      className='flex flex-col gap-y-4 bg-neutral-50 border border-neutral-50 rounded p-4 group'
      {...rest}
    />
  );
};
