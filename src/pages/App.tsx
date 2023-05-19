import viteLogo from '/vite.svg'

import './App.css'
import {ConnectToAdsCard} from "../components/ConnectToAdsCard";
import React, {useState} from "react";
import ApplicationShell from "../components/ApplicationShell.tsx";
import BreakdownDropdown from "../components/BreakdownDropdown.tsx";
import PeriodDropdown from "../components/PeriodDropdown.tsx";
import {useQuery} from "@tanstack/react-query";
import {getModelFields, getModelQuery, getModelQueryResult} from "../api/dataModels.tsx";
import ReportDropdown from "../components/ReportDropdown.tsx";
import {ParentSize} from "@visx/responsive";
import BarChart from "../components/BarChart.tsx";


const platformOptions = [{label: "Facebook", value: "FACEBOOK"}, {
    label: "Instagram",
    value: "INSTAGRAM"
}, {label: "Tiktok", value: "TIKTOK"}]

function App() {
    const [platform, setPlatform] = useState("FACEBOOK")
    const [period, setPeriod] = useState("14d")
    const [breakdown, setBreakdown] = useState("adName")

    const {data: modelFields, isLoading} = useQuery({
        queryKey: ["getModelFields"],
        queryFn: () => getModelFields("FACEBOOK_ADS_INSIGHT")
    });

    const dimensions = (modelFields?.filter(it => it.fieldType === "DIMENSION" && it.visible) || []).map(it => ({
        label: it.name,
        value: it.propertyName
    }))

    const {data: query} = useQuery({
        queryKey: ["getQuery", platform, period, breakdown],
        queryFn: () => getModelQuery({
            viewName: "FACEBOOK_ADS_INSIGHT", fields: [
                {name: breakdown, type: "DIMENSION"},
                {name: "spend", type: "SUM"},
                {name: "clicks", type: "SUM"}
            ]
        })
    })

    const {data: queryResult} = useQuery({
        queryKey: ["getQueryResult", platform, period, breakdown],
        queryFn: () => getModelQueryResult({
            viewName: "FACEBOOK_ADS_INSIGHT", fields: [
                {name: breakdown, type: "DIMENSION"},
                {name: "spend", type: "SUM"},
                {name: "clicks", type: "SUM"}
            ]
        })
    })


    return (
        <ApplicationShell>
            <h1>Ads insights</h1>
            <p className="text-gray-700">Analyze, optimize, and refine your campaigns with detailed performance metrics.
                Uncover valuable insights on ad performance, creatives, and copy to enhance targeting and drive
                impactful results.</p>
            <div className="mt-4 flex items-start">
                <ReportDropdown label="Platform" options={platformOptions} value={platform} onChange={setPlatform}/>
                <PeriodDropdown value={period} onChange={setPeriod} className="ml-2"/>
                <ReportDropdown label="Break down by" options={dimensions || []} value={breakdown}
                                onChange={setBreakdown} className="ml-2"/>
            </div>
            <div className="mt-2 mb-2">
            <ParentSize>
                {(parent) => (
                    !!queryResult && <BarChart data={queryResult.slice(0,20)}
                              breakdown={breakdown}

                              width={parent.width}
                              height={400}
                              parentTop={parent.top}
                              parentLeft={parent.left}

                    />
                )}
            </ParentSize>
            </div>
            <div className="text-sm"><b>Query:</b> {query?.query}</div>
        </ApplicationShell>
    )
}

export default App
