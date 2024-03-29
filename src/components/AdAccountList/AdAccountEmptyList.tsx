import Image from 'next/image';
import React from 'react';
import newsPng from '#/src/assets/illustartions/news.png';
import { NavButton } from '#/src/components/NavButton';

export const AdAccountEmptyList = (props) => {
  const illustrationWidth = 200;

  const illustration = newsPng;

  return (
    <div
      className={
        'flex flex-col flex-wrap w-full rounded items-center justify-center gap-14 p-2 sm:p-10'
      }
    >
      <div className={'flex basis-1/3 justify-center'}>
        <Image
          src={illustration.src}
          alt={'no-accounts'}
          width={illustrationWidth}
          height={(illustration.height / illustration.width) * illustrationWidth}
        />
      </div>
      <div className={'flex flex-1 flex-col space-y-4 items-center text-left max-w-[380px]'}>
        <h1 className={'text-gray-750 text-lg font-medium text-center'}>
          Get started by adding your first ad account to unlock insights into your ads data.
        </h1>
        {props.withAddBtn ? (
          <NavButton size={'lg'} color={'secondary'} to={'/settings/datasources'} prefetch>
            Begin now
          </NavButton>
        ) : null}
      </div>
    </div>
  );
};
