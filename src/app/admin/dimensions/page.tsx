'use client';

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable
} from '@tanstack/react-table';
import React, { useMemo } from 'react';
import { getMeasurementFields } from '#/packages/model-field';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { Spinner } from '#/packages/ui';
import { proAccounts as data } from '#/src/app/admin/dimensions/proAccounts';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import { useAdBreakdownModel } from '#/src/hooks/AdBreakdownModel/useAdBreakdownModel';
import { createBaseColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import { useSimpleAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery/useSimpleAdBreakdownResultQuery';
import { AdBreakdownSpecs, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

type ProAcc = {
  workspace_uuid: string;
  workspace_name: string;
  ads_account_id: number;
  ads_account_name: string;
  ads_account_type: string;
};

export default function AdminDimensions() {
  const proAccounts = useMemo<ProAcc[]>(
    () => data?.filter((acc) => !acc.workspace_name.includes('Superside')) || [],
    []
  );

  const isLoading = false;

  const finalModelData = useMemo<AdBreakdownSpecs>(
    () => ({
      pagination: {
        pageNumber: 0,
        pageSize: 100000
      },
      config: {
        adsAccountIds: proAccounts.map((acc) => acc.ads_account_id).slice(0, 1),
        timeRangeType: TIME_RANGE_TYPE.LAST_30_DAYS,
        period: null,
        sort: [{ propertyName: Breakdown.AD_NAME, direction: 'ASC' }]
      },
      columns: [
        createBaseColumn(Breakdown.AD_NAME),
        createBaseColumn(Breakdown.AD_ACCOUNT_ID)
      ] as AdBreakdownSpecsColumn[]
    }),
    []
  );

  const { data: loadedData } = useSimpleAdBreakdownResultQuery(
    'top-ads-2024-c60bc76f-5363-40a2-b10a-070077e1b480',
    finalModelData,
    ChartType.TABLE,
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      public: true
    }
  );

  console.log({
    loadedData
  });

  return isLoading ? (
    <div className={'flex flex-1 w-full justify-center items-center h-screen'}>
      <Spinner size={'xl'} message={'Loading workspaces...'} />
    </div>
  ) : (
    <div className={'p-2 space-y-2'}>
      <div>Found {proAccounts?.length} pro accounts</div>
      <WorkspacesTable accounts={proAccounts} />
    </div>
  );
}

const columnHelper = createColumnHelper<ProAcc>();

const columns = [
  columnHelper.accessor('workspace_uuid', {
    cell: (info) => info.getValue(),
    footer: (info) => info.column.id
  }),
  columnHelper.accessor('workspace_name', {
    cell: (info) => info.getValue(),
    footer: (info) => info.column.id
  }),
  columnHelper.accessor('ads_account_id', {
    cell: (info) => info.getValue(),
    footer: (info) => info.column.id
  }),
  columnHelper.accessor('ads_account_name', {
    cell: (info) => info.getValue(),
    footer: (info) => info.column.id
  }),
  columnHelper.accessor('ads_account_type', {
    cell: (info) => info.getValue(),
    footer: (info) => info.column.id
  })
];

const WorkspacesTable = (props) => {
  const { accounts } = props;

  const table = useReactTable({
    data: accounts,
    columns,
    getCoreRowModel: getCoreRowModel()
  });

  return (
    <table>
      <thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th key={header.id}>
                {header.isPlaceholder
                  ? null
                  : flexRender(header.column.columnDef.header, header.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id} className={'px-4 py-2'}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};
