import viteLogo from '/vite.svg'

import './App.css'
import React, {useState} from "react";
import ApplicationShell from "../components/ApplicationShell.tsx";
import PeriodDropdown from "../components/PeriodDropdown.tsx";
import {useQuery} from "@tanstack/react-query";
import {getModelFields, getModelQuery, getModelQueryResult} from "../api/dataModels.tsx";
import DefaultDropdown from "../components/DefaultDropdown.tsx";
import {ParentSize} from "@visx/responsive";
import BarChart from "../components/BarChart.tsx";
import MeasurementTags from "../components/MeasurementTags.tsx";
import Tooltip from "../components/Tooltip.tsx";
import facebookLogo from "./../assets/facebook.png"
import instagramLogo from "./../assets/instagram.png"
import tiktokLogo from "./../assets/tiktok.svg"

const platformOptions = [
    {label: "Facebook", imgSrc: facebookLogo, value: "FACEBOOK"},
    {label: "Instagram", imgSrc: instagramLogo, value: "INSTAGRAM"},
    {label: "Tiktok", imgSrc: tiktokLogo, value: "TIKTOK"}
]

function App() {
    const [platform, setPlatform] = useState("FACEBOOK")
    const [period, setPeriod] = useState({ name: "Last 14 days", value: [{name: "dateStart", sql: "$TABLE >= DATE_TRUNC('day', CURRENT_DATE()) - INTERVAL '14 days'" }]})
    const [breakdown, setBreakdown] = useState("adName")
    const [measurements, setMeasurements] =
        useState([{label: "Spend", value: "spend", type: "sum"}, {label: "Clicks", value: "clicks", type: "sum"}])

    const {data: modelFields, isLoading} = useQuery({
        queryKey: ["getModelFields"],
        queryFn: () => getModelFields("FACEBOOK_ADS_INSIGHT")
    });

    const dimensionOptions = (modelFields?.filter(it => it.fieldType === "DIMENSION" && it.visible) || []).map(it => ({
        label: it.name,
        value: it.propertyName
    }))


    const measurementOptions = (modelFields?.filter(it => it.fieldType === "MEASUREMENT" && it.visible) || []).map(it => ({
        label: it.name,
        value: it.propertyName,
        type: it.aggregationType
    })) || []

    const includeThumbnail = ["adName", "adsetName", "campaignName", "Title", "Creative"].includes(breakdown)

    const queryParam = {
        viewName: "FACEBOOK_ADS_INSIGHT", fields: [
            {name: breakdown, type: "DIMENSION"},
            includeThumbnail && {name: "thumbnailUrl", type: "ANY_VALUE"},
            ...period.value.map(it => ({name: it.name, type: "FILTER", sql: it.sql})),
            ...measurements.map(it => ({name: it.value, type: it.type.toUpperCase()}))

        ].filter(Boolean)
    }


    const {data: query} = useQuery({
        queryKey: ["getQuery", platform, period, breakdown, measurements],
        queryFn: () => getModelQuery(queryParam)
    })

    const {data: queryResult} = useQuery({
        queryKey: ["getQueryResult", platform, period, breakdown, measurements],
        queryFn: () => getModelQueryResult(queryParam)
    })


    return (
        <ApplicationShell>
            <h1>Ads insights</h1>
            <p className="text-gray-700">Analyze, optimize, and refine your campaigns with detailed performance metrics.
                Uncover valuable insights on ad performance, creatives, and copy to enhance targeting and drive
                impactful results.</p>
            <div className="mt-4 flex items-start">
                <DefaultDropdown  options={platformOptions} value={platform} onChange={setPlatform}/>
                <PeriodDropdown value={period} onChange={setPeriod} className="ml-2"/>
                <DefaultDropdown label="Break down by" options={dimensionOptions || []} value={breakdown}
                                 onChange={setBreakdown} className="ml-2"/>
            </div>
            <div className="border-2 border-gray-200 mt-4 rounded-md">
                <div className=" p-3 flex items-start p-2m border-b-2 border-gray-200 bg-gray-50">
                    <MeasurementTags options={measurementOptions} className="ml-2" value={measurements}
                                     onChange={setMeasurements}/>
                </div>
                <div className="">

                    <ParentSize>
                        {(parent) => (
                            <BarChart data={queryResult && queryResult.slice(0, 10)}
                                      includeThumbnail={includeThumbnail}
                                      breakdown={breakdown}
                                      measurements={measurements}
                                      width={parent.width}
                                      height={400}
                                      parentTop={parent.top}
                                      parentLeft={parent.left}

                            />
                        )}
                    </ParentSize>
                    {query?.query && <Tooltip text={query.query}><a href="#" className="text-indigo-600 mt-5">See sql
                        query</a></Tooltip>}

                </div>


            </div>

        </ApplicationShell>
    )
}

export default App
