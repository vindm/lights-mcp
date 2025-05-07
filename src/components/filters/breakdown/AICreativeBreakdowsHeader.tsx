import { AISparkIcon } from '#/packages/ui/src/icons/AISparkIcon';

export const AICreativeBreakdowsHeader: React.FC = () => {
  return (
    <div className='flex items-center gap-x-2'>
      <span>Creative breakdowns</span>
      <div className='text-gray-500 text-[11px] bg-neutral-200 rounded-full py-0 px-2 flex items-center gap-x-1 justify-center'>
        <AISparkIcon className='w-3 h-3 inline' /> AI
      </div>
    </div>
  );
};
