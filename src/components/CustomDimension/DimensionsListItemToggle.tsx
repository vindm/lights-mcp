import React from 'react';
import { Switch } from '#/packages/ui';
import { useUpdateCustomBreakdownMutation } from '#/src/queries/useCustomDimensionsQuery';

const DimensionsListItemToggle = (props) => {
  const { item } = props;

  const { mutate } = useUpdateCustomBreakdownMutation();

  return (
    <Switch
      tip={{
        content: item.visible ? 'Disable' : 'Enable',
        positionStrategy: 'fixed',
        place: 'left'
      }}
      isSelected={item.visible}
      onChange={(visible) => {
        mutate({ ...item, visible });
      }}
    />
  );
};
