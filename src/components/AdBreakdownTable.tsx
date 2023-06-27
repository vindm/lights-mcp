import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    getSortedRowModel,
    SortingState,
    useReactTable
} from "@tanstack/react-table";
import {useQuery} from "@tanstack/react-query";
import {objectHash} from "../utils/objectHash.tsx";
import {getModelQueryResult} from "../api/datamodel.tsx";
import React, {useMemo} from "react";
import {NumericFormat} from "react-number-format";
import {classNames} from "../utils/classNames.tsx";
import {ArrowSmallDownIcon, ArrowSmallUpIcon} from "@heroicons/react/20/solid";

const columnHelper = createColumnHelper<any>()

export function AdBreakdownTable(props) {
    const model = props.model;
    const modelData = model.modelData
    const {data: queryResult} = useQuery({
        queryKey: ["adBreakdownTable", objectHash(modelData)],
        queryFn: () => getModelQueryResult(model.compileForViz("TABLE"))
    })

    const [sorting, setSorting] = React.useState<SortingState>([])

    const queryResultMemo = useMemo(() => queryResult || [], [queryResult])


    const dataFields = model.compileForViz("TABLE").fields
        .filter(it => !["FILTER", "SORT"].includes(it.type))
        .map(it => it.name)
        .map(k => (props.modelFields || []).find(it => (k == it.propertyName)))
        .filter(Boolean)
    console.log(dataFields);
    const columns = dataFields.map(it => {
        return columnHelper.accessor(it.propertyName, {
            header: info => {
                if (it.propertyName == "thumbnailDataUrl") {
                    return ""
                }
                return it.name
            },
            cell: info => {
                if (it.renderFormat == "IMAGE") {
                    return <img src={info.getValue()} className="w-10 h-10"/>
                }
                if (it.renderFormat == "USD") {
                    return <span>$<NumericFormat displayType="text" value={info.getValue()}
                                                 thousandsGroupStyle="thousand" thousandSeparator=","/></span>
                }
                if (it.renderFormat == "NUMBER") {
                    return <NumericFormat displayType="text" value={info.getValue()} thousandsGroupStyle="thousand"
                                          thousandSeparator=","/>
                }
                return info.getValue()
            },
        })
    })
    const sort1 = Array.isArray(modelData.sort)? modelData.sort : [modelData.sort]
    const sortMemo = useMemo(()=>sort1.map(it => ({id: it.field, desc: it.direction == "DESC"})), [objectHash(sort1)])
    const table = useReactTable({
        data: queryResultMemo,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        state: {
            sorting: sortMemo
        },
        onSortingChange: sort => {
            const newSort = sort(sortMemo)
            model.setSorting(newSort.map(it=>({field:it.id, direction:it.desc ? "DESC" : "ASC"})))
        }
    })


    return (
        <div className="flow-root">
            <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                    <table className="min-w-full divide-y divide-gray-300">
                        <thead>
                        {table.getHeaderGroups().map(headerGroup => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map(header => (
                                    <th key={header.id}
                                        className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900">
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
                                {row.getVisibleCells().map(cell => (
                                    <td key={cell.id} className="whitespace-nowrap px-3 py-5 text-sm text-gray-500">
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                ))}
                            </tr>
                        ))}
                        </tbody>

                    </table>
                </div>
            </div>
        </div>

    )

}