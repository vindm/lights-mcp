import React, {Fragment, useEffect, useState} from "react";
import ContentEditable, {ContentEditableEvent} from "react-contenteditable";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useParams} from "react-router-dom";
import {useWorkspace} from "../../context/session/hooks/useWorkspace.tsx";
import DefaultDropdown from "../../components/DefaultDropdown.tsx";
import {useAdBreakdownModel} from "../../models/adBreakdownModel.tsx";
import {platformOptions} from "../../constants/PlatformOptions.tsx";
import PeriodDropdown from "../../components/PeriodDropdown.tsx";
import {ParentSize} from "@visx/responsive";
import BarChart from "../../components/BarChart.tsx";
import {getModelFields} from "../../api/datamodel.tsx";
import AdBreakdownSidebar from "../../components/AdBreakdownSidebar.tsx";
import {
    getContentItemApi, publishReport, unpublishReport,
    updateContentItemDataApi,
    updateContentItemDescriptionApi,
    updateContentItemNameApi
} from "../../api/contentItem.tsx";
import {AdBreakdownTable} from "../../components/AdBreakdownTable.tsx";
import {Menu, Transition} from "@headlessui/react";
import {SparklesIcon, UserPlusIcon} from "@heroicons/react/20/solid";
import {classNames} from "../../utils/classNames.tsx";
import environmentConfig from "../../config/environmentConfig.tsx";
import LineChart from "../../components/LineChart.tsx";

export default function ReportPage() {
    const params = useParams();
    const queryClient = useQueryClient();
    const workspace = useWorkspace()[0];
    const h1 = React.useRef<React.ReactNode>(null);

    const {data: report, isLoading} = useQuery({
        queryKey: ["contentItem", params.uuid],
        queryFn: () => getContentItemApi(params.uuid)
    });

    useEffect(() => {
        console.log(h1.current, document.activeElement);
        if (report?.id && document.activeElement != h1.current && report?.name == "") {
            console.log("focus")
            h1.current?.focus()
        }


    }, [report?.id])

    const updateReportInfo = useMutation({
        mutationFn: (data) => {
            if (params.uuid == null) return Promise.reject("No report uuid");
            console.log("mutate")
            return updateContentItemNameApi(params.uuid, data)
        },
        onMutate: (data) => {
            queryClient.setQueryData(['report', params.uuid], (old) => {
                return {...old, ...data}
            })
        },
        onSuccess: (data) => {
            //queryClient.invalidateQueries({queryKey: ['report', params.uuid]})
            queryClient.invalidateQueries({queryKey: ['reports', workspace?.id]})
        }
    })

    const nameOnChange = (e: ContentEditableEvent) => {
        updateReportInfo.mutateAsync({name: e.target.value})
    }

    const updateDescription = useMutation({
        mutationFn: (description: string) => {
            if (params.uuid == null) return Promise.reject("No report uuid");
            return updateContentItemDescriptionApi(params.uuid, description)
        },
        onMutate: (description) => {
            queryClient.setQueryData(['contentItem', params.uuid], (old) => {
                return {...old, description}
            })
        }
    })

    const updateData = useMutation({
        mutationFn: (data) => {
            if (params.uuid == null) return Promise.reject("No report uuid");
            return updateContentItemDataApi(params.uuid, data)
        },
        onMutate: (data) => {
            queryClient.setQueryData(['contentItem', params.uuid], (old) => {
                return {...old, data}
            })
        }
    })


    if (isLoading) {
        return <div>Loading...</div>
    }


    const data = (!report?.data || Array.isArray(report?.data)) ? {} : report?.data

    return (
        <div key={params.uuid}>
            <div className="flex items-center">
                <div className="flex-1"></div>
                <ShareReportButton report={report}/>

            </div>
            <input
                className="w-full mb-4 bg-transparent text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none"
                ref={h1}
                placeholder={report?.name == "" && "Untitled"}
                onChange={nameOnChange}
                defaultValue={report?.name}
            />
            <ContentEditable
                html={report?.description || ""}
                placeholder={"Type something..."}
                onChange={(e) => updateDescription.mutateAsync(e.target.value)}
                className="p-2 outline-none"
            />

            <AdBreakdown block={data}
                         updateFunction={updateData.mutateAsync}/>


        </div>
    )
}

