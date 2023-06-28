import React, {useState} from "react";
import {useQuery} from "@tanstack/react-query";
import {useParams} from "react-router-dom";
import DefaultDropdown from "../../components/DefaultDropdown.tsx";
import {useAdBreakdownModel} from "../../models/adBreakdownModel.tsx";
import {platformOptions} from "../../constants/PlatformOptions.tsx";
import PeriodDropdown from "../../components/PeriodDropdown.tsx";
import {ParentSize} from "@visx/responsive";
import AdBreakdownChart from "../../components/BarChart.tsx";
import {getModelFields, useGetModelFields} from "../../api/datamodel.tsx";
import AdBreakdownSidebar from "../../components/AdBreakdownSidebar.tsx";
import {
    getContentItemByPublicKeyApi, useGetContentItemByPublicKey
} from "../../api/contentItem.tsx";
import {AdBreakdownTable} from "../../components/AdBreakdownTable.tsx";
import {
    ArrowPathIcon,
} from "@heroicons/react/20/solid";
import {AxiosError} from "axios";

export default function PublicReportPage() {
    const params = useParams();
    const {data: report, isLoading, isError, error} = useGetContentItemByPublicKey(params.uuid)

    if (isLoading) {
        return <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 mt-10">
            <ArrowPathIcon className={"animate-spin h-5 w-5 text-gray-500 mx-auto"}/>
        </div>
    }

    if (isError || error) {
        return <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 mt-10">
            <h1 className="text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none">Report
                not found</h1>
        </div>
    }

    const data = (!report?.data || Array.isArray(report?.data)) ? {} : report?.data

    return (
        <div key={params.uuid} className="mx-auto max-w-7xl sm:px-6 lg:px-8 pt-5">
            <h1
                className="w-full mb-4 bg-transparent text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none"
            >{report?.name}</h1>
            <div
                dangerouslySetInnerHTML={{__html: report?.description || ""}}
                className="p-2 outline-none"
            />

            <AdBreakdown block={data}/>
        </div>
    )
}


function AdBreakdown(props) {
    const model = useAdBreakdownModel(props.block, props.updateFunction)
    const modelData = model.modelData
    const {data: modelFields, isLoading, isError} = useGetModelFields(model.getModelName())

    const dimensionOptions = getVisibleDimensionOptions(modelFields)
    const [modalData, setModalData] = useState<any | null>(null)

    return <div>
        {modalData && <AdBreakdownSidebar breakdown={modelData.breakdown}
                                          data={modalData}
                                          setData={setModalData}
        />}
        <div className="mt-4 flex items-start">
            <DefaultDropdown disabled options={platformOptions} value={modelData.platform}
                             onChange={model.setPlatform}/>
            <PeriodDropdown disabled value={{period: modelData.period}} onChange={model.setPeriod} className="ml-2"/>
            <DefaultDropdown disabled label="Break down by" options={dimensionOptions || []} value={modelData.breakdown}
                             onChange={model.setBreakdown} className="ml-2"/>
        </div>
        <div className="border-2 border-gray-200 mt-4 rounded-md">
            <ParentSize>
                {(parent) => (
                    <AdBreakdownChart
                        disabled
                        model={model}
                        modelFields={modelFields || []}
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
        </div>
        <div className="border-2 border-gray-200 mt-4 rounded-md">
            <AdBreakdownTable model={model} modelFields={modelFields || []}/>
        </div>

    </div>
}

function getVisibleDimensionOptions(fields: any[]) {
    return (fields || []).filter(it => it.fieldType === "DIMENSION" && it.visible).map(it => ({
        label: it.name,
        value: it.propertyName
    }))
}
