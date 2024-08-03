import React from 'react';
import { TableSummary } from '#/src/components/visualizations/AdBreakdownTable/summary/calcSummary';
import { TableCellProps } from '#/src/components/visualizations/AdBreakdownTable/TableCell';
import { FirstTD } from '#/src/components/visualizations/AdBreakdownTable/td/FirstTD';
import { SecondaryTD } from '#/src/components/visualizations/AdBreakdownTable/td/SecondaryTD';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { ColorScale } from '#/src/components/visualizations/utils';
import { ModelField } from '#/src/types/ModelField';

export const TD: React.FC<
  TableCellProps &
    Pick<
      TableProps,
      | 'breakdown'
      | 'showPlaceholder'
      | 'includeThumbnail'
      | 'setAxisFocusedKey'
      | 'selectedRows'
      | 'selectedRowsLimit'
      | 'openMedia'
      | 'openData'
    > & {
      data: any;
      value: any;
      summary?: TableSummary[ModelField['propertyName']];
      width?: number;
      rowColorScale: ColorScale;
      onRowsSelection: (items: string[]) => void;
    }
> = (props) => {
  const {
    data,
    value,
    summary,
    isFirst,
    includeThumbnail,
    selectedRows,
    selectedRowsLimit,
    rowColorScale,
    setAxisFocusedKey,
    onRowsSelection,
    openMedia,
    openData,
    ...rest
  } = props;

  if (isFirst) {
    return (
      <FirstTD
        data={data}
        selectedRows={selectedRows}
        selectedRowsLimit={selectedRowsLimit}
        includeThumbnail={includeThumbnail}
        setAxisFocusedKey={setAxisFocusedKey}
        rowColorScale={rowColorScale}
        onRowsSelection={onRowsSelection}
        openData={openData}
        openMedia={openMedia}
        {...rest}
      />
    );
  }

  const breakdown = props.breakdown;
  const cluster =
    (breakdown && summary?.top.find((item) => item[breakdown] === data[breakdown])?.cluster) ?? -1;

  return <SecondaryTD summary={summary} value={value} cluster={cluster} {...rest} />;
};
