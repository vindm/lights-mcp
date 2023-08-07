import {scaleBand, scaleLinear, scaleOrdinal} from "@visx/scale";
import {AxisBottom, AxisLeft, AxisRight} from "@visx/axis";
import {Group} from "@visx/group";
import {Text} from "@visx/text";
import AdvancedBarGroup from "./AdvancedBarGroup.tsx";
import {createContext, useContext, useState, useEffect} from "react";
import {useGetModelFields, useGetQueryResult} from "../../api/datamodel.tsx";
import MeasurementTags from "../MeasurementTags.tsx";
import {abbrNum} from "../../utils/abbrNum.tsx";
import {ArrowPathIcon} from "@heroicons/react/20/solid";
import {ChartLayout} from "./ChartLayout.tsx";
import {ChartType} from "../../types/AdBreakdownModel.tsx";
import {classNames} from "../../utils/classNames.tsx";
import { useSpring, animated } from "react-spring";

const RADIUS = 5

const BarChartContext = createContext({
    data: [], breakdown: "", xBandwidth: 0, includeThumbnail: false, openData: (data: any) => {
        console.log(data)
    }
});

const AnimatedBar = animated(function Bar(props: DrawPathProps){
    const {x, y, width, height, radius, fill} = props;
    const d = `M${x} ${y+radius} 
           A${radius} ${radius} 0 0 1 ${x+radius} ${y} 
           H${x+width-radius} 
           A${radius} ${radius} 0 0 1 ${x+width} ${y+radius} 
           V${y+height} 
           H${x} 
           V${y+radius}`

    return <path d={d} fill={fill} />
})

function SelfAnimatedBar(props: DrawPathProps){
    const [init, setInit] = useState(false);
    useEffect(()=>{
        setInit(true)
    }, [])
    const { scale } = useSpring({
        from: { scale: 0 },
        to: { scale: init?1:0}
    });
    return <AnimatedBar {...props} y={scale.to(v=>props.y*v +(1-v)*props.yMax)}  height={scale.to(v=>v*props.height)}  />
}

type BarChartProps = {
    model: any;
    width: number;
    height: number;
    openData?: (item: any) => void;
    modelFields: any[]
    disabled?: boolean;
};

