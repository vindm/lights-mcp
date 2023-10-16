'use client'
import {useGetModelFields} from "#/src/api/datamodel";
import {useAdPlatformBreakdownModel} from "../../hooks/useAdPlatformBreakdownModel";
import {useWorkspace} from "../../context/session/hooks/useWorkspace";


function Page() {
    const model = useAdPlatformBreakdownModel({})
    const modelValue = model.modelData
    const {data: modelFields} = useGetModelFields(model.getModelName())
    const workspace = useWorkspace()[0]!

    //const [modalData, setModalData] = useState<any | null>(null)
    const selectedChartType = modelValue.selectedChartType || "BAR"
    return (
        <div className={"h-screen"}>
            <h1 className="w-full mb-4 bg-transparent text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl">Home</h1>
            <p className="text-sm text-gray-500">
                Welcome to Superads, simple and powerful ad analytics that helps everyone make better decisions. Get
                started by creating a report!
            </p>


        </div>
    )
}

export default Page
