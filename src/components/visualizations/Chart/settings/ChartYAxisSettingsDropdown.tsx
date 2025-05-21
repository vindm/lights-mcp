import React, { memo, useEffect, useRef, useState } from 'react';
import { AdBreakdownChartSettingsModel } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, AxisAssignmentGroup } from '#/packages/model/types/AdBreakdownModel';
import { Dropdown, DropdownProps, classNames, firstLetterUp } from '#/packages/ui';
import { AxisSettingsSection } from '#/src/components/visualizations/Chart/settings/AxisSettings';
import { ColorScale } from '#/src/components/visualizations/utils';

export const ChartYAxisSettingsDropdown = memo(
  (
    props: {
      type: AxisAssignmentGroup;
      columnColorScale?: ColorScale;
      rowColorScale?: ColorScale;
      settingsModel: AdBreakdownChartSettingsModel;
      setDisableToolTip: (isDisabled: boolean) => void;
      children?: React.ReactNode;
    } & Omit<DropdownProps, 'type' | 'children'>
  ) => {
    const { type, settingsModel, setDisableToolTip, columnColorScale, rowColorScale, ...rest } =
      props;

    const disabledToolTipRef = useRef(false);
    const [disabledToolTipInternal, setDisabledToolTipInternal] = useState(false);

    useEffect(
      () => () => {
        if (disabledToolTipRef.current) {
          setDisabledToolTipInternal(false);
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
        color={'neutral'}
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
          setDisabledToolTipInternal(isOpen);
          rest.onOpenChange?.(isOpen);
        }}
        buttonProps={{ noBorder: true }}
        label={
          <span
            className={classNames(
              'text-[10px] font-medium whitespace-nowrap truncate',
              disabledToolTipInternal ? '' : 'text-gray-500'
            )}
          >
            {typeof rest.children === 'string'
              ? rest.children?.split(' ').map(firstLetterUp).join(' ')
              : rest.children}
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
