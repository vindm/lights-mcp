import React from "react";
import {classNames} from "../../utils/classNames.tsx";
import {ArrowTrendingUpIcon, ChartBarIcon} from "@heroicons/react/20/solid";
import {ParentSize} from "@visx/responsive";
import {ChartType} from "../../types/AdBreakdownModel.tsx";

export type ParentSizeState = {
    width: number;
    height: number;
    top: number;
    left: number;
};

export interface ChartLayoutProps {
    children:  React.ReactNode
    chartOptions?: React.ReactNode | React.ReactNode[],
    currentChart: ChartType,
    setCurrentChart: (chart: ChartType) => void
}

export function ChartLayout(props: ChartLayoutProps) {
    function getClassNamesForChart(type: "BAR" | "LINE") {
        return classNames(
            type === props.currentChart ? "bg-white text-indigo-600" : "bg-gray-100",
            "relative -ml-px inline-flex items-center px-3 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
        )
    }

    console.log(props);

    return <div className="border border-gray-200 mt-4 rounded-md">
        <div className=" p-3 flex items-start p-2m border-b-2 border-gray-200 bg-gray-50">
            {props.chartOptions || <span className="flex-1"/>}
            <span className="isolate inline-flex rounded-md shadow-sm">
             <button
                 type="button"
                 className={getClassNamesForChart("BAR")}
                 onClick={() => props.setCurrentChart("BAR")}
             >
                 <ChartBarIcon className="h-4 w-4"/>
             </button>
             <button
                 type="button"
                 className={getClassNamesForChart("LINE")}
                 onClick={() => props.setCurrentChart("LINE")}
             >
                 <ArrowTrendingUpIcon className="h-4 w-4"/>
             </button>
           </span>

        </div>
        <div className="bg-white">
            {props.children}
        </div>
    </div>
}