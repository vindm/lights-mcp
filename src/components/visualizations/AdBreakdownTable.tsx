import {createColumnHelper, flexRender, getCoreRowModel, getSortedRowModel, useReactTable} from "@tanstack/react-table";
import {objectHash} from "../../utils/objectHash.tsx";
import {useGetQueryResult} from "../../api/datamodel.tsx";
import {useMemo} from "react";
import {NumericFormat} from "react-number-format";
import {classNames} from "../../utils/classNames.tsx";
import {ArrowSmallDownIcon, ArrowSmallUpIcon} from "@heroicons/react/20/solid";
import {ChartType} from "../../types/AdBreakdownModel.tsx";

const columnHelper = createColumnHelper<any>()

interface AdBreakdownTableProps {
    model: any,
    modelFields?: any[],
    openData?: (item: any) => void;
}

export function AdBreakdownTable(props: AdBreakdownTableProps) {
    const model = props.model;
    const modelData = model.modelData
    const {data: queryResult} = useGetQueryResult(model, ChartType.TABLE)

    const queryResultMemo = useMemo(() => queryResult || [], [queryResult])


    const dataFields = model.compileForViz(ChartType.TABLE).fields
        .filter(it => !["FILTER", "SORT"].includes(it.type))
        .map(it => it.name)
        .filter(it=>it!="countAdId")
        .map(k => (props.modelFields || []).find(it => (k == it.propertyName)))
        .filter(Boolean)
    const columns = dataFields.map(it => {
        return columnHelper.accessor(it.propertyName, {
            header: () => {
                if ( it.propertyName == "thumbnailDataUrl") {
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
                    return <NumericFormat displayType="text" value={Math.round(info.getValue())} thousandsGroupStyle="thousand"
                                          thousandSeparator=","/>
                }
                return info.getValue()||"- None -"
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
            if(typeof(sort) == "function"){
                const newSort = sort(sortMemo)
                model.setSorting(newSort.map(it => ({field: it.id, direction: it.desc ? "DESC" : "ASC"})))
            }else{
                model.setSorting(sort.map(it => ({field: it.id, direction: it.desc ? "DESC" : "ASC"})))
            }
        }
    })

    const first = (model.includeThumbnail() ? 1 : 0)


    return (
        <div className="-mx-4 -my-2 overflow-x-auto overflow-y-hidden sm:-mx-6 lg:-mx-8">
            <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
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
                                <td key={cell.id} className={classNames( "whitespace-nowrap p-0 text-sm text-gray-600")}>
                                    {(i == first && modelData.breakdown !== "adId")
                                        ? <div className="cursor-pointer hover:bg-gray-50 px-2 py-1" onClick={()=>props.openData(row.original)}>
                                            <div>{flexRender(cell.column.columnDef.cell, cell.getContext())}</div>
                                            <div className="text-gray-400">{row.original.countAdId} ad</div>
                                        </div>
                                        : <div className="px-2 py-1">{flexRender(cell.column.columnDef.cell, cell.getContext())}</div>
                                    }
                                </td>
                            ))}
                        </tr>
                    ))}
                    </tbody>

                </table>
            </div>
        </div>

    )

}