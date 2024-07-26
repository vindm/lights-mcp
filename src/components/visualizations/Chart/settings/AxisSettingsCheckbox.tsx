import React from 'react';
import { Checkbox, CheckboxProps, Tooltip, TooltipConfigProps, useToolTip } from '#/packages/ui';

export const AxisSettingsCheckbox: React.FC<
  CheckboxProps & {
    tip: React.ReactNode | Partial<TooltipConfigProps>;
    tipProps?: Partial<TooltipConfigProps>;
  }
> = (props) => {
  const { tip, tipProps, ...rest } = props;

  const tooltip = useToolTip(tip, tipProps);

  return (
    <>
      <div data-tooltip-id={tooltip?.id} className={'flex items-center justify-between'}>
        <Checkbox size={'sm'} {...rest} />
        {/*<Button className={'p-0'} size={'xs'} icon={QuestionMarkCircleIcon} />*/}
      </div>
      {tooltip ? (
        <Tooltip
          key={props.isSelected ? 'active' : 'inactive'}
          positionStrategy={'fixed'}
          place='left'
          offset={16}
          {...tooltip}
        >
          {tooltip.content}
        </Tooltip>
      ) : null}
    </>
  );
};
