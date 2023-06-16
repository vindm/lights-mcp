import React, {Fragment, useEffect, useState} from "react";
import ContentEditable, {ContentEditableEvent} from "react-contenteditable";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getReportApi, updateReportDataApi, updateReportInfo, updateReportInfoApi} from "../../api/report.tsx";
import {useParams} from "react-router-dom";
import {useWorkspace} from "../../context/session/hooks/useWorkspace.tsx";
import DefaultDropdown from "../../components/DefaultDropdown.tsx";
import {PlusIcon} from "@heroicons/react/24/outline";
import {Menu, Transition} from "@headlessui/react";
import {classNames} from "../../utils/classNames.tsx";
import {useAdBreakdownModel} from "../../models/adBreakdownModel.tsx";
import {platformOptions} from "../../constants/PlatformOptions.tsx";
import PeriodDropdown from "../../components/PeriodDropdown.tsx";
import MeasurementTags from "../../components/MeasurementTags.tsx";
import {ParentSize} from "@visx/responsive";
import BarChart from "../../components/BarChart.tsx";
import Tooltip from "../../components/Tooltip.tsx";
import {getModelFields, getModelQuery, getModelQueryResult} from "../../api/datamodel.tsx";
import {objectHash} from "../../utils/objectHash.tsx";
import Sidebar from "../../components/Sidebar.tsx";
import AdBreakdownSidebar from "../../components/AdBreakdownSidebar.tsx";

export function loadReport({params}) {
    const uuid = params.uuid;


}

export default function ReportPage() {
    const params = useParams();
    const queryClient = useQueryClient();
    const workspace = useWorkspace()[0];
    const h1 = React.useRef<React.ReactNode>(null);

    const {data: report, isLoading} = useQuery({
        queryKey: ["report", params.uuid],
        queryFn: () => getReportApi(params.uuid)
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
            return updateReportInfoApi(params.uuid, data)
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

    const updateData = useMutation({
        mutationFn: (data) => {
            if (params.uuid == null) return Promise.reject("No report uuid");
            return updateReportDataApi(params.uuid, data)
        },
        onMutate: (data) => {
            queryClient.setQueryData(['report', params.uuid], (old) => {
                console.log("mutate", data, old)
                return {...old, data}
            })
        }
    })

    const addBlock = (block) => {
        updateData.mutateAsync([...(report.data || []), block])
    }


    if (isLoading) {
        return <div>Loading...</div>
    }

    const addContentOptions = [{
        label: "Text block",
        onClick: () => addBlock({type: "TEXT", content: ""})
    }, {
        label: "Ads breakdown",
        onClick: () => addBlock({type: "BREAKDOWN_CHART"})
    }]

    function renderBlock(block, index) {
        if (block.type == "TEXT") {
            return <ContentEditable
                key={index}
                html={block.content}
                placeholder={"Type something..."}
                onChange={(e) => updateData.mutateAsync(report.data.map((b, i) => i == index ? {
                    ...b,
                    content: e.target.value
                } : b))}
                className="p-2"
            />
        } else if (block.type == "BREAKDOWN_CHART") {
            return <AdBreakdown key={index} block={block}
                                updateFunction={(newBlock) => updateData.mutateAsync(report.data.map((b, i) => i == index ? {
                                    ...b,
                                    ...newBlock
                                } : b))}/>
        }

    }


    return (
        <div key={params.uuid}>
            <input
                className="w-full mb-4 bg-transparent text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none"
                ref={h1}
                placeholder={report?.name == "" && "Untitled"}
                onChange={nameOnChange}
                defaultValue={report?.name}
            />
            {(report?.data || []).map((block, index) => renderBlock(block, index))}

            <ContentDropdown className="w-full" items={addContentOptions}/>
        </div>
    )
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
    console.log(model, model.modelData)
    console.log(dimensionOptions, modelData.breakdown)


    const measurementOptions = (modelFields?.filter(it => it.fieldType === "MEASUREMENT" && it.visible) || []).map(it => ({
        label: it.name,
        value: it.propertyName,
        type: it.aggregationType
    })) || []

    const {data: query} = useQuery({
        queryKey: ["getQuery", objectHash(modelData)],
        queryFn: () => getModelQuery(model.compileModel())
    })

    const {data: queryResult} = useQuery({
        queryKey: ["getQueryResult", objectHash(modelData)],
        queryFn: () => getModelQueryResult(model.compileModel())
    })

    const [modalData, setModalData] = useState<any|null>(null)

    return <div>
        <div className="mt-4 flex items-start">
            <DefaultDropdown options={platformOptions} value={modelData.platform} onChange={model.setPlatform}/>
            <PeriodDropdown value={{period: modelData.period}} onChange={model.setPeriod} className="ml-2"/>
            <DefaultDropdown label="Break down by" options={dimensionOptions || []} value={modelData.breakdown}
                             onChange={model.setBreakdown} className="ml-2"/>
        </div>
        <div className="border-2 border-gray-200 mt-4 rounded-md">
            <div className=" p-3 flex items-start p-2m border-b-2 border-gray-200 bg-gray-50">
                <MeasurementTags options={measurementOptions} className="ml-2" value={modelData.measurements}
                                 onChange={model.setMeasurements}/>
            </div>
            <div className="bg-white">

                <ParentSize>
                    {(parent) => (
                        <BarChart data={queryResult && queryResult.slice(0, 10)}
                                  includeThumbnail={model.includeThumbnail()}
                                  breakdown={modelData.breakdown}
                                  measurements={modelData.measurements}
                                  width={parent.width}
                                  height={450}
                                  parentTop={parent.top}
                                  parentLeft={parent.left}
                                  openData={setModalData}


                        />
                    )}
                </ParentSize>
                {query?.query && <Tooltip text={query.query}><a href="#" className="text-indigo-600 mt-5">See sql
                    query</a></Tooltip>}

            </div>
            {modalData && <AdBreakdownSidebar breakdown={modelData.breakdown}
                     data={modalData}
                     setData={setModalData}
            />}
        </div>
    </div>
}

function ContentDropdown(props) {
    const Icon = props.icon || PlusIcon;
    const items = props.items || [];
    const className = props.className || "";
    return (
        <Menu as="div" className={classNames("relative text-left", className)}>
            <Menu.Button
                className="flex h-full w-full items-center rounded-full text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-100">
                <Icon className="h-4 w-4" aria-hidden="true"/>
                <span className="ml-1">Add content</span>
            </Menu.Button>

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
                    className="absolute left-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                    <div className="py-1">
                        {items.map((item) => (
                            <Menu.Item key={item.key}>
                                {({active}) => (
                                    <a
                                        onClick={item.onClick}
                                        className={classNames(
                                            active ? 'bg-gray-100 text-gray-900' : 'text-gray-700',
                                            'block px-4 py-2 text-sm'
                                        )}
                                    >
                                        {item.label}
                                    </a>
                                )}
                            </Menu.Item>)
                        )}
                    </div>
                </Menu.Items>
            </Transition>
        </Menu>
    )
}
