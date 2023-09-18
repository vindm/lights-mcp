import React, {useState} from "react";
import {useParams} from "react-router-dom";
import DefaultDropdown from "../../components/DefaultDropdown.tsx";
import {AdBreakdownModelValue, useAdBreakdownModel} from "../../types/AdBreakdownModel.tsx";
import {platformOptions} from "../../constants/PlatformOptions.tsx";
import PeriodDropdown from "../../components/PeriodDropdown.tsx";
import {ParentSize} from "@visx/responsive";
import AdBreakdownChart from "../../components/visualizations/BarChart.tsx";
import {useGetModelFields} from "../../api/datamodel.tsx";
import AdBreakdownSidebar from "../../components/AdBreakdownSidebar.tsx";
import {useGetContentItemByPublicKey} from "../../api/contentItem.tsx";
import {AdBreakdownTable} from "../../components/visualizations/AdBreakdownTable.tsx";
import Loader from "../../components/Loader.tsx";
import {ReportContent} from "./ReportContent.tsx";

export default function PublicReportPage() {
    const params = useParams();
    const {data: report, isLoading, isError, error} = useGetContentItemByPublicKey(params.key)

    if (isLoading) {
        return <Loader/>
    }

    if (isError || error) {
        return <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 mt-10">
            <h1 className="text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none">Report
                not found</h1>
        </div>
    }

    const data = (!report?.data || Array.isArray(report?.data)) ? {} : report?.data

    return (
        <div key={params.uuid} className="mx-auto max-w-7xl sm:px-6 lg:px-8 pt-5">
             <span className="text-[2rem] mr-2">
                {report.icon? <em-emoji {...report.icon} />: <em-emoji id="bar_chart"/>}
            </span>
            <h1
                className="inline-block mb-4 bg-transparent text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none"
            >{report?.name}</h1>
            <div
                dangerouslySetInnerHTML={{__html: report?.description || ""}}
                className="outline-none text-sm text-gray-500"
            />

            <ReportContent block={data}
                           id={report.id}
                           workspaceId={report?.workspaceId}
                           disabled={true}
            />
        </div>
    )
}
