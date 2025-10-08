import waves2Svg from '#/packages/ui/src/illustrations/waves2.svg';

export const ImageLoaderPlaceholder = () => {
  return (
    <div className='absolute z-[9999999] w-full h-full bg-secondary-100'>
      <div
        className={`absolute inset-0 max-sm:hidden bg-secondary-300 animate-pulse`}
        style={{
          WebkitMaskImage: `url(${waves2Svg.src})`,
          maskImage: `url(${waves2Svg.src})`,
          WebkitMaskSize: 'cover',
          maskSize: 'cover',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
          WebkitMaskRepeat: 'repeat-y',
          maskRepeat: 'repeat-y'
        }}
      />
    </div>
  );
};
