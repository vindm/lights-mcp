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
import Sidebar from "../components/Sidebar.tsx";
import './App.css'
import {useWorkspace} from "../context/SessionContext.tsx";

const platformOptions = [
    {label: "Facebook", imgSrc: facebookLogo, value: "FACEBOOK"},
    {label: "Instagram", imgSrc: instagramLogo, value: "INSTAGRAM"},
    {label: "Tiktok", imgSrc: tiktokLogo, value: "TIKTOK"}
]
function findFirstNonNull(...values) {
    return values.find(value => value !== null && value !== undefined);
}
function objectHash(obj) {
    if (obj == null) return 0
    let str = JSON.stringify(obj);
    let hash = 5381;
    for (let i = 0; i < str.length; i++) {
        hash = (hash * 33) ^ str.charCodeAt(i);
    }
    return hash >>> 0;
}

const facebookModel = "facebookAdsModel"

function App() {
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

    const [sidebarOpen, setBarOpen] = useState(false)
    const [sidebarData, setSidebarData] = useState<any>(null)
    const selectData = data => {
        setSidebarData(data)
        setBarOpen(true)
    }

    const {data: sidebarImgVideoQuery} = useQuery({
        queryKey: ["sidebarVideoQuery", objectHash(sidebarData)],
        queryFn: () => {
            if (sidebarData == null) return Promise.resolve(null)
            const params = [
                {name: "accountId", type: "DIMENSION"},
                {name: "thumbnailUrl", type: "ANY_VALUE"},
                {name: "imageHash", type: "DIMENSION"},
                {name: "videoId", type: "DIMENSION"},
                {name: breakdown, type: "FILTER", sql: `$FIELD = '${sidebarData[breakdown]}'`},
            ]
            return getModelQueryResult({modelName: "facebookCreativeMediaModel", fields: params}).then(it => (
                it.length > 0 ? it[0] : null
            ))
        }
    })


    const {data: videoResult} = useQuery({
        queryKey: ["videoResult", objectHash(sidebarImgVideoQuery)],
        queryFn: () => new Promise((resolve, reject) => {
            if (sidebarImgVideoQuery?.videoId) {
                FB.login(function (resp1) {
                    console.log(resp1)
                    if (resp1.authResponse) {
                        FB.api(`/${sidebarImgVideoQuery.videoId}?fields=id,ad_breaks,backdated_time,custom_labels,description,format,is_crosspost_video,is_episode,is_instagram_eligible,length,source,title,universal_video_id`, function (resp) {
                            console.log(resp);
                            resolve(resp);
                        })
                    }
                })
            }
        })
    })

    const {data: imageResult} = useQuery({
        queryKey: ["imageResult", objectHash(sidebarImgVideoQuery)],
        queryFn: () => new Promise((resolve, reject) => {
            if (sidebarImgVideoQuery?.imageHash) {
                FB.login(function (resp1) {
                    console.log(resp1)
                    if (resp1.authResponse) {
                        FB.api(`act_${sidebarImgVideoQuery.accountId}/adimages?hashes=["${sidebarImgVideoQuery.imageHash}"]&fields=id,url`, function (resp) {
                            console.log(resp.data[0]);
                            resolve(resp.data[0]);
                        })
                    }
                })
            }
        })
    })

    const preview = findFirstNonNull(
        imageResult && <img src={imageResult.url} className="w-full"/>,
        videoResult && <div dangerouslySetInnerHTML={{__html: videoResult.format[1].embed_html}} className="w-full video-wrapper"/>
    )

    if(!workspace) return <ApplicationShell>Please select an ad account</ApplicationShell>


    return (
        <ApplicationShell>
            <h1>Ads insights</h1>
            <p className="text-gray-700">Analyze, optimize, and refine your campaigns with detailed performance metrics.
                Uncover valuable insights on ad performance, creatives, and copy to enhance targeting and drive
                impactful results.</p>
            <div className="mt-4 flex items-start">
                <DefaultDropdown options={platformOptions} value={platform} onChange={setPlatform}/>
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
                                      height={450}
                                      parentTop={parent.top}
                                      parentLeft={parent.left}
                                      openData={selectData}


                            />
                        )}
                    </ParentSize>
                    {query?.query && <Tooltip text={query.query}><a href="#" className="text-indigo-600 mt-5">See sql
                        query</a></Tooltip>}

                </div>
                <Sidebar open={sidebarOpen} setOpen={setBarOpen} title={sidebarData && sidebarData[breakdown]}>
                    {preview}
                </Sidebar>


            </div>

        </ApplicationShell>
    )
}

export default App
