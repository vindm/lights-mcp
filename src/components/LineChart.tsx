import {scaleLinear, scaleOrdinal} from "@visx/scale";
import {useTooltip, useTooltipInPortal, TooltipWithBounds} from '@visx/tooltip';
import {localPoint} from '@visx/event';
import {AxisBottom, AxisLeft, AxisRight} from "@visx/axis";
import {bisector} from "d3-array"
import {timeFormat} from 'd3-time-format';
import {Group} from "@visx/group";
import {Text} from "@visx/text";
import React, {createContext, useContext, useMemo, useState} from "react";
import {useQuery} from "@tanstack/react-query";
import {objectHash} from "../utils/objectHash.tsx";
import {getModelFields, getModelQueryResult} from "../api/datamodel.tsx";
import {abbrNum} from "../utils/abbrNum.tsx";
import {ArrowPathIcon} from "@heroicons/react/20/solid";
import {ChartLayout} from "./ChartLayout.tsx";
import {Bar, Circle, LinePath} from "@visx/shape";
import DefaultDropdown from "./DefaultDropdown.tsx";
import {curveCardinal} from "@visx/curve";
import {voronoi, VoronoiPolygon} from "@visx/voronoi";

const BarChartContext = createContext({
    data: [],
    breakdown: "",
    xBandwidth: 0,
    includeThumbnail: false,
    openData: (data) => {
        console.log(data)
    }
});

