import React, {ReactNode, useCallback, useMemo, useState} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {objectHash} from "../utils/objectHash.tsx";
import {getFacebookAdCreativeAsset, useGetModelFields} from "../api/datamodel.tsx";
import Sidebar from "./Sidebar.tsx";
import {getWorkflowStatusApi, startWorkflowApi} from "../api/workflow.tsx";
import {useWorkspace} from "../context/session/hooks/useWorkspace.tsx";
import {ChartBarIcon, PhotoIcon} from "@heroicons/react/20/solid";
import Tabs from "./Tabs.tsx";
import {AdBreakdownModelValue} from "../types/AdBreakdownModel.tsx";
import BarChart from "./visualizations/BarChart.tsx";
import {ParentSize} from "@visx/responsive";
import {AdBreakdownTable} from "./visualizations/AdBreakdownTable.tsx";
import deepClone from "deep-clone";
import LineChart from "./visualizations/LineChart.tsx";
import {useAdDetailedBreakdownModel} from "../hooks/useAdDetailedBreakdownModel.tsx";
import {VideoPlayerModal} from "./VideoPlayerModal.tsx";

const tabsItems = [
    {name: 'Ad Breakdown', key: "breakdown", icon: ChartBarIcon,},
    {name: 'Assets', key: "assets", icon: PhotoIcon,},
]

interface AdBreakdownSidbarProps {
    data: any;
    closeModal: () => void
    modelName: string,
    modelValue: AdBreakdownModelValue;
    breakdown: string;

}

export default function AdBreakdownSidebar(props: AdBreakdownSidbarProps): ReactNode {
    const data = props.data;
    const breakdown = props.modelValue.breakdown;


    const input = useMemo(() => {
        return deepClone({
            ...props.modelValue,
            modelName: props.modelName,
            breakdown: "adId",
            filters: [{
                operator: "AND", conditions: [{
                    fieldName: breakdown,
                    operator: "EQUALS",
                    value: data[breakdown]
                }]
            }],
            vizAttributes: {
                "TABLE": ['adName', 'adsetName', 'campaignName']
            }
        })
    }, [data])

    const model = useAdDetailedBreakdownModel(props.modelName, input, () => {
    })


    return <Sidebar open={!!data} handleClose={props.closeModal} title={data && data[breakdown]}>
        <RenderBreakdown model={model}/>
    </Sidebar>

}

function RenderBreakdown(props) {
    const model = props.model
    const modelData = props.model.modelData
    const selectedChartType = modelData.selectedChartType || "BAR"
    const {data: modelFields} = useGetModelFields(model.getModelName())
    const [selectedAdId, setSelectedAdId] = useState()
    const openData = useCallback(item=>setSelectedAdId(item.adId), [])

    return <div>
        {selectedAdId && <VideoPlayerModal adId={selectedAdId} onClose={()=>setSelectedAdId(undefined)}/>}
        <ParentSize>
            {(parent) => (
                <div>
                    {selectedChartType == "BAR" && <BarChart
                        openData={openData}
                        model={model}
                        modelFields={modelFields || []}
                        width={parent.width}
                        height={450}
                    />}
                    {selectedChartType == "LINE" && <LineChart
                        model={model}
                        width={parent.width}
                        height={450}
                        openData={openData}
                    />}
                </div>
            )}
        </ParentSize>
        <div className="border-2 border-gray-200 mt-4 rounded-md">
            <AdBreakdownTable model={model} modelFields={modelFields || []} openData={openData}/>
        </div>
    </div>
}

