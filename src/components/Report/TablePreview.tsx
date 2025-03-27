import { classNames } from '#/packages/ui';

export const TablePreview = ({
  height,
  collectionPreview
}: {
  height: number;
  collectionPreview?: boolean;
}) => {
  return (
    <div
      className={classNames('w-full h-full py-6 px-6', collectionPreview && 'py-4 px-2')}
      style={{
        height
      }}
    >
      <div className='flex flex-col w-full h-full gap-y-[6px]'>
        <div className='flex w-full gap-[4px]'>
          <div className='flex-1 bg-transparent h-[10px] rounded-sm max-w-[12px]'></div>
          <div className='flex-1 bg-accent-1 h-[10px] rounded-sm'></div>
          <div className='flex-1 bg-accent-2 h-[10px] rounded-sm'></div>
          {!collectionPreview ? (
            <>
              <div className='flex-1 bg-accent-3 h-[10px] rounded-sm'></div>
              <div className='flex-1 bg-accent-4 h-[10px] rounded-sm'></div>
            </>
          ) : null}
        </div>

        <div className='flex w-full gap-[6px]'>
          <div className='flex-1 bg-neutral-300 h-[12px] rounded-sm max-w-[12px]'></div>
          <div className='flex-1 bg-white h-[12px] rounded-sm'></div>
          <div className='flex-1 bg-white h-[12px] rounded-sm'></div>
          {!collectionPreview ? (
            <>
              <div className='flex-1 bg-white h-[12px] rounded-sm'></div>
              <div className='flex-1 bg-white h-[12px] rounded-sm'></div>
            </>
          ) : null}
        </div>

        <div className='flex w-full gap-[6px]'>
          <div className='flex-1 bg-neutral-300 h-[12px] rounded-sm max-w-[12px]'></div>
          <div className='flex-1 bg-white h-[12px] rounded-sm'></div>
          <div className='flex-1 bg-white h-[12px] rounded-sm'></div>
          {!collectionPreview ? (
            <>
              <div className='flex-1 bg-white h-[12px] rounded-sm'></div>
              <div className='flex-1 bg-white h-[12px] rounded-sm'></div>
            </>
          ) : null}
        </div>

        <div className='flex w-full gap-[6px]'>
          <div className='flex-1 bg-neutral-300 h-[12px] rounded-sm max-w-[12px]'></div>
          <div className='flex-1 bg-white h-[12px] rounded-sm'></div>
          <div className='flex-1 bg-white h-[12px] rounded-sm'></div>
          {!collectionPreview ? (
            <>
              <div className='flex-1 bg-white h-[12px] rounded-sm'></div>
              <div className='flex-1 bg-white h-[12px] rounded-sm'></div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
};
