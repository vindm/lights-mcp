import {scaleBand, scaleLinear, scaleOrdinal} from "@visx/scale";
import {AxisBottom, AxisLeft, AxisRight, TickRendererProps} from "@visx/axis";
import {Group} from "@visx/group";
import {Text} from "@visx/text";
import AdvancedBarGroup from "./AdvancedBarGroup.tsx";
import {createContext, useContext, useEffect, useMemo, useState} from "react";
import {
    getMeasurementOptions,
    useGetMeasurementOptions,
    useGetModelFields,
    useGetQueryResult
} from "../../api/datamodel.tsx";
import MeasurementTags from "../MeasurementTags.tsx";
import {abbrNum} from "../../utils/abbrNum.tsx";
import {ArrowPathIcon} from "@heroicons/react/20/solid";
import {ChartLayout} from "./ChartLayout.tsx";
import {AdBreakdownModel, ChartType} from "../../types/AdBreakdownModel.tsx";
import {classNames} from "../../utils/classNames.tsx";
import {animated, useSpring} from "react-spring";
import {generateAnalogousColors} from "../../utils/generateAnalogousColors.tsx";

const RADIUS = 5

const BarChartContext = createContext({
    data: [], breakdown: "", xBandwidth: 0, includeThumbnail: false, openData: (data: any) => {
        console.log(data)
    }
});

const AnimatedBar = animated(function Bar(props: DrawPathProps) {
    const {x, y, width, height, radius, fill} = props;
    const d = `M${x} ${y + radius} 
           A${radius} ${radius} 0 0 1 ${x + radius} ${y} 
           H${x + width - radius} 
           A${radius} ${radius} 0 0 1 ${x + width} ${y + radius} 
           V${y + height} 
           H${x} 
           V${y + radius}`

    return <path d={d} fill={fill}/>
})

function SelfAnimatedBar(props: DrawPathProps) {
    const [init, setInit] = useState(false);
    useEffect(() => {
        setInit(true)
    }, [])
    //const [isPresent, safeToRemove] = usePresence()
    const {scale} = useSpring({
        from: {scale: 0},
        to: {scale: init /*&& isPresent*/ ? 1 : 0}
    });
    const {x} = useSpring({
        to: {x: props.x}
    });
    /*
    useEffect(() => {
        !isPresent && setTimeout(safeToRemove, 1000)
    }, [isPresent])
     */
    return <AnimatedBar {...props}
                        x={x}
                        y={scale.to(v => props.y * v + (1 - v) * props.yMax)}
                        height={scale.to(v => v * props.height)}/>
}

type BarChartProps = {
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


    const {data: queryResult, isLoading,isSuccess} = useGetQueryResult(model, ChartType.BAR)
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



    const margin = {top: 40, bottom: model.includeThumbnail() ? 120 : 40, left: 45, right: 45};
    const xMax = props.width - margin.left - margin.right;
    const yMax = props.height - margin.top - margin.bottom;

    const xScale = scaleBand<string>({
        domain: (data || []).map(d => d[loadedBreakdown]), padding: 0.1, range: [0, xMax]
    });

    const space = Math.max((xScale.bandwidth() - 80 * keys.length) / 2, 0)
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





    const firstMeasurementName = keys.length >= 0 ? (modelFields || []).find(it => it.propertyName == modelData.vizMeasurements.BAR[0])?.name : ""
    const secondMeasurementName = keys.length == 2 ? (modelFields || []).find(it => it.propertyName == modelData.vizMeasurements.BAR[1])?.name : ""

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
        chartOptions={measurementOptions && <MeasurementTags options={measurementOptions} className="flex-1"
                                       value={modelData.vizMeasurements?.BAR}
                                       disabled={props.disabled}
                                       colorScale={colorScale}
                                       onChange={model.setVizMeasurements.bind(model, "BAR")}/>}
    >
        <div className="relative" style={{minHeight:`${props.height}px`}}>
            {isLoading && <div className="bg-white bg-opacity-40 absolute left-0 right-0 top-0 bottom-0">
                <div className="absolute h-10 w-10 m-auto left-0 right-0" style={{height: `${props.height}px`, marginTop: `${props.height/3}px`}}>
                <ArrowPathIcon className="h-10 w-10 animate-spin text-gray-300"/>
                </div>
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
                            {(barGroups) => barGroups.map((barGroup) => (
                                <Group key={`bar-group-${barGroup.index}-${barGroup.x0}-${loadedBreakdown}`} left={barGroup.x0}>
                                        {barGroup.bars.map((bar) => (
                                                <SelfAnimatedBar x={bar.x} y={bar.y} width={bar.width}
                                                                 key={`bar-group-${barGroup.index}-${barGroup.x0}-${bar.key}-a`}
                                                                 height={bar.height} yMax={yMax} radius={5}
                                                                 fill={bar.color}/>
                                        ))}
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
            <image width={64} height={64} x={props.x - 32} y={props.y + 3} href={item["thumbnailDataUrl"]}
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