import React, {Fragment, useCallback, useEffect, useState} from "react";
import ContentEditable, {ContentEditableEvent} from "react-contenteditable";
import {useParams} from "react-router-dom";
import DefaultDropdown from "../../components/DefaultDropdown.tsx";
import {useAdBreakdownModel} from "../../types/AdBreakdownModel.tsx";
import {platformOptions} from "../../constants/PlatformOptions.tsx";
import {ParentSize} from "@visx/responsive";
import BarChart from "../../components/visualizations/BarChart.tsx";
import {useGetModelFields} from "../../api/datamodel.tsx";
import AdBreakdownSidebar from "../../components/AdBreakdownSidebar.tsx";
import {
    useGetContentItem,
    usePublishReportMutation,
    useUnpublishReportMutation,
    useUpdateContentItemDataMutation,
    useUpdateContentItemDescriptionMutation,
    useUpdateContentItemNameMutation
} from "../../api/contentItem.tsx";
import {AdBreakdownTable} from "../../components/visualizations/AdBreakdownTable.tsx";
import {Menu, Transition} from "@headlessui/react";
import {SparklesIcon, UserPlusIcon} from "@heroicons/react/20/solid";
import {classNames} from "../../utils/classNames.tsx";
import environmentConfig from "../../config/environmentConfig.tsx";
import LineChart from "../../components/visualizations/LineChart.tsx";
import {ContentItem} from "../../types/ContentItem.tsx";
import Button from "../../components/Button.tsx";
import AdBreakdownFilterButton from "../../components/AdBreakdownFilterButton.tsx";
import DateRangeDropdown from "../../components/DateRangeDropdown.tsx";
import Loader from "../../components/Loader.tsx";
import {useWorkspace} from "../../context/session/hooks/useWorkspace.tsx";

export default function ReportPage() {
    const params = useParams();
    const h1 = React.useRef<HTMLInputElement>(null);

    const {data: report, isLoading, isError, error} = useGetContentItem(params.uuid!)
    const updateReportInfo = useUpdateContentItemNameMutation(params.uuid)
    const updateDescription = useUpdateContentItemDescriptionMutation(params.uuid)
    const updateData = useUpdateContentItemDataMutation(params.uuid)

    useEffect(() => {
        if (report?.id && document.activeElement != h1.current && report?.name == "") {
            h1.current?.focus()
        }

    }, [report?.id])


    const nameOnChange = useCallback((e: ContentEditableEvent) => {
        updateReportInfo.mutateAsync({name: e.target.value})
    }, [updateReportInfo])


    if (isLoading) {
        return <div className="h-screen mt-10"><Loader/></div>
    }

    if (isError || error) {
        return <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 mt-10">
            <h1 className="text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none">Report
                not found</h1>
        </div>
    }




    const data = (!report?.data || Array.isArray(report?.data)) ? {} : report?.data

    return (
        <div key={params.uuid} className="relative">
            {report && <ShareReportButton report={report} className="right-0 top-0 absolute"/>}

            <span className="text-[2rem] mr-2">
                {report.icon? <em-emoji {...report.icon} />: <em-emoji id="bar_chart"/>}
            </span>
            <input
                className="mb-4 bg-transparent text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none"
                ref={h1}
                placeholder={report?.name == "" ? "Untitled" : undefined}
                onChange={nameOnChange}
                defaultValue={report?.name}
            />
            <ContentEditable
                html={report?.description || ""}
                placeholder={"Type something..."}
                onChange={(e) => updateDescription.mutateAsync(e.target.value)}
                className="outline-none text-sm text-gray-500"
            />

            <AdBreakdown block={data}
                         id={report.id}
                         updateFunction={updateData.mutateAsync}/>


        </div>
    )
}

interface ShareReportButtonProps {
    report: ContentItem;
    className?: string;
}

function ShareReportButton(props: ShareReportButtonProps) {
    const report = props.report;

    const publishReport = usePublishReportMutation(report.id)
    const unpublishReport = useUnpublishReportMutation(report.id)

    return <Menu as="div" className={classNames("inline-block text-left", props.className)}>
        <div>
            <Menu.Button
                className="rounded bg-white px-2 py-1 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
            >
                <UserPlusIcon className="h-4 w-4 mr-2 inline-block"/>
                Share report
            </Menu.Button>
        </div>

        <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
        >
            <Menu.Items
                className="absolute right-0 z-10 mt-2 w-80 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
            >
                {!report.published && <div className="p-3">
                    <h4>Publish to web</h4>
                    <span className="text-sm mt-2">Generate a link to easily share the report with colleagues for effortless access.</span>
                    <Button
                        onClick={() => publishReport.mutate()}
                        wFull
                        size="md"
                        color="primary"
                        className="mt-2"
                        isLoading={publishReport.isLoading}
                    >
                        {publishReport.isLoading ? "Publishing..." : "Publish"}
                    </Button>
                </div>}
                {report.published && <div className="p-3">
                    <div className="flex items-center">
                        <span className="flex-1 text-sm text-indigo-600"> This report is live <SparklesIcon
                            className="inline-block h-5 w-5 -mt-2"/> </span>
                        <button
                            onClick={() => publishReport.mutate()}
                            className="border-gray-800 rounded text-gray-800 px-2 py-1 text-xs font-semibold shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                        >Copy link
                        </button>
                    </div>
                    <input
                        type="text"
                        value={environmentConfig.domain + "/" + report.publicKey}
                        className="mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    />

                    <Button
                        onClick={() => unpublishReport.mutate()}
                        className="mt-2"
                        size="md"
                        color="default"
                        isLoading={unpublishReport.isLoading}
                    >
                        {unpublishReport.isLoading ? "Unpublishing..." : "Unpublish"}
                    </Button>
                </div>}
            </Menu.Items>

        </Transition>
    </Menu>

}

interface AdBreakdownProps {
    id: string;
    block: any;
    updateFunction: (data: any) => void;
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

function AdBreakdown(props: AdBreakdownProps) {
    const workspaceId = useWorkspace()[0]!.id
    const model = useAdBreakdownModel({...props.block, workflowId: props.id}, props.updateFunction)
    const modelValue = model.modelData
    const {data: modelFields} = useGetModelFields(model.getModelName())


    const [modalData, setModalData] = useState<any | null>(null)
    const selectedChartType = modelValue.selectedChartType || "BAR"

    return <div>
        {modalData && <AdBreakdownSidebar modelValue={modelValue}
                                          modelName={model.getModelName()}
                                          data={modalData}
                                          closeModal={()=>setModalData(null)}
        />}
        <div className="mt-10 flex items-start gap-2">
            <DefaultDropdown options={platformOptions} value={modelValue.platform} onChange={model.setPlatform}/>
            <DateRangeDropdown value={modelValue.period} onChange={model.setPeriod} className=""/>
            <DefaultDropdown label="Break down by" options={breakdownOptions || []} value={modelValue.breakdown}
                             onChange={model.setBreakdown} className=""/>
            <AdBreakdownFilterButton value={modelValue.filters} onChange={model.setFilters}/>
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
            <AdBreakdownTable model={model} modelFields={modelFields || []} openData={setModalData}/>
        </div>

    </div>
}
