import { QueueListIcon } from '@heroicons/react/20/solid';
import Image from 'next/image';
import React from 'react';
import newsPng from '#/src/assets/illustartions/news.png';
import widgetPng from '#/src/assets/illustartions/widget.png';
import { NavButton } from '#/src/components/NavButton';

export const AdAccountEmptyList = (props) => {
  const illustrationWidth = 300;

  const illustration = newsPng;

  return (
    <div className={'flex flex-wrap w-full rounded items-center gap-14 bg-primary-1 p-12'}>
      <div className={'flex basis-1/3 justify-center'}>
        <Image
          src={illustration.src}
          alt={'no-accounts'}
          width={illustrationWidth}
          height={(illustration.height / illustration.width) * illustrationWidth}
        />
      </div>
      <div className={'flex flex-1 flex-col space-y-4 items-start text-left max-w-[380px]'}>
        <h1 className={'text-gray-750 text-lg font-semibold'}>
          {'   '}Get started by adding your first ad account to unlock insights into your ads data.
        </h1>
        {props.withAddBtn ? (
          <NavButton size={'lg'} color={'secondary'} to={'/settings/datasources'} prefetch>
            Begin now
          </NavButton>
        ) : null}
      </div>
      {/*<div className={'flex flex-1  space-y-4'} />*/}
    </div>
  );
};
