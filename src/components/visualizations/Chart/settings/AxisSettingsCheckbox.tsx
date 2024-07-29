import { InformationCircleIcon, QuestionMarkCircleIcon } from '@heroicons/react/24/outline';
import React from 'react';
import {
  Button,
  Checkbox,
  CheckboxProps,
  Tooltip,
  TooltipConfigProps,
  useToolTip
} from '#/packages/ui';

export const AxisSettingsCheckbox: React.FC<
  CheckboxProps & {
    tip: React.ReactNode | Partial<TooltipConfigProps>;
    tipProps?: Partial<TooltipConfigProps>;
  }
> = (props) => {
  const { tip, tipProps, ...rest } = props;

  const tooltip = useToolTip(tip, tipProps);

  return (
    <div className={'flex items-center justify-between'}>
      <Checkbox size={'sm'} {...rest} />
      {tooltip ? (
        <>
          <InformationCircleIcon
            data-tooltip-id={tooltip?.id}
            className={'w-4 h-4 ml-6 mr-1.5 text-gray-400 hover:text-gray-900'}
          />
          <Tooltip
            id={tooltip?.id}
            key={props.isSelected ? 'active' : 'inactive'}
            place='bottom-end'
            positionStrategy={'fixed'}
          >
            {tooltip.content}
          </Tooltip>
        </>
      ) : null}
    </div>
  );
};
