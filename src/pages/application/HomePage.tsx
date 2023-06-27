import './Home.css'
import React, {useState} from "react";
import PeriodDropdown from "../../components/PeriodDropdown.tsx";
import {useQuery} from "@tanstack/react-query";
import {getModelFields, getModelQuery, getModelQueryResult} from "../../api/datamodel.tsx";
import DefaultDropdown from "../../components/DefaultDropdown.tsx";
import {ParentSize} from "@visx/responsive";
import BarChart from "../../components/BarChart.tsx";
import MeasurementTags from "../../components/MeasurementTags.tsx";
import Tooltip from "../../components/Tooltip.tsx";
import Sidebar from "../../components/Sidebar.tsx";

import {useWorkspace} from "../../context/session/hooks/useWorkspace.tsx";
import {objectHash} from "../../utils/objectHash.tsx";
import {findFirstNonNull} from "../../findFirstNonNull.tsx";
import {platformOptions} from "../../constants/PlatformOptions.tsx";

const facebookModel = "facebookAdsModel"

function HomePage() {
    const workspace = useWorkspace()[0]

    const [platform, setPlatform] = useState("FACEBOOK")
    const [period, setPeriod] = useState({
        name: "Last 14 days",
        value: [{name: "dateStart", sql: "$FIELD >= DATE_TRUNC('day', CURRENT_DATE()) - INTERVAL '14 days'"}]
    })
    const [breakdown, setBreakdown] = useState("adName")
    const [measurements, setMeasurements] =
        useState([{label: "Spend", value: "spend", type: "sum"}, {
            label: "Clicks",
            value: "clicks",
            type: "sum"
        }])

    const {data: modelFields, isLoading} = useQuery({
        queryKey: ["getModelFields"],
        queryFn: () => getModelFields(facebookModel)
    });

    const dimensionOptions = (modelFields?.filter(it => it.fieldType === "DIMENSION" && it.visible) || []).map(it => ({
        label: it.name,
        value: it.propertyName
    }))
    console.log(dimensionOptions, breakdown)


    const measurementOptions = (modelFields?.filter(it => it.fieldType === "MEASUREMENT" && it.visible) || []).map(it => ({
        label: it.name,
        value: it.propertyName,
        type: it.aggregationType
    })) || []

    const includeThumbnail = ["adName", "adsetName", "campaignName", "title", "creative"].includes(breakdown)

    const queryParam = {
        modelName: facebookModel, fields: [
            {name: breakdown, type: "DIMENSION"},
            includeThumbnail && {name: "thumbnailDataUrl", type: "ANY_VALUE"},
            ...period.value.map(it => ({name: it.name, type: "FILTER", sql: it.sql})),
            ...measurements.map(it => ({name: it.value, type: it.type.toUpperCase()})),
            {name: "spend", type: "FILTER", sql: "$FIELD > 0"}, //don't include non-spending ads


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



    if(!workspace) return <div>Please select an ad account</div>


    return (
        <div>
            <h1 className="w-full mb-4 bg-transparent text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl">Home</h1>
            <p className="text-gray-700">Here you can get a high level overview of all your ad accounts. Create an report to dig more in the details.</p>
        </div>
    )
}

export default HomePage
