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
  getCoreRowModel,
  getExpandedRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import React, { useContext, useMemo, useRef } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { LoaderOverlay, useScrollSync } from '#/packages/ui';
import { AdBreakdownTableContext } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTableContext';
import { TableBody } from '#/src/components/visualizations/AdBreakdownTable/TableBody';
import { TableHeader } from '#/src/components/visualizations/AdBreakdownTable/TableHeader';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { useVisualizationColorScales } from '#/src/components/visualizations/useVisualizationColorScales';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { AdBreakdownTableBar } from './AdBreakdownTableBar';
import { TablePagination } from './pagination/TablePagination';

const EMPTY_DATA: AdBreakdownResult['result'] = [];

export const Table: React.FC<TableProps> = React.memo((props) => {
  const {
    scrollToRef,
    modelColumns,
    data = EMPTY_DATA,
    pagination,
    breakdown,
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
    setModelColumns,
    includeThumbnail,
    openData,
    openMedia,
    excludeData,
    getAxisFocusedKey,
    setAxisFocusedKey,
    selectedColumns,
    setSelectedColumns
  } = props;

  const { adsAccountIds } = useContext(AdBreakdownTableContext);

  const { modelFieldsMap, isLoading: isModelFieldsLoading } =
    useModelFieldsByAdsAccountIds(adsAccountIds);

  const columnOrder = useMemo(() => columns.map((c) => c.accessorKey as string), [columns]);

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
    getExpandedRowModel: getExpandedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),

    // getSubRows: (row) => row.subRows,
    // getRowCanExpand: (row) => true, // Add your logic to determine if a row can be expanded. True means all rows include expanded data

    pageCount: paginationMeta?.maxPage,
    rowCount: paginationMeta?.count,
    state: {
      sorting: sortConfig,
      pagination: {
        pageIndex: pagination?.pageNumber || 0,
        pageSize: pagination?.pageSize || 20
      },
      columnOrder
    },
    enableSorting: true,
    manualSorting: true,
    manualPagination: true,
    onSortingChange: onSortChange,
    onPaginationChange: onPaginationChange
  });

  const headerGroups = table.getHeaderGroups();
  const rowModel = table.getRowModel();

  const { columnColorScale } = useVisualizationColorScales({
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
        <AdBreakdownTableBar
          ref={thirdRef}
          onScroll={handleScroll}
          width={width}
          columns={modelColumns}
          setColumns={setModelColumns}
          table={table}
          loading={showHeaderPlaceholder}
        />
        <div className='relative'>
          <LoaderOverlay isLoading={isLoading && !showPlaceholder} />
          <div
            className={
              'absolute z-20 right-0 top-0 bottom-0 w-4 sm:w-10 bg-gradient-to-r from-transparent to-white'
            }
            data-testid={'ad-breakdown-table-shadow'}
          />
          <table className='block relative w-full border-spacing-0'>
            <TableHeader
              ref={firstRef}
              width={width}
              headerGroups={headerGroups}
              columnOrder={columnOrder}
              isLoading={isModelFieldsLoading || (isLoading && !queryResult)}
              showHeaderPlaceholder={showHeaderPlaceholder}
              onScroll={handleScroll}
              selectedColumnsLimit={selectedColumnsLimit}
              selectedColumns={selectedColumns}
              setSelectedColumns={setSelectedColumns}
              columnColorScale={columnColorScale}
              className={
                'block sticky top-0 w-full z-20 overflow-x-auto no-scrollbar pr-4 lg:pr-10'
              }
            />
            <TableBody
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
              openMedia={openMedia}
              openData={openData}
              excludeData={excludeData}
              onScroll={handleScroll}
            />
          </table>

          {data?.length && paginationMeta ? (
            <TablePagination table={table} total={paginationMeta.count} />
          ) : null}
        </div>
      </div>
    </DndContext>
  );
});
