import React, { useEffect, useRef } from 'react';
import { Dropdown, DropdownProps, classNames, firstLetterUp } from '#/packages/ui';
import { AxisSettingsSection } from '#/src/components/visualizations/Chart/settings/AxisSettings';
import {
  ColorScale,
  tickLabelClassName,
  tickLineClassName
} from '#/src/components/visualizations/utils';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';

export const ChartYAxisSettingsDropdown = React.memo(
  (
    props: {
      type: AxisAssignmentGroup;
      columnColorScale?: ColorScale;
      rowColorScale?: ColorScale;
      settingsModel: AdBreakdownChartSettingsModel;
      setDisableToolTip: (isDisabled: boolean) => void;
    } & Omit<DropdownProps, 'type' | 'children'>
  ) => {
    const { type, settingsModel, setDisableToolTip, columnColorScale, rowColorScale, ...rest } =
      props;
    const disabledToolTip = useRef(false);

    useEffect(
      () => () => {
        if (disabledToolTip.current) {
          disabledToolTip.current = false;
          setDisableToolTip(false);
        }
      },
      []
    );

    if (!settingsModel) {
      return props.label;
    }

    return (
      <Dropdown
        size={'xs'}
        type={'menu'}
        color={'secondary'}
        weight={'ghost'}
        width={'250px'}
        placement={type === 1 ? 'left top' : 'right top'}
        tip={
          rest.isStatic
            ? undefined
            : {
                content: 'Axis settings',
                positionStrategy: 'fixed',
                place: type === 0 ? 'right' : 'left'
              }
        }
        {...rest}
        onOpenChange={(isOpen) => {
          setDisableToolTip(isOpen);
          disabledToolTip.current = isOpen;
          rest.onOpenChange?.(isOpen);
        }}
        buttonProps={{ noBorder: true }}
        label={
          <span
            className={classNames(
              'text-[10px] font-medium whitespace-nowrap truncate',
              disabledToolTip.current ? '' : 'text-gray-500'
            )}
          >
            {typeof rest.label === 'string'
              ? rest.label?.split(' ').map(firstLetterUp).join(' ')
              : rest.label}
          </span>
        }
      >
        <AxisSettingsSection
          axis={AxisAssignment.Y}
          settingsModel={settingsModel}
          columnColorScale={columnColorScale}
          rowColorScale={rowColorScale}
          type={type}
          className={'p-4'}
        />
      </Dropdown>
    );
  }
);
