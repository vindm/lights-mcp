import React, { useState } from 'react';
import classNames from '#/src/utils/classNames';
import Spinner from '#/src/components/Spinner';

const ImageLoader = () => (
  <Spinner className={'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'} />
);
export const Image: React.FC<
  Partial<HTMLImageElement> & {
    Loader?: React.FC<any> | null;
    Fallback?: React.FC<any>;
    onClick?: (e: React.SyntheticEvent) => void;
    onLoad?: (e: React.SyntheticEvent) => void;
    onError?: (e: React.SyntheticEvent) => void;
  }
> = (props) => {
  const { className, onClick, Fallback, Loader = ImageLoader, ...rest } = props;

  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);

  return (
    <div
      className={classNames(
        'relative inline-block flex items-center justify-center overflow-hidden',
        onClick ? 'cursor-pointer' : '',
        className
      )}
      onClick={onClick}
    >
      {failed && Fallback ? (
        <Fallback />
      ) : (
        <>
          {loading && Loader ? <Loader /> : null}
          <img
            alt={'Ad image'}
            {...rest}
            className='max-w-none w-full object-cover'
            onLoad={(e) => {
              setLoading(false);
              props.onLoad?.(e);
            }}
            onError={(e) => {
              setFailed(true);
              props.onError?.(e);
            }}
          />
        </>
      )}
    </div>
  );
};
