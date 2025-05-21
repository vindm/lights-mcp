import React from 'react';
import { AdBreakdownSpecsLayoutMode } from '#/packages/model/types/AdBreakdownModel';
import { Button, classNames } from '#/packages/ui';
import { LayoutBottomIcon } from '#/packages/ui/src/icons/LayoutBottomIcon';
import { LayoutMediumIcon } from '#/packages/ui/src/icons/LayoutMediumIcon';
import { LayoutTopIcon } from '#/packages/ui/src/icons/LayoutTopIcon';

export const ReportResizer = (props) => {
  const {
    isResizable,
    isResizing,
    layoutMode,
    handlerRef,
    handleHandlerPointerDown,
    setFullMode,
    setTableMode,
    setChartMode,
    disabled
  } = props;

  if (disabled) {
    return null;
  }

  return (
    <div className={'group flex h-6 relative -bottom-3 items-center justify-center'}>
      {isResizable || layoutMode === AdBreakdownSpecsLayoutMode.CHART ? (
        <div
          className={classNames(
            'bg-transparent w-full absolute top-1/2 left-0 -translate-y-1/2 group-hover:opacity-100 transition-all rounded',
            layoutMode === AdBreakdownSpecsLayoutMode.CHART
              ? 'bg-neutral-100 h-px'
              : 'opacity-0 h-[5px] border-y border-t-white border-b-gray-50',
            isResizable ? 'hover:bg-primary-300 cursor-row-resize' : '',
            isResizing ? 'bg-primary-300 opacity-100' : ''
          )}
          ref={handlerRef}
          onPointerDown={isResizable ? handleHandlerPointerDown : null}
        />
      ) : null}
      {
        <div className={'flex gap-1 p-2 justify-center items-center relative'}>
          <LayoutModeButton
            isActive={layoutMode === AdBreakdownSpecsLayoutMode.FULL}
            icon={LayoutMediumIcon}
            tip={'Chart and table'}
            onClick={() => setFullMode()}
          />
          <LayoutModeButton
            isActive={layoutMode === AdBreakdownSpecsLayoutMode.TABLE}
            icon={LayoutBottomIcon}
            tip={'Table only'}
            onClick={() => setTableMode()}
          />
          <LayoutModeButton
            isActive={layoutMode === AdBreakdownSpecsLayoutMode.CHART}
            icon={LayoutTopIcon}
            tip={'Chart only'}
            onClick={() => setChartMode()}
          />
        </div>
      }
    </div>
  );
};

const LayoutModeButton = (props) => (
  <Button
    weight={'ghost'}
    color={'primary'}
    className={classNames(
      'p-0.5 bg-white text-gray-400 hover:text-primary-500',
      props.isActive ? 'cursor-default text-primary-500' : ''
    )}
    {...props}
  />
);