export default function LineChart(props) {
    const model = props.model
    const modelData = model.modelData


    const {data: queryResult} = useQuery({
        queryKey: ["getQueryResult", objectHash(modelData)],
        queryFn: () => getModelQueryResult(model.compileForViz("LINE"))
    })

    const {data: modelFields, isLoading} = useQuery({
        queryKey: ["getModelFields", model.getModelName()],
        queryFn: () => getModelFields(model.getModelName())
    });

    // extract data for the three first keys
    const allKeys = [...new Set((queryResult || []).map(d => d[modelData.breakdown]))]
    const keys = allKeys.slice(0, 8)
    const data = (queryResult || []).filter(d => keys.includes(d[modelData.breakdown]))

    const measurement = modelData.vizAttributes.LINE[0]
    const series = keys.map(k => {
        const value = data.filter(d => d[modelData.breakdown] === k)[0]
        let d = data.filter(d => d[modelData.breakdown] === k)
            .map(d => ({x: d.dateStart, y: d[measurement]}))
        d.sort((a, b) => a.x - b.x)
        return {key: k, thumbnailDataUrl: value.thumbnailDataUrl, data: d}
    })


    const measurementOptions = (modelFields?.filter(it => it.fieldType === "MEASUREMENT" && it.visible) || []).map(it => ({
        label: it.name,
        value: it.propertyName,
    })) || []

    const margin = {top: 40, bottom: props.includeThumbnail ? 90 : 40, left: 60, right: 60};
    const xMax = props.width - margin.left - margin.right;
    const yMax = props.height - margin.top - margin.bottom;

    const xScale = scaleLinear<number>({
        domain: [Math.min(...(data || []).map(d => d.dateStart)), Math.max(...(data || []).map(d => d.dateStart))],
        range: [0, xMax]
    });

    const yScale = scaleLinear<number>({
        domain: [0, Math.max(...(data || []).map(d => d[measurement]))],
        range: [yMax, 0]
    })

    const colorScale = scaleOrdinal<string, string>({
        domain: keys,
        range: ["rgb(93,91,219)", "#5bd7db", "#db9b5b", "#d9db5b", "#db5bd9"]
    });


    const firstMeasurementName = keys.length >= 0 && (modelFields || []).find(it => it.propertyName == measurement)?.name

    const contextValue = {
        data: data,
        breakdown: modelData.breakdown,
        includeThumbnail: props.includeThumbnail,
        openData: props.openData
    }

    function getLabel({key, value}) {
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

    const {
        tooltipData,
        tooltipLeft,
        color,
        tooltipTop,
        tooltipOpen,
        showTooltip,
        hideTooltip,
    } = useTooltip();

    // If you don't want to use a Portal, simply replace `TooltipInPortal` below with
    // `Tooltip` or `TooltipWithBounds` and remove `containerRef`
    const {containerRef, TooltipInPortal, containerBounds} = useTooltipInPortal({
        // use TooltipWithBounds
        detectBounds: true,
        // when tooltip containers are scrolled, this will correctly update the Tooltip position
        scroll: true,
    })

    const voronoiLayout = useMemo(
        () =>
            voronoi<any>({
                x: (d) => xScale(d.dateStart) ?? 0,
                y: (d) => yScale(d[measurement]) ?? 0,
                width: props.width - margin.left - margin.right,
                height: props.height - margin.top - margin.bottom,
            })(data),
        [props.width, props.height, xScale, yScale],
    );

    const handleMouseOver = (event) => {

        console.log(event.target, event.target.ownerSVGElement);
        let point = localPoint(event.target.ownerSVGElement, event);
        const neighborRadius = 50;
        const closest = voronoiLayout.find(point.x - margin.left, point.y - margin.top, neighborRadius);
        if (closest) {
            console.log("CLOSEST", point, closest)
            showTooltip({
                tooltipLeft: xScale((closest.data.dateStart)),
                tooltipTop: yScale((closest.data[measurement])),
                tooltipData: closest.data,
            });
        } else {
            console.log("not closest");
        }

        //const coords = {x: point.x, y: point.y};


        /*
        showTooltip({
            tooltipLeft: coords.x,
            tooltipTop: coords.y,
            tooltipData: {...nearestDatum, key: datum.key, thumbnail: datum.thumbnailDataUrl, color: colorScale(datum.key)},
        });
         */
    };

    console.log("TOOLTIP DATA", tooltipData);

    return <ChartLayout
        currentChart="LINE"
        setCurrentChart={model.setChartType.bind(model)}
        chartOptions={
            <div className="flex-1">
                <DefaultDropdown options={measurementOptions} value={modelData.vizAttributes?.LINE[0]}
                                 onChange={(v) => {
                                     model.setVizAttributes("LINE", [v])
                                 }}/>
            </div>
        }

    >
        <>
            {!queryResult && <div className="flex items-center justify-center" style={{height: `${props.height}px`}}>
                <ArrowPathIcon className="h-10 w-10 animate-spin text-gray-300"/>


            </div>}
            {queryResult && <BarChartContext.Provider value={contextValue}>

                <svg ref={containerRef} width={props.width} height={props.height}>
                    <AxisLeft scale={yScale} top={margin.top} left={margin.left}/>
                    <Text x={margin.left} y={margin.top - 15} textAnchor="middle" verticalAnchor="end"
                          className="text-gray-500 text-xs">{firstMeasurementName}</Text>
                    <AxisBottom scale={xScale} top={yMax + margin.top} left={margin.left}
                                tickFormat={(v: number, i: number) => {
                                    return timeFormat('%b %d')(new Date(v))
                                }}/>
                    <Group top={margin.top} left={margin.left}>
                        {series.map((s: any, i: number) => (
                            <LinePath key={s.key + ':' + i} stroke={colorScale(s.key)}
                                      strokeWidth={2}
                                      data={s.data}
                                      x={(d: any) => {
                                          return xScale(d.x) ?? 0
                                      }}
                                      y={(d: any) => yScale(d.y) ?? 0}/>
                        ))}
                        {tooltipOpen && <circle
                            cx={xScale(tooltipData?.x)}
                            cy={yScale(tooltipData?.y)}
                            r={6}
                            stroke={tooltipData?.color}
                            strokeWidth={3}
                            fill="white"
                            /* styling props */
                        />}

                        {data.map((point, i) => {
                            const selected = objectHash(tooltipData) == objectHash(point);
                            return <Circle
                                key={`point-${point}-${i}`}
                                className="dot"
                                cx={xScale(point.dateStart)}
                                cy={yScale(point[measurement])}
                                r={selected ? 6 : 2}
                                fill={selected ? 'white' : colorScale(point[modelData.breakdown])}
                                stroke={colorScale(point[modelData.breakdown])}
                                strokeWidth={3}
                            />
                        })}
                        {/*voronoiLayout
                            .polygons()
                            .map((polygon, i) => (
                                <VoronoiPolygon
                                    key={`polygon-${i}`}
                                    polygon={polygon}

                                    fill="gray"
                                    stroke="black"
                                    strokeWidth={1}
                                    strokeOpacity={0.2}
                                    fillOpacity={tooltipData === polygon.data ? 0.5 : 0}
                                />
                            ))*/}
                    </Group>
                    <Bar
                        x={0}
                        y={0}
                        width={props.width}
                        height={props.height}
                        fill="transparent"
                        rx={14}
                        onMouseMove={handleMouseOver}
                        onMouseLeave={() => hideTooltip()}
                    />

                    {tooltipOpen && (
                        <TooltipInPortal
                            // set this to random so it correctly updates with parent bounds
                            key={Math.random()}
                            left={margin.left + tooltipLeft!}
                            top={margin.top + tooltipTop!}
                        >
                            <img src={tooltipData?.thumbnailDataUrl} className="w-15 h-15 object-cover"/>
                            <b>{tooltipData[modelData.breakdown]}</b><br/>
                            Date: {timeFormat('%b %d')(new Date(tooltipData.dateStart))}<br/>
                            {firstMeasurementName}: {getLabel({key: measurement, value: tooltipData[measurement]})}
                        </TooltipInPortal>
                    )}
                </svg>
                <div className="flex gap-1 p-2 justify-center">
                    {keys.map(k => {
                        const firstValue = data.find(d => d[modelData.breakdown] === k)
                        return <div className="border-2 border-solid relative rounded-md" style={{borderColor: colorScale(k)}}>
                            <img src={firstValue?.thumbnailDataUrl} className="h-10 w-10 m-1 rounded-md"/>
                        </div>
                    })}
                </div>
            </BarChartContext.Provider>}
            {/*query?.query && <Tooltip text={query.query}><a href="#" className="text-indigo-600 mt-5">See sql
                query</a></Tooltip>*/}
        </>
    </ChartLayout>

}
