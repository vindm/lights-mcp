'use client';
import React, { useCallback, useEffect, useState } from 'react';
import classNames from '#/src/utils/classNames';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/20/solid';
import { PhotoIcon } from '@heroicons/react/24/outline';
import FacebookImg from '#/src/assets/platforms/meta.svg';
import { Button, ButtonProps } from '#/src/components/Button';
import { Skeleton } from '#/src/components/Skeleton/Skeleton';
import MenuFilter from '#/src/components/filters/MenuFilter';
import { AdFormat } from './formats/adFormat';
import { AdCreative } from './AdCreative';
import { AdsSelector } from './AdsSelector';
import { Brief } from '#/src/components/AdCreative/Brief/Brief';

interface AdsCreativesProps {
  items: any[];
  countAdId: number;
  adsAccountId: string;
  onAdChange: (ad: any) => void;
  onAssetChange: (ad: any) => void;
}

export default function AdsCreatives(props: AdsCreativesProps) {
  const { adsAccountId, items, countAdId, onAdChange, onAssetChange } = props;

  const [selected, setSelected] = useState(items[0]?.adId);
  const selectedItemIndex = items.findIndex((it) => it.adId === selected) || 0;
  const selectedItem = items[selectedItemIndex];

  const [format, setFormat] = useState<AdFormat>(AdFormat.CREATIVE);

  const next = () => {
    setSelected(items[selectedItemIndex + 1 >= items.length ? 0 : selectedItemIndex + 1]?.adId);
  };
  const prev = () => {
    setSelected(items[selectedItemIndex - 1 < 0 ? items.length - 1 : selectedItemIndex - 1]?.adId);
  };

  useEffect(() => {
    if (selectedItemIndex === -1) {
      setSelected(items[0]?.adId);
    }
  }, [items]);

  useEffect(() => {
    onAdChange(selectedItem);
  }, [selectedItem]);

  return (
    <div className={'flex flex-col'}>
      <div className={'flex flex-col'}>
        <div className={'flex px-6 py-3 border-b border-neutral-2 bg-gray-50 items-center gap-x-3'}>
          {countAdId > 1 ? (
            <Skeleton active={!items.length} width={'192px'}>
              <AdsSelector items={items} selected={selected} setSelected={setSelected} />
            </Skeleton>
          ) : null}

          <Skeleton active={!items.length}>
            <MenuFilter
              value={format}
              options={[
                { imgSrc: FacebookImg.src, label: 'Feed', value: AdFormat.META_FEED },
                {
                  imgSrc: (props) => (
                    <PhotoIcon
                      {...props}
                      className={classNames(props.className, 'text-gray-500')}
                    />
                  ),
                  label: 'Creative',
                  value: AdFormat.CREATIVE
                }
              ]}
              onChange={(format) => {
                setFormat(format as AdFormat);
              }}
            />
          </Skeleton>
        </div>

        <div
          className={
            'flex flex-1 w-full justify-between items-center gap-x-6 bg-gray-100 p-6 rounded-b-lg'
          }
        >
          {countAdId > 1 ? <GalleryNav onClick={prev} direction={'prev'} /> : null}
          <AdCreative
            accountId={adsAccountId}
            adId={selected}
            body={selectedItem?.body}
            title={selectedItem?.title}
            cta={selectedItem?.cta}
            ctaUrl={selectedItem?.landingPage}
            format={format}
            onAssetChange={onAssetChange}
          />
          {countAdId > 1 ? <GalleryNav onClick={next} direction={'next'} /> : null}
        </div>
      </div>
    </div>
  );
}

const GalleryNav: React.FC<
  ButtonProps & {
    direction: 'prev' | 'next';
    Icon?: React.FC<{ className: string }>;
  }
> = ({
  direction = 'next',
  Icon = direction === 'prev' ? ChevronLeftIcon : ChevronRightIcon,
  ...props
}) => (
  <Button
    plain
    color={'neutral'}
    className={
      'flex shrink-0 justify-center items-center rounded-full w-12 h-12 mb-12 border border-gray-300 hover:border-gray-600 text-gray-400 hover:text-gray-600 active:bg-black/5 transition-all'
    }
    {...props}
  >
    <Icon
      className={classNames('w-6 h-6 text-inherit', direction === 'prev' ? 'mr-px' : 'ml-px')}
    />
  </Button>
);