export default function BarChart(props: BarChartProps) {
    const model = props.model
    const modelData = model.modelData


    const {data: queryResult, isSuccess} = useGetQueryResult(model, ChartType.BAR)
    const {data: modelFields} = useGetModelFields(model.getModelName())
    const slicedResult = queryResult && queryResult.slice(0, 8)
    const data = model.postProcessing? model.postProcessing(slicedResult) : slicedResult


    const measurementOptions = (modelFields?.filter(it => it.fieldType === "MEASUREMENT" && it.visible) || [])
        .map(it => ({
            label: it.name, value: it.propertyName, type: it.aggregationType
        })) || []

    const margin = {top: 40, bottom: model.includeThumbnail() ? 90 : 40, left: 60, right: 60};
    const xMax = props.width - margin.left - margin.right;
    const yMax = props.height - margin.top - margin.bottom;

    const xScale = scaleBand<string>({
        domain: (data || []).map(d => d[modelData.breakdown]), padding: 0.2, range: [0, xMax]
    });

    const keys: string[] = modelData.vizMeasurements.BAR
    const space = Math.max((xScale.bandwidth()-40*keys.length)/2, 0)
    const x1Scale = scaleBand<string>({
        domain: keys, padding: 0.2, range: [space, xScale.bandwidth()-space]
    })

    const yScale = keys.map(k => ({
        [k]: scaleLinear<number>({
            domain: [0, Math.max(...(data || []).map(d => d[k]), 1)], range: [yMax, 0]
        })
    })).reduce((acc: any, cur: any) => ({...acc, ...cur}), {});

    const colorScale = scaleOrdinal<string, string>({
        domain: keys, range: ["rgb(93,91,219)", "#5bd7db", "#db9b5b", "#d9db5b", "#db5bd9"]
    });

    const firstMeasurementName = keys.length >= 0 ? (modelFields || []).find(it => it.propertyName == modelData.vizMeasurements.BAR[0])?.name:""
    const secondMeasurementName = keys.length == 2 ? (modelFields || []).find(it => it.propertyName == modelData.vizMeasurements.BAR[1])?.name: ""

    const axisTickFormat = (propertyName: string, value: any) => {
        const renderFormat = (modelFields || []).find(it => it.propertyName == propertyName)?.renderFormat
        if (renderFormat == "USD") {
            return "$" + abbrNum(value);
        } else {
            return abbrNum(value);
        }
    }

    const contextValue = {
        data: data,
        breakdown: modelData.breakdown,
        xBandwidth: xScale.bandwidth(),
        includeThumbnail: model.includeThumbnail(),
        openData: props.openData
    }


    function getLabelForBar(bar: any) {
        const {key, value} = bar;
        const format = props.modelFields.filter(it => it.propertyName === key)[0].renderFormat;
        if (value == null) {
            return "None"
        }
        if (format == "USD") {
            return "$" + abbrNum(value);
        } else {
            return abbrNum(value);
        }
    }

    const { scale } = useSpring({
        from: { scale: 0 },
        to: { scale: isSuccess?1:0}
    });


    return <ChartLayout
        currentChart={ChartType.BAR}
        setCurrentChart={model.setChartType.bind(model)}
        chartOptions={<MeasurementTags options={measurementOptions} className="flex-1"
                                       value={modelData.vizMeasurements?.BAR}
                                       disabled={props.disabled}
                                       colorScale={colorScale}
                                       onChange={model.setVizMeasurements.bind(model, "BAR")}/>}
    >
        <>
            {!data && <div className="flex items-center justify-center" style={{height: `${props.height}px`}}>
                <ArrowPathIcon className="h-10 w-10 animate-spin text-gray-300"/>


            </div>}
            {data && <BarChartContext.Provider value={contextValue}>
                <svg width={props.width} height={props.height}>
                    {[1, 2].indexOf(keys.length) != -1 && <>
                        <AxisLeft scale={yScale[keys[0]]} top={margin.top} left={margin.left}
                                  stroke="#ccc"
                                  tickLineProps={{stroke: "#ccc"}}
                                  labelProps={{fill: "#ccc"}}
                                  tickLabelProps={{fill: "#6F6F6F", fontFamily: 'Inter, sans-serif'}}
                                  tickFormat={(v) => axisTickFormat(modelData.vizMeasurements.BAR[0], v)}/>
                        <Text x={margin.left} y={margin.top - 15} textAnchor="middle" verticalAnchor="end"
                              className="text-xs">{firstMeasurementName}</Text>
                    </>}
                    {keys.length == 2 && <>
                        <AxisRight scale={yScale[keys[1]]} top={margin.top} left={margin.left + xMax}
                                   stroke="#ccc"
                                   tickLineProps={{stroke: "#ccc"}}
                                   labelProps={{fill: "#ccc"}}
                                   tickLabelProps={{fill: "#6F6F6F", fontFamily: 'Inter, sans-serif'}}
                                   tickFormat={(v) => axisTickFormat(modelData.vizMeasurements.BAR[1], v)}
                        />
                        <Text x={margin.left + xMax} y={margin.top - 15} textAnchor="middle" verticalAnchor="end"
                              className="text-xs">{secondMeasurementName}</Text>
                    </>}
                    <AxisBottom scale={xScale}
                                stroke="#ccc"
                                tickLineProps={{stroke: "#ccc"}}
                                labelProps={{fill: "#ccc"}}
                                tickLabelProps={{fontFamily: 'Inter, sans-serif'}}
                                top={yMax + margin.top} left={margin.left} tickComponent={XTick}/>
                    <Group top={margin.top} left={margin.left}>
                        <AdvancedBarGroup
                            data={data}
                            keys={keys}
                            height={yMax}
                            x0={d => d[modelData.breakdown]}
                            x0Scale={xScale}
                            x1Scale={x1Scale}
                            yScale={yScale}
                            color={colorScale}
                        >
                            {(barGroups) => barGroups.map((barGroup) => (
                                <Group key={`bar-group-${barGroup.index}-${barGroup.x0}`} left={barGroup.x0}>
                                    {barGroup.bars.map((bar) => (<>
                                            <SelfAnimatedBar x={bar.x} y={bar.y} width={bar.width} height={bar.height} yMax={yMax} radius={5} fill={bar.color}/>
                                            <Text
                                                x={bar.x + bar.width / 2}
                                                y={bar.y}
                                                fill="#6F6F6F"
                                                fontSize={12}
                                                dy={"-.5em"}
                                                width={bar.width}
                                                textAnchor="middle"
                                            >
                                                {getLabelForBar(bar)}
                                            </Text>
                                        </>

                                    ))}
                                </Group>))}
                        </AdvancedBarGroup>
                    </Group>
                </svg>
            </BarChartContext.Provider>}
            {/*query?.query && <Tooltip text={query.query}><a href="#" className="text-indigo-600 mt-5">See sql
                query</a></Tooltip>*/}
        </>
    </ChartLayout>

}

interface DrawPathProps {
    yMax: number,
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
    fill: string
}



interface XTickProps {
    x: number;
    y: number;
    formattedValue: string;
}

const XTick = (props: XTickProps) => {
    const context = useContext(BarChartContext);
    const item = context.data.find(it => it[context.breakdown] == props.formattedValue);

    const [hoverState, setHoverState] = useState(false);

    const truncatedText = (props.formattedValue || "").length > 15 ? props.formattedValue.substring(0, 15) + "..." : props.formattedValue;
    if (item && context.includeThumbnail) {
        return <g onClick={() => context.openData(item)}>
            <rect fill="#FFF" stroke="rgb(93,91,219)" stroke-width="2" width="52"
                  x={props.x - 26} y={props.y - 1}
                  height="52" rx="6" ry="6" className={classNames("imageBorder", hoverState ? "opacity-100" : "opacity-30")}></rect>
            <image width={44} height={44} x={props.x - 22} y={props.y + 3} href={item["thumbnailDataUrl"]}
                   className="cursor-pointer" onClick={() => context.openData(item)}
                   onMouseEnter={() => setHoverState(true)} onMouseLeave={() => setHoverState(false)}/>
            <text {...props} y={props.y + 60} width={context.xBandwidth}>{truncatedText}</text>
        </g>
    } else {
        return <g>
            <text {...props} y={props.y} width={context.xBandwidth}>{truncatedText}</text>
        </g>
    }
}