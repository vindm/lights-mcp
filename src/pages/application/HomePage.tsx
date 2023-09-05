import './Home.css'
import {ParentSize} from "@visx/responsive";
import BarChart from "../../components/visualizations/BarChart.tsx";
import LineChart from "../../components/visualizations/LineChart.tsx";
import {useGetModelFields} from "../../api/datamodel.tsx";
import {useAdPlatformBreakdownModel} from "../../hooks/useAdPlatformBreakdownModel.tsx";
import DateRangeDropdown from "../../components/DateRangeDropdown.tsx";
import {useWorkspace} from "../../context/session/hooks/useWorkspace.tsx";


function HomePage() {
    const model = useAdPlatformBreakdownModel({})
    const modelValue = model.modelData
    const {data: modelFields} = useGetModelFields(model.getModelName())
    const workspace = useWorkspace()[0]!

    //const [modalData, setModalData] = useState<any | null>(null)
    const selectedChartType = modelValue.selectedChartType || "BAR"
    return (
        <div>
            <h1 className="w-full mb-4 bg-transparent text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl">Home</h1>
            <p className="text-sm text-gray-500">
                Welcome to Superads, simple and powerful ad analytics that helps everyone make better decisions. Get started by creating a report!
            </p>
            <div className="mt-10 flex items-start">
                <DateRangeDropdown onChange={model.setPeriod} value={modelValue.period}/>
            </div>
            <ParentSize>
                {(parent) => (
                    <>
                        {selectedChartType == "BAR" && <BarChart
                            workflowId={workspace.id + "-home"}
                            model={model}
                            modelFields={modelFields || []}
                            width={parent.width}
                            height={450}
                        />}
                        {selectedChartType == "LINE" && <LineChart
                            model={model}
                            width={parent.width}
                            height={450}
                        />}
                    </>
                )}
            </ParentSize>
        </div>
    )
}

export default HomePage
