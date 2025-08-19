import { motion } from 'framer-motion';
import { Skeleton, Spinner } from '#/packages/ui';
import { UPLIFT_DIMENSION_OPTIONS } from '../constants';

export const UpliftDimensionSectionSkeleton = ({
  dimensionLabel,
  metric
}: {
  dimensionLabel: string;
  metric: string;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className='flex flex-col items-center justify-center text-center border rounded border-secondary-300'
    >
      <div className='flex flex-row gap-4 items-center w-full animate-pulse bg-secondary-100 rounded-lg p-4'>
        <div className='flex items-center justify-center'>
          <Spinner size={'sm'} />
        </div>
        <div className='flex flex-col items-start'>
          <span className='text-gray-600 text-sm font-medium mb-1'>
            Analyzing{' '}
            {UPLIFT_DIMENSION_OPTIONS.find((opt) => opt.value === dimensionLabel)?.label ||
              dimensionLabel}{' '}
            impact on {metric.toUpperCase()}
          </span>
          <span className='text-gray-500 text-xs'>This may take up to 60 seconds...</span>
        </div>
      </div>

      <div className='w-full p-4 flex flex-col gap-2'>
        <Skeleton className='w-1/2 h-8 mb-2' />
        <Skeleton className='w-full h-6' />
        <Skeleton className='w-full h-6' />
        <Skeleton className='w-3/4 h-6' />

        <div className='flex flex-row gap-2 mt-4'>
          <Skeleton className='w-1/5 h-10' />
          <Skeleton className='w-1/3 h-10' />
          <Skeleton className='w-1/4 h-10' />
          <Skeleton className='w-1/5 h-10' />
        </div>
        <div className='flex flex-row gap-2'>
          <Skeleton className='w-1/5 h-10' />
          <Skeleton className='w-1/3 h-10' />
          <Skeleton className='w-1/4 h-10' />
          <Skeleton className='w-1/5 h-10' />
        </div>
        <div className='flex flex-row gap-2'>
          <Skeleton className='w-1/5 h-10' />
          <Skeleton className='w-1/3 h-10' />
          <Skeleton className='w-1/4 h-10' />
          <Skeleton className='w-1/5 h-10' />
        </div>
        <div className='flex flex-row gap-2'>
          <Skeleton className='w-1/5 h-10' />
          <Skeleton className='w-1/3 h-10' />
          <Skeleton className='w-1/4 h-10' />
          <Skeleton className='w-1/5 h-10' />
        </div>
        <div className='flex flex-row gap-2'>
          <Skeleton className='w-1/5 h-10' />
          <Skeleton className='w-1/3 h-10' />
          <Skeleton className='w-1/4 h-10' />
          <Skeleton className='w-1/5 h-10' />
        </div>

        <Skeleton className='w-1/6 h-8 mt-3' />
      </div>
    </motion.div>
  );
};
