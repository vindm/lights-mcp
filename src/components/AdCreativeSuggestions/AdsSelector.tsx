import { Checkbox, classNames } from '#/packages/ui';
import { Thumbnail } from '#/src/components/Thumbnail';
import React from 'react';

export const AdsSelector = (props) => {
  const { field, ads, selected, setSelected } = props;

  return (
    <div className={'flex flex-col max-h-52 overflow-y-auto border rounded divide-y bg-white'}>
      {ads.map((ad) => (
        <label
          key={ad.adId}
          htmlFor={ad.adId}
          className={'cursor-pointer flex gap-x-2 items-center px-4 py-3 hover:bg-black/10'}
        >
          <div>
            <Thumbnail className={'w-8 h-8'} src={ad.thumbnailUrl} />
          </div>
          <div className={'flex flex-col gap-y-0.5 truncate'}>
            <div className={'flex justify-between items-center w-full'}>
              <h3 className={classNames('text-sm font-medium', ad.title ? '' : 'text-gray-500')}>
                {ad.title || 'No title'}
              </h3>
              <span className={'text-xs text-gray-500'}>
                {field?.name}: {ad[field.propertyName]}
              </span>
            </div>
            {ad.body ? <p className={'truncate text-xs'}>{ad.body}</p> : null}
          </div>
          <div>
            <Checkbox
              id={ad.adId}
              isSelected={selected.includes(ad.adId)}
              onChange={(isSelected) =>
                setSelected((prev) =>
                  isSelected ? [...prev, ad.adId] : prev.filter((adId) => adId !== ad.adId)
                )
              }
            />
          </div>
        </label>
      ))}
    </div>
  );
};
