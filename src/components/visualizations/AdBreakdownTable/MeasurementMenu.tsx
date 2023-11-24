import React from 'react';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import { MeasurementOption } from '#/src/api/datamodel';
import { Dropdown, DropdownMenu } from '#/src/components/Dropdown';
import { PlusIcon } from '@heroicons/react/20/solid';

export const MeasurementMenu: React.FC<{
  model: AdBreakdownModel;
  options: MeasurementOption[];
}> = (props) => {
  const { model } = props;
  return (
    <Dropdown
      color={'tertiary'}
      size={'xs'}
      label={
        <>
          Add metric
          <PlusIcon className='h-4 w-4 text-gray-500' />
        </>
      }
    >
      <DropdownMenu
        selectionMode={'multiple'}
        selectedKeys={model.modelData.vizMeasurements.TABLE}
        onSelectionChange={(v) => {
          // @ts-ignore
          props.model.setVizMeasurements('TABLE', Array.of(...v));
        }}
        items={props.options.map((option) => ({
          id: option.value,
          label: option.label
        }))}
      />
    </Dropdown>
  );
};