function ShareReportButton(props) {
    const report = props.report;
    const queryClient = useQueryClient();
    const publish = useMutation({
        mutationFn: () => {
            return publishReport(report.id)
        },
        onSuccess: (v) => {
            queryClient.setQueryData(['contentItem', report.id], (old: any) => {
                return v
            })
        }
    })
    const unpublish = useMutation({
        mutationFn: () => {
            return unpublishReport(report.id)
        },
        onSuccess: (v) => {
            queryClient.setQueryData(['contentItem', report.id], (old: any) => {
                return v
            })
        }
    })

    return <Menu as="div" className={classNames("inline-block text-left relative", props.className)}>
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
                    <button
                        onClick={() => publish.mutate()}
                        className="mt-2 w-full rounded bg-indigo-600 px-2 py-1 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                        {publish.isLoading ? "Publishing..." : "Publish"}
                    </button>
                </div>}
                {report.published && <div className="p-3">
                    <div className="flex items-center">
                        <span className="flex-1 text-sm text-indigo-600"> This report is live <SparklesIcon
                            className="inline-block h-5 w-5 -mt-2"/> </span>
                        <button
                            onClick={() => publish.mutate()}
                            className="border-gray-800 rounded text-gray-800 px-2 py-1 text-xs font-semibold shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                        >Copy link
                        </button>
                    </div>
                    <input
                        type="text"
                        value={environmentConfig.domain + "/" + report.publicKey}
                        className="mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    />

                    <button
                        onClick={() => unpublish.mutate()}
                        className="mt-5 shadow-sm ring-1 ring-inset ring-gray-300 rounded text-gray-800 px-2 py-1 text-xs font-semibold shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                        {unpublish.isLoading ? "Unpublishing..." : "Unpublish"}
                    </button>
                </div>}
            </Menu.Items>

        </Transition>
    </Menu>

}

function AdBreakdown(props) {
    const model = useAdBreakdownModel(props.block, props.updateFunction)
    const modelData = model.modelData
    const {data: modelFields, isLoading} = useQuery({
        queryKey: ["getModelFields", model.getModelName()],
        queryFn: () => getModelFields(model.getModelName())
    });

    const dimensionOptions = (modelFields?.filter(it => it.fieldType === "DIMENSION" && it.visible) || []).map(it => ({
        label: it.name,
        value: it.propertyName
    }))



    const [modalData, setModalData] = useState<any | null>(null)
    const selectedChartType = modelData.selectedChartType || "BAR"

    return <div>
        {modalData && <AdBreakdownSidebar breakdown={modelData.breakdown}
                                          data={modalData}
                                          setData={setModalData}
        />}
        <div className="mt-4 flex items-start">
            <DefaultDropdown options={platformOptions} value={modelData.platform} onChange={model.setPlatform}/>
            <PeriodDropdown value={{period: modelData.period}} onChange={model.setPeriod} className="ml-2"/>
            <DefaultDropdown label="Break down by" options={dimensionOptions || []} value={modelData.breakdown}
                             onChange={model.setBreakdown} className="ml-2"/>
        </div>
        <ParentSize>
            {(parent) => (
                <>
                {selectedChartType == "BAR" && <BarChart
                    model={model}
                    modelFields={modelFields || []}
                    includeThumbnail={model.includeThumbnail()}
                    breakdown={modelData.breakdown}
                    width={parent.width}
                    height={450}
                    parentTop={parent.top}
                    parentLeft={parent.left}
                    openData={setModalData}
                />}
                    {selectedChartType == "LINE" && <LineChart
                        model={model}
                        modelFields={modelFields || []}
                        breakdown={modelData.breakdown}
                        width={parent.width}
                        height={450}
                        parentTop={parent.top}
                        parentLeft={parent.left}
                        openData={setModalData}
                    />}
                </>
            )}
        </ParentSize>
        <div className="border-2 border-gray-200 mt-4 rounded-md overflow-x-auto">
            <AdBreakdownTable model={model} modelFields={modelFields || []}/>
        </div>

    </div>
}

