'use client';
'use no memo';

import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors
} from '@dnd-kit/core';
import { restrictToHorizontalAxis } from '@dnd-kit/modifiers';
import { arrayMove } from '@dnd-kit/sortable';
import {
  ColumnSizingState,
  getCoreRowModel,
  getExpandedRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import cookie from 'js-cookie';
import React, { useContext, useMemo, useRef, useState } from 'react';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { LoaderOverlay, classNames, useScrollSync } from '#/packages/ui';
import { AdBreakdownTableContext } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTableContext';
import { TableBody } from '#/src/components/visualizations/AdBreakdownTable/TableBody';
import { TableHeader } from '#/src/components/visualizations/AdBreakdownTable/TableHeader';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { AdBreakdownTableBar } from './AdBreakdownTableBar';
import { TablePagination } from './pagination/TablePagination';

const EMPTY_DATA: AdBreakdownResult['result'] = [];
const COOKIE_COLUMN_WIDTHS_KEY = 'ad-breakdown-table-column-widths-';

export const Table: React.FC<TableProps> = (props) => {
  const {
    id,
    scrollToRef,
    modelColumns,
    data = EMPTY_DATA,
    pagination,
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
    setModelColumns,
    openData,
    openMedia,
    excludeData,
    includeData,
    setBreakdown,
    expandedState,
    setExpandedState,
    focusedKey,
    setFocusedKey,
    disableUI,
    isWidget,
    metricPreset,
    setMetricPreset,
    type,
    chartType,
    setChartType,
    disabled
  } = props;

  const { adsAccountIds, breakdowns } = useContext(AdBreakdownTableContext);

  const { isLoading: isModelFieldsLoading } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const columnOrder = useMemo(() => columns.map((c) => c.accessorKey as string), [columns]);

  const [columnSizing, setColumnSizing] = useState<ColumnSizingState>(() => {
    const savedSizing = cookie.get(COOKIE_COLUMN_WIDTHS_KEY + id);
    return savedSizing ? JSON.parse(savedSizing) : {};
  });

  const table = useReactTable({
    data,
    columns,
    defaultColumn: {
      minSize: 50,
      size: 150,
      maxSize: Number.MAX_SAFE_INTEGER
    },
    enableColumnResizing: !isWidget,
    columnResizeMode: 'onChange',
    onColumnSizingChange: (updater) => {
      const newSizing = typeof updater === 'function' ? updater(columnSizing) : updater;
      setColumnSizing(newSizing);
      cookie.set(COOKIE_COLUMN_WIDTHS_KEY + id, JSON.stringify(newSizing), { expires: 365 });
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),

    onExpandedChange: setExpandedState,

    pageCount: paginationMeta?.maxPage,
    rowCount: paginationMeta?.count,
    state: {
      expanded: expandedState,
      sorting: sortConfig,
      pagination: {
        pageIndex: pagination?.pageNumber || 0,
        pageSize: pagination?.pageSize || 20
      },
      columnOrder,
      columnSizing
    },
    enableSorting: true,
    isMultiSortEvent: () => true,
    manualSorting: true,
    manualPagination: true,
    onSortingChange: onSortChange,
    onPaginationChange: onPaginationChange
  });

  const headerGroups = table.getHeaderGroups();
  const rowModel = table.getRowModel();

  const firstRef = useRef<HTMLElement>(null);
  const secondRef = useRef<HTMLElement>(null);
  const thirdRef = useRef<HTMLElement>(null);

  const handleScroll = useScrollSync(
    useMemo(() => [firstRef, secondRef, thirdRef], [firstRef, secondRef, thirdRef])
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      const oldIndex = columnOrder.indexOf(active.id as string);
      const newIndex = columnOrder.indexOf(over.id as string);
      const newArray = arrayMove(columnOrder, oldIndex, newIndex);

      const sortedArray = [
        ...modelColumns.filter((item) => newArray.includes(item.propertyName)),
        ...modelColumns.filter((item) => !newArray.includes(item.propertyName))
      ].sort((a, b) => {
        const indexA = newArray.indexOf(a.propertyName);
        const indexB = newArray.indexOf(b.propertyName);
        return (indexA !== -1 ? indexA : Infinity) - (indexB !== -1 ? indexB : Infinity);
      });

      setBreakdown(
        sortedArray
          .map((item) => item.propertyName as Breakdown)
          .filter((it) => breakdowns.includes(it))
      );
      setModelColumns(sortedArray);
    }
  };

  const sensors = useSensors(
    useSensor(MouseSensor, {}),
    useSensor(TouchSensor, {}),
    useSensor(KeyboardSensor, {})
  );

  return (
    <DndContext
      collisionDetection={closestCenter}
      modifiers={[restrictToHorizontalAxis]}
      onDragEnd={handleDragEnd}
      sensors={sensors}
    >
      <div className='inline-block w-full align-middle rounded' ref={scrollToRef}>
        {!disableUI && !disabled && type !== ContentItemType.CATEGORIZATION_REPORT ? (
          <AdBreakdownTableBar
            type={type}
            chartType={chartType}
            setChartType={setChartType}
            ref={thirdRef}
            onScroll={handleScroll}
            width={width}
            columns={modelColumns}
            setColumns={setModelColumns}
            table={table}
            loading={showHeaderPlaceholder}
            setBreakdown={setBreakdown}
            metricPreset={metricPreset}
            setMetricPreset={setMetricPreset}
            disabled={disabled}
          />
        ) : null}
        <div
          className={classNames(
            'relative',
            type === ContentItemType.CATEGORIZATION_REPORT && 'mt-4'
          )}
        >
          <LoaderOverlay isLoading={isLoading && !showPlaceholder} />
          {!disableUI && !disabled ? (
            <div
              className={
                'absolute z-20 right-0 top-0 bottom-0 w-4 sm:w-10 bg-gradient-to-r from-transparent to-white'
              }
              data-testid={'ad-breakdown-table-shadow'}
            />
          ) : null}
          <table className='block relative w-full border-spacing-0'>
            <TableHeader
              ref={firstRef}
              width={width}
              headerGroups={headerGroups}
              columnOrder={columnOrder}
              isLoading={isModelFieldsLoading || (isLoading && !queryResult)}
              showHeaderPlaceholder={showHeaderPlaceholder}
              onScroll={handleScroll}
              className={classNames(
                'block sticky top-0 w-full z-20 overflow-x-auto no-scrollbar pr-4 lg:pr-10',
                disableUI && 'pr-0 lg:pr-0'
              )}
              disableUI={disableUI}
              sortConfig={sortConfig}
            />
            <TableBody
              ref={secondRef}
              className={classNames(
                'block overflow-x-auto scrollbar pr-4 lg:pr-10',
                disableUI && 'pr-0 lg:pr-0'
              )}
              rows={rowModel.rows}
              summary={summary}
              width={width}
              showPlaceholder={showPlaceholder}
              focusedKey={focusedKey}
              setFocusedKey={setFocusedKey}
              openMedia={openMedia}
              openData={openData}
              excludeData={excludeData}
              includeData={includeData}
              onScroll={handleScroll}
              disableUI={disableUI}
            />
          </table>

          {!disableUI && data?.length && paginationMeta ? (
            <TablePagination
              table={table}
              total={typeof paginationMeta === 'number' ? paginationMeta : paginationMeta?.count}
            />
          ) : null}
        </div>
      </div>
    </DndContext>
  );
};
