import {scaleBand, scaleLinear, scaleOrdinal} from "@visx/scale";
import {AxisBottom, AxisLeft, AxisRight, TickRendererProps} from "@visx/axis";
import {Group} from "@visx/group";
import {Text} from "@visx/text";
import AdvancedBarGroup from "./AdvancedBarGroup.tsx";
import React, {createContext, useContext, useEffect, useMemo, useRef, useState} from "react";
import {
    AdBreakdownResult,
    getMeasurementOptions, getQueryResultKey,
    useGetModelFields,
    useGetQueryResult, useQueryResultPusher
} from "../../api/datamodel.tsx";
import MetricsTags from "../MetricsTags.tsx";
import {abbrNum} from "../../utils/abbrNum.tsx";
import {ChartLayout} from "./ChartLayout.tsx";
import {AdBreakdownModel, ChartType} from "../../types/AdBreakdownModel.tsx";
import {classNames} from "../../utils/classNames.tsx";
import {motion, AnimatePresence } from "framer-motion"
import {generateAnalogousColors} from "../../utils/generateAnalogousColors.tsx";
import Loader from "../Loader.tsx";

const RADIUS = 5

const BarChartContext = createContext({
    data: [], breakdown: "", xBandwidth: 0, includeThumbnail: false, openData: (data: any) => {
        console.log(data)
    }
});

function drawBar(props: DrawPathProps){
    const {x, y, width, height,  fill} = props;
    const radius = Math.min(props.radius,height)
    const d = `M${x} ${y + radius} 
           A${radius} ${radius} 0 0 1 ${x + radius} ${y} 
           H${x + width - radius} 
           A${radius} ${radius} 0 0 1 ${x + width} ${y + radius} 
           V${y + height} 
           H${x} 
           V${y + radius}`
    return d;
}

function MotionBar(props: DrawPathProps){
    const initialDraw = drawBar({...props, height: 0, y: props.yMax})
    return <motion.path initial={{d: initialDraw, opacity: 1}}
                        animate={{d: drawBar(props), opacity: 1}} fill={props.fill}
                        exit={{d: initialDraw, opacity: 0}}
                        layout
                        transition={{
                            layout: {
                                type: "spring",
                            },
                            duration: 0.4,
                            delay: props.index * 0.012
                        }}
    />
}





type BarChartProps = {
    workspaceId: string,
    model: AdBreakdownModel;
    width: number;
    height: number;
    openData?: (item: any) => void;
    modelFields: any[]
    disabled?: boolean;
};

export default function BarChart(props: BarChartProps) {
    const model = props.model
    const modelData = model.modelData


    const {data: result, isLoading,isSuccess} = useGetQueryResult(model, ChartType.BAR)
    useQueryResultPusher(result?.workflowId, getQueryResultKey(model.modelData, ChartType.BAR))
    const queryResult = result?.result
    const {data: modelFields} = useGetModelFields(model.getModelName())
    const measurementOptions = getMeasurementOptions(modelFields)

    const slicedResult = queryResult && queryResult.slice(0, 8)
    const [data, setData] = useState<any[]|undefined>([])
    const [keys, setKeys] = useState<string[]>([])
    const [loadedBreakdown, setLoadedBreakdown] = useState<string>(modelData.breakdown)

    useEffect(()=>{
        if(queryResult){
            setData((model.postProcessing && slicedResult)? model.postProcessing(slicedResult) : slicedResult)
            setKeys(modelData.vizMeasurements.BAR)
            setLoadedBreakdown(modelData.breakdown)
        }
    }, [queryResult])

    const firstMeasurementName = keys.length <= 2 ? (modelFields || []).find(it => it.propertyName == modelData.vizMeasurements.BAR[0])?.name : ""
    const secondMeasurementName = keys.length == 2 ? (modelFields || []).find(it => it.propertyName == modelData.vizMeasurements.BAR[1])?.name : ""

    const margin = {top: 40, bottom: model.includeThumbnail() ? 120 : 40, left: firstMeasurementName?45:0, right: secondMeasurementName?45: 0};
    console.log("MARGIN", margin)
    function calculateDynamicWidth(){
        const itemSize = (data||[]).length
        const metrics = (keys||[]).length
        return Math.max((metrics*36+20) * itemSize, props.width)
    }
    const dynamicWidth = calculateDynamicWidth()

    const xMax = dynamicWidth - margin.left - margin.right;
    const yMax = props.height - margin.top - margin.bottom;

    const xScale = scaleBand<string>({
        domain: (data || []).map(d => d[loadedBreakdown]), padding: 0.2, range: [0, xMax]
    });

    const space = Math.max((xScale.bandwidth() - 80 * keys.length) / 2, 0   )
    const x1Scale = scaleBand<string>({
        domain: keys, padding: 0.2, range: [space, xScale.bandwidth() - space]
    })

    const yScale = keys.map(k => ({
        [k]: scaleLinear<number>({
            domain: [0, Math.max(...(data || []).map(d => d[k]), 0.001)], range: [yMax, 0]
        })
    })).reduce((acc: any, cur: any) => ({...acc, ...cur}), {});

    const colorScale = scaleOrdinal<string, string>({
        domain: keys, range: generateAnalogousColors("#3535aa", 20)
    });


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
        const format = props.modelFields.filter(it => it.propertyName === key)[0]?.renderFormat;
        if (value == null) {
            return "None"
        }
        if (format == "PERCENTAGE") {
            return abbrNum(roundToDecimal(value*100)) + "%";
        }
        if (format == "USD") {
            return "$" + abbrNum(roundToDecimal(value));
        } else {
            return abbrNum(roundToDecimal(value));
        }
    }

    return <ChartLayout
        currentChart={ChartType.BAR}
        setCurrentChart={model.setChartType.bind(model)}
        chartOptions={measurementOptions && <MetricsTags options={measurementOptions} className="flex-1"
                                                         value={modelData.vizMeasurements?.BAR}
                                                         disabled={props.disabled}
                                                         colorScale={colorScale}
                                                         onChange={model.setVizMeasurements.bind(model, "BAR")}/>}
    >
        <div className="relative" style={{height:`${props.height}px`, width: `${props.width}px`, overflowX: 'scroll', overflowY: 'hidden'}}>
            <LoadingScreen height={props.height} queryResult={result}/>
            {data && <BarChartContext.Provider value={contextValue}>
                <svg width={dynamicWidth} height={props.height} viewBox={`0 0 ${dynamicWidth} ${props.height}`}>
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
                                top={yMax + margin.top} left={margin.left} tickComponent={(props: TickRendererProps)=><XTick {...props}/>}/>
                    <Group top={margin.top} left={margin.left}>
                        <AdvancedBarGroup
                            data={data}
                            keys={keys}
                            height={yMax}
                            x0={d => d[loadedBreakdown]}
                            x0Scale={xScale}
                            x1Scale={x1Scale}
                            yScale={yScale}
                            color={colorScale}
                        >
                            {(barGroups) => barGroups.map((barGroup, barGroupIndex) => (
                                <Group key={`bar-group-${barGroup.index}-${loadedBreakdown}`} left={barGroup.x0}>
                                    <AnimatePresence>
                                        {barGroup.bars.map((bar, barIndex) => {
                                                const index = barGroupIndex*keys.length + barIndex
                                                return <MotionBar x={bar.x} y={bar.y} width={bar.width}
                                                                  index={index}
                                                                 key={`bar-group-${barGroupIndex}-${barIndex}`}
                                                                 height={bar.height} yMax={yMax} radius={5}
                                                                 fill={bar.color}/>
                                        })}
                                    </AnimatePresence>
                                        {barGroup.bars.map((bar) => (
                                            <Text
                                                key={`bar-group-${barGroup.index}-${barGroup.x0}-${bar.key}-b`}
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
                                        ))}
                                </Group>))}
                        </AdvancedBarGroup>
                    </Group>
                </svg>
            </BarChartContext.Provider>}
            {/*query?.query && <Tooltip text={query.query}><a href="#" className="text-indigo-600 mt-5">See sql
                query</a></Tooltip>*/}
        </div>
    </ChartLayout>

}

