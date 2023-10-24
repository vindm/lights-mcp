'use client'
import {useAdBreakdownModel} from "../hooks/AdBreakdownModel";
import {useGetModelFields} from "#/src/api/datamodel";
import {useState} from "react";
import AdBreakdownSidebar from "./AdBreakdownSidebar";
import {platformOptions} from "../constants/PlatformOptions";
import DateRangeDropdown from "./DateRangeDropdown";
import AdBreakdownFilterButton from "./AdBreakdownFilterButton";
import {ParentSize} from "@visx/responsive";
import BarChart from "./visualizations/BarChart";
import LineChart from "./visualizations/LineChart";
import {AdBreakdownTable} from "./visualizations/AdBreakdownTable";
import MenuButton from "./MenuButton";
import {useWorkspace} from "#/src/context/session/hooks/useWorkspace";

interface ReportContent {
    id: string;
    block: any;
    updateFunction?: (data: any) => void;
    workspaceId: string
    disabled?: boolean
}

const breakdownOptions = [
    {label: "Ad name", value: "adName"},
    {label: "Adset name", value: "adsetName"},
    {label: "Campaign name", value: "campaignName"},
    {label: "Video", value: "videoAsset"},
    {label: "Image", value: "imageAsset"},
    {label: "Copy", value: "body"},
    {label: "Headline", value: "title"},
    {label: "Landing page", value: "landingPage"},

]

// eslint-disable-next-line @typescript-eslint/no-empty-function
const NOOP = ()=>{}

export function ReportContent(props: ReportContent) {
    const updateFunction = props.updateFunction || NOOP
    const model = useAdBreakdownModel({...props.block, workspaceId: props.workspaceId}, updateFunction)
    const modelValue = model.modelData
    const {data: modelFields} = useGetModelFields(modelValue.adsAccountId)

    const [workspace] = useWorkspace()
    const accountOptions = workspace?.adsAccount.map(a => {
        const platform = platformOptions.find(v => v.value == a.type)
        return {value: a.id, label: `${a.adsAccountName}`, imgSrc: platform!.imgSrc}
    }) || []


    const [modalData, setModalData] = useState<any | null>(null)
    const selectedChartType = modelValue.selectedChartType || "BAR"

    return <div>
        {modalData && <AdBreakdownSidebar modelValue={modelValue}
                                          modelName={model.getModelName()}
                                          data={modalData}
                                          closeModal={() => setModalData(null)}
        />}
        <div className="mt-10 flex items-start gap-2">
            <MenuButton disabled={props.disabled} options={accountOptions} value={modelValue.adsAccountId}
                        onChange={model.setAdsAccountId}/>
            <DateRangeDropdown disabled={props.disabled} value={modelValue.period} onChange={model.setPeriod} className=""/>
            <MenuButton disabled={props.disabled} label="Break down by" options={breakdownOptions || []} value={modelValue.breakdown}
                             onChange={model.setBreakdown} className=""/>
            <AdBreakdownFilterButton disabled={props.disabled} value={modelValue.filters} onChange={model.setFilters}/>
        </div>
        <ParentSize>
            {(parent) => (
                <>
                    {selectedChartType == "BAR" && <BarChart
                        workflowId={props.id}
                        model={model}
                        modelFields={modelFields || []}
                        width={parent.width}
                        height={450}
                        openData={setModalData}
                    />}
                    {selectedChartType == "LINE" && <LineChart
                        model={model}
                        width={parent.width}
                        height={450}
                        openData={setModalData}
                    />}
                </>
            )}
        </ParentSize>
        <div className="border border-gray-200 mt-4 rounded-md">
            <AdBreakdownTable
                model={model} modelFields={modelFields || []} openData={setModalData}/>
        </div>

    </div>
}