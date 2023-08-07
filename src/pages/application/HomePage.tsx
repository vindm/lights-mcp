import './Home.css'
import PeriodDropdown from "../../components/PeriodDropdown.tsx";
import {ParentSize} from "@visx/responsive";
import BarChart from "../../components/visualizations/BarChart.tsx";
import LineChart from "../../components/visualizations/LineChart.tsx";
import {useGetModelFields} from "../../api/datamodel.tsx";
import {useAdPlatformBreakdownModel} from "../../hooks/useAdPlatformBreakdownModel.tsx";


function HomePage() {
    const model = useAdPlatformBreakdownModel({})
    const modelValue = model.modelData
    const {data: modelFields} = useGetModelFields(model.getModelName())

    //const [modalData, setModalData] = useState<any | null>(null)
    const selectedChartType = modelValue.selectedChartType || "BAR"
    return (
        <div>
            <h1 className="w-full mb-4 bg-transparent text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl">Home</h1>
            <p className="text-sm text-gray-500">Here you can get a high level overview of all your ad accounts. Create an report to dig more in the details.</p>
            <div className="mt-10 flex items-start">
                <PeriodDropdown value={{period: modelValue.period}} onChange={model.setPeriod} className=""/>
            </div>
            <ParentSize>
                {(parent) => (
                    <>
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
                        />}
                    </>
                )}
            </ParentSize>
        </div>
    )
}

export default HomePage