interface DrawPathProps {
    index: number,
    yMax: number,
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
    fill: string
}



const XTick = (props: TickRendererProps) => {
    const context = useContext(BarChartContext);
    const item = useMemo(() => context.data.find(it => it[context.breakdown] === props.formattedValue), [context.data, context.breakdown, props.formattedValue]);
    const [hoverState, setHoverState] = useState(false);
    const truncatedText = (props.formattedValue || "").length > 15 ? props.formattedValue.substring(0, 15) + "..." : props.formattedValue;
    if (item && context.includeThumbnail) {
        return <g onClick={() => context.openData(item)}>
            <rect fill="#FFF" stroke="rgb(93,91,219)" strokeWidth="2"
                  x={props.x - 36} y={props.y - 1}
                  width="72"
                  height="72"
                  rx="6" ry="6"
                  className={classNames("imageBorder", hoverState ? "opacity-100" : "opacity-30")}
            />
            <image width={64} height={64} x={props.x - 32} y={props.y + 3} href={item["thumbnailUrl"]}
                   clip-path="inset(0% round 4px)"
                   className="cursor-pointer" onClick={() => context.openData(item)}
                   onMouseEnter={() => setHoverState(true)} onMouseLeave={() => setHoverState(false)}/>
            <text {...props} className="xs" y={props.y + 85} width={context.xBandwidth}>{truncatedText}</text>
        </g>
    } else {
        return <g>
            <text {...props} y={props.y} width={context.xBandwidth}>{truncatedText}</text>
        </g>
    }
}

function roundToDecimal(num) {
    return Math.round((num + Number.EPSILON) * 100) / 100
}

type LoadingScreenProps = {
    show: boolean,
    height: number,
    queryResult: AdBreakdownResult|undefined
}
function LoadingScreen(props: LoadingScreenProps) {
    const {queryResult} = props
    const {adsMetaCompleted, adsMetaPercentage, status } = queryResult ||{}
    const statusText = parseToNaturalLanguage(status||"")
    const statusPercentage = (adsMetaPercentage == undefined || adsMetaPercentage == 1 )? "" : `${Math.round((adsMetaPercentage||0)*100)} %`

    return <AnimatePresence>
        {!adsMetaCompleted && <motion.div
            className="bg-white bg-opacity-60 opacity-0 absolute left-0 right-0 top-0 bottom-0"
            transition={{
                layout: {
                    type: "spring",
                },
                duration: 0.5,
            }}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
        >
            <div className="absolute h-10 w-full m-auto left-0 right-0"
                 style={{height: `${props.height}px`, marginTop: `${props.height / 3}px`}}>
                <Loader/>
                <div className="text-sm text-center mt-2 ">{statusText} </div>
                <div className="text-xs text-center">{statusPercentage}</div>
            </div>
        </motion.div>}
    </AnimatePresence>
}

function parseToNaturalLanguage(s: string) {
    // Split by underscore
    const words = s.split('_');

    // Convert to title case
    const titleCased = words.map((word: string, index: number) => {
        if(index ==0) {
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        }
        return word.toLowerCase()
    }).join(' ');

    // Check for certain keywords to add ellipsis or other punctuation
    if (titleCased.includes("Fetching")) {
        return titleCased + "...";
    } else if (titleCased.includes("Completed")) {
        return titleCased;
    } else {
        return titleCased;
    }
}