import {scaleBand, scaleLinear, scaleOrdinal} from "@visx/scale";
import {AxisBottom, AxisLeft, AxisRight} from "@visx/axis";
import {Group} from "@visx/group";
import {Text} from "@visx/text";
import AdvancedBarGroup from "./AdvancedBarGroup.tsx";
import {createContext, useContext} from "react";

const BarChartContext = createContext({data: [], breakdown: "", xBandwidth: 0, includeThumbnail: false});

export default function BarChart(props) {
    const {data} = props;

    if(!data){
        return <svg width={props.width} height={props.height}></svg>
    }
    const margin = {top: 40, bottom: props.includeThumbnail?90:40, left: 60, right: 60};
    const xMax = props.width - margin.left - margin.right;
    const yMax = props.height - margin.top - margin.bottom;

    const xScale = scaleBand<string>({
        domain: data.map(d => d[props.breakdown]),
        padding: 0.2,
        range: [0, xMax]
    });

    const keys = props.measurements.map(it=>it.value);
    const x1Scale = scaleBand<string>({
        domain: keys,
        padding: 0.1,
        range: [0, xScale.bandwidth()]
    })

    const yScale = keys.map(k => ({
        [k]: scaleLinear<number>({
            domain: [0, Math.max(...data.map(d => d[k]))],
            range: [yMax, 0]
        })
    })).reduce((acc, cur) => ({...acc, ...cur}), {});

    const colorScale = scaleOrdinal<string, string>({
        domain: keys,
        range: ["rgb(93,91,219)", "#5bd7db", "#db9b5b", "#d9db5b", "#db5bd9" ]
    });

    const firstMeasurementName = keys.length >= 0 && props.measurements[0].label;
    const secondMeasurementName = keys.length ==2  && props.measurements[1].label


    return <BarChartContext.Provider value={{data: data, breakdown: props.breakdown, xBandwidth: xScale.bandwidth(), includeThumbnail: props.includeThumbnail}} ><svg width={props.width} height={props.height}>
        {[1,2].indexOf(keys.length) != -1 && <AxisLeft scale={yScale[keys[0]]} top={margin.top} left={margin.left} label={firstMeasurementName}/>}
        {keys.length == 2 && <AxisRight scale={yScale[keys[1]]} top={margin.top} left={margin.left+xMax} label={secondMeasurementName}/>}
        <AxisBottom scale={xScale} top={yMax + margin.top} left={margin.left}  tickComponent={XTick}/>
        <Group top={margin.top} left={margin.left}>
            <AdvancedBarGroup
                data={data}
                keys={keys}
                height={yMax}
                x0={d => d[props.breakdown]}
                x0Scale={xScale}
                x1Scale={x1Scale}
                yScale={yScale}
                color={colorScale}
            >
                {(barGroups) =>
                    barGroups.map((barGroup) => (
                        <Group key={`bar-group-${barGroup.index}-${barGroup.x0}`} left={barGroup.x0}>
                            {barGroup.bars.map((bar) => (
                                <rect
                                    key={`bar-group-bar-${barGroup.index}-${bar.index}-${bar.value}-${bar.key}`}
                                    x={bar.x}
                                    y={bar.y}
                                    width={bar.width}
                                    height={bar.height}
                                    fill={bar.color}
                                    rx={4}
                                    onClick={(events) => {
                                        if (!events) return;
                                        alert(JSON.stringify(bar));
                                    }}
                                />
                            ))}
                        </Group>
                    ))
                }
            </AdvancedBarGroup>
        </Group>
    </svg>
    </BarChartContext.Provider>
}

const XTick = (props) => {
    const context = useContext(BarChartContext);
    console.log(context)
    const item = context.data.find(it=>it[context.breakdown] == props.formattedValue);

    const truncatedText = (props.formattedValue||"").length > 15 ? props.formattedValue.substring(0, 15) + "..." : props.formattedValue;
    if(context.includeThumbnail) {
        return <g>
            <image width={50} height={50} x={props.x - 25} y={props.y} href={item.thumbnailUrl} className="hover"/>
            <text {...props} y={props.y + 60} width={context.xBandwidth}>{truncatedText}</text>
        </g>
    }else{
        return <g>
            <text {...props} y={props.y} width={context.xBandwidth}>{truncatedText}</text>
        </g>
    }
}