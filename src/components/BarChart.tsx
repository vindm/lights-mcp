import {scaleBand, scaleLinear, scaleOrdinal} from "@visx/scale";
import {AxisBottom, AxisLeft, AxisRight} from "@visx/axis";
import {Group} from "@visx/group";
import AdvancedBarGroup from "./AdvancedBarGroup.tsx";

export default function BarChart(props) {
    const {data} = props;
    console.log(props)
    const margin = {top: 40, bottom: 40, left: 60, right: 60};
    const xMax = props.width - margin.left - margin.right;
    const yMax = props.height - margin.top - margin.bottom;
    console.log(xMax, yMax)

    const xScale = scaleBand<string>({
        domain: data.map(d => d[props.breakdown]),
        padding: 0.2,
        range: [0, xMax]
    });

    const keys = ['spend', 'clicks'];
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
        range: ["rgb(93,91,219)", "#5bd7db"]
    });


    return <svg width={props.width} height={props.height}>
        <rect x={0} y={0} width={props.width} height={props.height} fill="#f3f3f3" rx={2}/>
        <AxisLeft scale={yScale['spend']} top={margin.top} left={margin.left} label={'spend'}/>
        <AxisRight scale={yScale['clicks']} top={margin.top} left={margin.left+xMax} label={'cost'}/>
        <AxisBottom scale={xScale} top={yMax + margin.top} left={margin.left} label={props.breakdown}/>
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
                                    onClick={() => {
                                        if (!events) return;
                                        const {key, value} = bar;
                                        alert(JSON.stringify({key, value}));
                                    }}
                                />
                            ))}
                        </Group>
                    ))
                }
            </AdvancedBarGroup>
        </Group>
    </svg>
}