import {
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import React, { useMemo, useRef } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { LoaderOverlay, useScrollSync } from '#/packages/ui';
import { TableBody } from '#/src/components/visualizations/AdBreakdownTable/TableBody';
import { TableHeader } from '#/src/components/visualizations/AdBreakdownTable/TableHeader';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { useVisualizationColorScales } from '#/src/components/visualizations/useVisualizationColorScales';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { Breakdown } from '#/src/types/Breakdown';
import { AdBreakdownTableBar } from './AdBreakdownTableBar';
import { TablePagination } from './pagination/TablePagination';
import { useTableRowsSelection } from './useTableRowsSelection';

const EMPTY_DATA: AdBreakdownResult['result'] = [];

export const Table: React.FC<TableProps> = React.memo((props) => {
  const {
    id,
    adsAccountIds,
    scrollToRef,
    modelColumns,
    data = EMPTY_DATA,
    pagination,
    breakdown,
    selectedRows,
    selectedRowsLimit,
    selectedColumnsLimit,
    selectedVisualization,
    columns,
    sortConfig,
    onSortChange,
    paginationMeta,
    onPaginationChange,
    summary,
    width,
    isLoading,
    queryResult,
    showPlaceholder,
    showHeaderPlaceholder,
    measurementOptions,
    setModelColumns,
    setSelectedRows,
    includeThumbnail,
    openData,
    openMedia,
    getAxisFocusedKey,
    setAxisFocusedKey,
    selectedColumns,
    setSelectedColumns
  } = props;

  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const table = useReactTable({
    data,
    columns,
    defaultColumn: {
      minSize: 50,
      size: 150,
      maxSize: Number.MAX_SAFE_INTEGER
    },
    columnResizeMode: 'onChange',
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    pageCount: paginationMeta?.maxPage,
    rowCount: paginationMeta?.count,
    state: {
      sorting: sortConfig,
      pagination: {
        pageIndex: pagination?.pageNumber || 0,
        pageSize: pagination?.pageSize || 20
      }
    },
    manualSorting: true,
    manualPagination: true,
    onSortingChange: onSortChange,
    onPaginationChange: onPaginationChange
  });

  const headerGroups = table.getHeaderGroups();
  const rowModel = table.getRowModel();

  const { handleRowsSelection, handleAllRowsSelection } = useTableRowsSelection({
    breakdown: breakdown as Breakdown,
    setSelectedRows,
    table
  });

  const { rowColorScale, columnColorScale } = useVisualizationColorScales({
    rows: selectedRows,
    columns: selectedColumns,
    showPlaceholder,
    selectedVisualization,
    modelFieldsMap
  });

  const firstRef = useRef(null);
  const secondRef = useRef(null);
  const thirdRef = useRef(null);

  const handleScroll = useScrollSync(
    useMemo(() => [firstRef, secondRef, thirdRef], [firstRef, secondRef, thirdRef])
  );

  return (
    <div className='inline-block w-full align-middle rounded' ref={scrollToRef}>
      {measurementOptions && (
        <AdBreakdownTableBar
          ref={thirdRef}
          onScroll={handleScroll}
          width={width}
          columns={modelColumns}
          setColumns={setModelColumns}
          table={table}
          measurementOptions={measurementOptions}
          loading={showHeaderPlaceholder}
        />
      )}
      <div className='relative'>
        <LoaderOverlay isLoading={isLoading && !showPlaceholder} />
        <div
          className={
            'absolute z-20 right-0 top-0 bottom-0 w-4 sm:w-10 bg-gradient-to-r from-transparent to-white'
          }
        />
        <table className='block relative w-full border-spacing-0'>
          <TableHeader
            id={id}
            ref={firstRef}
            width={width}
            dataLength={data?.length || 0}
            headerGroups={headerGroups}
            isLoading={isLoading && (!queryResult || !selectedRows?.length)}
            showHeaderPlaceholder={showHeaderPlaceholder}
            onScroll={handleScroll}
            selectedColumnsLimit={selectedColumnsLimit}
            selectedRowsCount={selectedRows?.length || 0}
            selectedColumns={selectedColumns}
            setSelectedColumns={setSelectedColumns}
            columnColorScale={columnColorScale}
            onAllRowsSelection={handleAllRowsSelection}
            className={'block sticky top-0 w-full z-20 overflow-x-auto no-scrollbar pr-4 lg:pr-10'}
          />
          <TableBody
            id={id}
            ref={secondRef}
            className={'block overflow-x-auto scrollbar pr-4 lg:pr-10'}
            rows={rowModel.rows}
            summary={summary}
            width={width}
            breakdown={breakdown}
            showPlaceholder={showPlaceholder}
            getAxisFocusedKey={getAxisFocusedKey}
            setAxisFocusedKey={setAxisFocusedKey}
            includeThumbnail={includeThumbnail}
            selectedRows={selectedRows}
            selectedRowsLimit={selectedRowsLimit}
            rowColorScale={rowColorScale}
            openMedia={openMedia}
            openData={openData}
            onRowsSelection={handleRowsSelection}
            onScroll={handleScroll}
          />
        </table>

        {data?.length && paginationMeta ? (
          <TablePagination table={table} total={paginationMeta.count} />
        ) : null}
      </div>
    </div>
  );
});
