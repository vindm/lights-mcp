import {useAdBreakdownModel} from "../../types/AdBreakdownModel.tsx";
import {useGetModelFields} from "../../api/datamodel.tsx";
import {useState} from "react";
import AdBreakdownSidebar from "../../components/AdBreakdownSidebar.tsx";
import DefaultDropdown from "../../components/DefaultDropdown.tsx";
import {platformOptions} from "../../constants/PlatformOptions.tsx";
import DateRangeDropdown from "../../components/DateRangeDropdown.tsx";
import AdBreakdownFilterButton from "../../components/AdBreakdownFilterButton.tsx";
import {ParentSize} from "@visx/responsive";
import BarChart from "../../components/visualizations/BarChart.tsx";
import LineChart from "../../components/visualizations/LineChart.tsx";
import {AdBreakdownTable} from "../../components/visualizations/AdBreakdownTable.tsx";
import MenuButton from "../../components/MenuButton.tsx";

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
    {label: "Video", value: "videoName"},
    {label: "Image", value: "imageName"},
    {label: "Copy", value: "copy"},
    {label: "Headline", value: "title"},
    {label: "Landing page", value: "linkUrl"},

]

// eslint-disable-next-line @typescript-eslint/no-empty-function
const NOOP = ()=>{}

export function ReportContent(props: ReportContent) {
    const updateFunction = props.updateFunction || NOOP
    const model = useAdBreakdownModel({...props.block, workspaceId: props.workspaceId}, updateFunction)
    const modelValue = model.modelData
    const {data: modelFields} = useGetModelFields(model.getModelName())


    const [modalData, setModalData] = useState<any | null>(null)
    const selectedChartType = modelValue.selectedChartType || "BAR"

    return <div>
        {modalData && <AdBreakdownSidebar modelValue={modelValue}
                                          modelName={model.getModelName()}
                                          data={modalData}
                                          closeModal={() => setModalData(null)}
        />}
        <div className="mt-10 flex items-start gap-2">
            <MenuButton disabled={props.disabled} options={platformOptions} value={modelValue.platform} onChange={model.setPlatform}/>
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