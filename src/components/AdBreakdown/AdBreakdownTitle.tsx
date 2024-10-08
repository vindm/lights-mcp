import React from 'react';
import { ModelField } from '#/packages/model-fields/types/ModelField';
import { Breakdown } from '#/src/types/Breakdown';
import { getAdBreakdownItemsCountLabel } from './getAdBreakdownItemsCountLabel';

export const AdBreakdownTitle: React.FC<{
  data: any;
  breakDownField?: ModelField;
}> = (props) => {
  const { data, breakDownField } = props;

  return (
    <div className={'flex flex-col flex-1 truncate gap-y-0.5'}>
      <span className={'truncate'}>{data?.[breakDownField?.propertyName as Breakdown]}</span>
      <span className={'font-normal text-xs text-gray-500'}>
        {breakDownField?.name}
        {data?.countAdId > 1 ? (
          <span>
            {' | '}
            {getAdBreakdownItemsCountLabel(data)}
          </span>
        ) : null}
      </span>
    </div>
  );
};
