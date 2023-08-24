import React, {ReactNode, useMemo, useState} from "react";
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
    const workspace = useWorkspace()[0]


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
    console.log(model)


    const [currentTab, setCurrentTab] = useState(tabsItems[0].key)
    const {data: assets} = useQuery({
        queryKey: ["sidebarVideoQuery", objectHash(data)],
        queryFn: () => {
            if (data == null) return Promise.resolve(null)
            const query = [
                {name: breakdown, type: "FILTER", sql: `$FIELD = '${data[breakdown]}'`},
            ]
            return getFacebookAdCreativeAsset({workspaceId: workspace!.id, query})
        }
    })


    return <Sidebar open={!!data} handleClose={props.closeModal} title={data && data[breakdown]}>
        <Tabs items={tabsItems} current={currentTab} setCurrent={setCurrentTab}/>
        {currentTab == "breakdown" && <RenderBreakdown model={model}/>}
        {currentTab == "assets" && <RenderAssets assets={assets}/>}
    </Sidebar>

}

function RenderBreakdown(props) {
    const model = props.model
    const modelData = props.model.modelData
    const selectedChartType = modelData.selectedChartType || "BAR"
    const {data: modelFields} = useGetModelFields(model.getModelName())

    return <div>
        <ParentSize>
            {(parent) => (
                <div>
                    {selectedChartType == "BAR" && <BarChart
                        model={model}
                        modelFields={modelFields || []}
                        width={parent.width}
                        height={450}
                    />}
                    {selectedChartType == "LINE" && <LineChart
                        model={model}
                        width={parent.width}
                        height={450}
                        openData={() => {
                        }}
                    />}
                </div>
            )}
        </ParentSize>
        <div className="border-2 border-gray-200 mt-4 rounded-md">
            <AdBreakdownTable model={model} modelFields={modelFields || []}/>
        </div>
    </div>
}

interface RenderAssetsProps {
    assets: any[];
}

function RenderAssets(props: RenderAssetsProps) {
    const assets = props.assets;
    const [assetIndex, setAssetIndex] = useState(0)
    const queryClient = useQueryClient()
    const workspace = useWorkspace()[0]
    const {data: workflowStatus} = useQuery({
        queryKey: ["workflowStatus", assets && assets[0].creativeId],
        queryFn: () => {
            if (!assets || assets.length == 0) return Promise.resolve(null)
            return getWorkflowStatusApi("meta-ad-creative-" + assets[0]?.creativeId)
        }
    })


    const startWorkflow = useMutation({
        mutationFn: (creativeId) => {
            if (creativeId == null) return Promise.reject("No report id");
            return startWorkflowApi({
                metaCreativeId: creativeId,
                workspaceId: workspace!.id,
                workflowId: `meta-ad-creative-${creativeId}`
            })
        },
        onSuccess: (data: any) => {
            //queryClient.invalidateQueries({queryKey: ['report', params.uuid]})
            console.log(data);
            queryClient.invalidateQueries({queryKey: [workflowStatus, assets[0]?.creativeId]})
        }
    })

    if (assets == null) {
        return <></>
    }
    return <div className="w-full">
        <div className="w-96">
            <SelectMenu name="asset" defaultValue="0" options={assets.map((a, i) => {
                return {label: a.title, value: i.toString()}
            })} onChange={(v) => setAssetIndex(parseInt(v))}/>
            <RenderAsset asset={assets[assetIndex]}/>
        </div>
        <b>Workflow status:</b> {workflowStatus?.status}
        {workflowStatus?.status == "NOT_STARTED" && <button
            className="inline-flex justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
            onClick={() => startWorkflow.mutateAsync(assets[assetIndex]?.creativeId)}>Start workflow</button>}
    </div>

}

interface SelectMenuProps {
    name: string,
    defaultValue: string,
    options: { label: string, value: string }[]

    onChange(v: string): void,
}

function SelectMenu(props: SelectMenuProps) {
    return <div>
        <select
            id={props.name}
            name={props.name}
            className="mt-2 mb-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
            defaultValue={props.defaultValue}
            onChange={(e) => props.onChange(e.target.value)}
        >
            {props.options.map(o => {
                return <option value={o.value}>{o.label}</option>
            })}
        </select>
    </div>
}

interface RenderAssetProps {
    asset: {
        type: "video" | "image",
        embedHtml?: string,
        source?: string,
    }
}

function RenderAsset(props: RenderAssetProps) {
    const asset = props.asset;
    if (asset == null) {
        return <></>
    }
    if (asset.type == "video" && asset.embedHtml) {
        return <div dangerouslySetInnerHTML={{__html: asset.embedHtml}} className="w-full video-wrapper"/>
    }
    if (asset.type == "image") {
        return <img src={asset.source} className="w-full"/>
    }
    return <></>

}