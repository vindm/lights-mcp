import {createColumnHelper, flexRender, getCoreRowModel, getSortedRowModel, useReactTable} from "@tanstack/react-table";
import {objectHash} from "../../utils/objectHash.tsx";
import {getMeasurementOptions, useGetQueryResult} from "../../api/datamodel.tsx";
import {useMemo} from "react";
import {NumericFormat} from "react-number-format";
import {classNames} from "../../utils/classNames.tsx";
import {
    AdjustmentsHorizontalIcon,
    ArrowSmallDownIcon,
    ArrowSmallUpIcon,
} from "@heroicons/react/20/solid";
import {AdBreakdownModel, ChartType} from "../../types/AdBreakdownModel.tsx";
import Button from "../Button.tsx";
import MenuButton from "../MenuButton.tsx";
import {PencilIcon, PlusIcon} from "@heroicons/react/24/outline";
import {MultiSelectMenuButton} from "../MultiSelectMenuButton.tsx";

const columnHelper = createColumnHelper<any>()

interface AdBreakdownTableProps {
    model: AdBreakdownModel,
    modelFields?: any[],
    workspaceId: string,
    openData: (item: any) => void;
}

export function AdBreakdownTable(props: AdBreakdownTableProps) {
    const model = props.model;
    const modelData = model.modelData
    const {data: queryResult, isLoading} = useGetQueryResult(model, ChartType.TABLE)
    const measurementOptions = getMeasurementOptions(props.modelFields)

    const queryResultMemo = useMemo(() => queryResult?.result || [], [queryResult])


    const dataFields = model.compileForViz(ChartType.TABLE).fields
        .filter(it => !["FILTER", "SORT"].includes(it.type))
        .map(it => it.name)
        .filter(it => it != "countAdId" && it != "thumbnailUrl")
        .map(k => (props.modelFields || []).find(it => (k == it.propertyName)))
        .filter(Boolean)
    const columns = dataFields.map(it => {
        return columnHelper.accessor(it.propertyName, {
            header: () => {
                if (it.propertyName == "thumbnailUrl") {
                    return ""
                }
                return it.name
            },
            cell: info => {
                if (it.renderFormat == "IMAGE") {
                    return <img src={info.getValue()} className="w-12 h-12 inline-block max-w-none rounded-md"/>
                }
                if (it.renderFormat == "USD") {
                    return <span>$<NumericFormat displayType="text" value={Math.round(info.getValue())}
                                                 thousandsGroupStyle="thousand" thousandSeparator=","/></span>
                }
                if (it.renderFormat == "NUMBER") {
                    return <NumericFormat displayType="text" value={Math.round(info.getValue())}
                                          thousandsGroupStyle="thousand"
                                          thousandSeparator=","/>
                }
                return info.getValue() || "- None -"
            },
        })
    })
    const sort1 = Array.isArray(modelData.sort) ? modelData.sort : [modelData.sort]
    const sortMemo = useMemo(() => sort1.map(it => ({id: it.field, desc: it.direction == "DESC"})), [objectHash(sort1)])
    const table = useReactTable({
        data: queryResultMemo,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        state: {
            sorting: sortMemo
        },
        onSortingChange: sort => {
            if (typeof (sort) == "function") {
                const newSort = sort(sortMemo)
                model.setSorting(newSort.map(it => ({field: it.id, direction: it.desc ? "DESC" : "ASC"})))
            } else {
                model.setSorting(sort.map(it => ({field: it.id, direction: it.desc ? "DESC" : "ASC"})))
            }
        }
    })




    return (
        <div className="-mx-4 -my-2 overflow-x-auto overflow-y-hidden sm:-mx-6 lg:-mx-8">
            <div className="inline-block w-full py-2 align-middle sm:px-6 lg:px-8">
                <div className="bg-gray-50 flex justify-end p-2 gap-1">
                        {measurementOptions &&
                            <MultiSelectMenuButton options={measurementOptions}
                                                   value={modelData.vizMeasurements.TABLE}
                                                   label={<> <PencilIcon className="h-3 w-3"/> Change metrics</>}
                                                   buttonProps={{flex: true}}
                                                   onChange={(v)=>model.setVizMeasurements("TABLE", Array.of(...v))}
                            />
                        }
                </div>
                <div className="w-full overflow-x-auto overflow-y-hidden">
                <table className="min-w-full divide-y divide-gray-300 bg-gray-50">
                    <thead>
                    {table.getHeaderGroups().map(headerGroup => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map(header => (
                                <th key={header.id}
                                    className="py-2 px-2 text-left text-sm font-semibold text-gray-900">
                                    {header.isPlaceholder
                                        ? null
                                        : <div
                                            className={classNames(
                                                header.column.getCanSort() && 'cursor-pointer select-none',
                                                'flex items-center'
                                            )}
                                            onClick={header.column.getToggleSortingHandler()}
                                        >

                                            {flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}
                                            {{
                                                asc: <ArrowSmallUpIcon className="w-5 h-5 ml-1 inline-block"/>,
                                                desc: <ArrowSmallDownIcon className="w-5 h-5 ml-1 inline-block"/>,
                                            }[header.column.getIsSorted() as string] ?? null}
                                        </div>
                                    }
                                </th>
                            ))}
                        </tr>
                    ))}
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                    {table.getRowModel().rows.map(row => (
                        <tr key={row.id}>
                            {row.getVisibleCells().map((cell, i) => (
                                <td key={cell.id} className={classNames("whitespace-nowrap p-0 text-sm text-gray-600")}>
                                    {(i == 0 )
                                        ? <div className="cursor-pointer hover:bg-gray-50 px-2 py-1 flex content-center"
                                               onClick={() => props.openData(row.original)}>
                                            <img src={row.original.thumbnailUrl}
                                                 className="w-12 h-12 inline-block max-w-none rounded-md mr-2"/>
                                            <div className="flex-1 flex flex-col justify-center">
                                                <div>{flexRender(cell.column.columnDef.cell, cell.getContext())}</div>
                                                {modelData.breakdown !== "adId" && <div className="text-gray-400">{row.original.countAdId} ad</div>}
                                            </div>
                                        </div>
                                        : <div
                                            className="px-2 py-1">{flexRender(cell.column.columnDef.cell, cell.getContext())}</div>
                                    }
                                </td>
                            ))}
                        </tr>
                    ))}
                    {isLoading && <>
                        {[1, 2, 3].map(i => <tr className="animate-pulse">
                            {columns.map((header, index) => (
                                <td className="px-2 py-2">
                                    <div className="h-10 bg-secondary-1 rounded-md w-full"></div>
                                </td>
                            ))}
                        </tr>)}
                    </>}
                    </tbody>

                </table>
                </div>
            </div>
        </div>

    )

}