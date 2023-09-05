/*
    This file translates a graphical representation of the ad breakdown into a BI query.
 */

import {DatePeriod, getDatePeriodsValue} from "../constants/DatePeriodsValues.tsx";
import {useEffect, useMemo, useState} from "react";
import {FieldQuery} from "./FieldQuery.tsx";
import {CalendarDate, getLocalTimeZone, today} from "@internationalized/date";

export enum ChartType {
    BAR = "BAR",
    LINE = "LINE",
    TABLE = "TABLE"
}

export enum Platform {
    ALL = "ALL",
    META = "META",
    TIKTOK = "TIKTOK"
}


export interface AdBreakdownModelValue {
    selectedChartType: ChartType,
    platform: Platform,
    period: any,
    breakdown: string,
    sort: { field: string, direction: string }[],
    filters: any,
    measurements: any,
    vizMeasurements: {
        [key: string]: string[]
    }
    vizAttributes: {
        [key: string]: string[]
    }
}

export interface AdBreakdownModel {
    modelData: AdBreakdownModelValue;
    setChartType(chartType: ChartType): void;
    setPlatform(platform: Platform): void;
    setPeriod(period: any, periodStart?: Date, periodEnd?: Date): void;
    setBreakdown(breakdown: string): void;
    setSorting(sort: { field: string; direction: string }[]): void;
    setFilters(filters: any[]): void;
    setMeasurements(measurements: any[]): void;
    getModelName(): string;
    setVizMeasurements(viz: string, attributes: string[]): void;
    setVizAttributes(viz: string, attributes: string[]): void;
    includeThumbnail(): boolean;
    compileForViz(viz: ChartType): { modelName: string; fields: FieldQuery[] };
    postProcessing?(result: any[]): any[]
}


const shouldIncludeThumbnail = (breakdown: string) => ["adId", "adName", "adsetName", "campaignName", "videoName", "imageName"].includes(breakdown)


function createDate(obj: any){
    return new CalendarDate(obj.year, obj.month, obj.day)
}

function createPeriod(period: any){
    return {start: createDate(period.start), end: createDate(period.end)}

}

function createInterval(days){
    const t = today(getLocalTimeZone())
    return {start: t.subtract({days}), end: t}
}
function init(initValue: any): AdBreakdownModelValue {
    return {
        platform: Platform.META,
        period: initValue.period?.start ? createPeriod(initValue.period): createInterval(14),
        breakdown: initValue.breakdown || "adName",
        measurements: initValue.measurements || [
            {label: "Spend", value: "spend", type: "sum"},
            {label: "Clicks", value: "clicks", type: "sum"}
        ],
        filters: initValue.filters || [],
        sort: initValue.sort || [{field: "spend", direction: "DESC"}],
        selectedChartType: initValue.selectedChartType || "BAR",
        vizMeasurements: {
            BAR: initValue.vizMeasurements?.BAR || ["spend", "clicks"],
            LINE: initValue.vizMeasurements?.LINE || ["spend"],
            TABLE: initValue.vizMeasurements?.TABLE || ["spend", "socialSpend", "clicks", "views", "reach"],
        },
        vizAttributes: {
            BAR: initValue.vizAttributes?.BAR || [],
            LINE: initValue.vizAttributes?.LINE || [],
            TABLE: initValue.vizAttributes?.TABLE || []
        }
    }
}

function createAdBreakdownObj(modelData: AdBreakdownModelValue, setValue: (v: AdBreakdownModelValue)=>void): AdBreakdownModel {

    return {
        modelData: modelData,
        setChartType(chartType: ChartType) {
            setValue({...modelData, selectedChartType: chartType})
        },

        setPlatform(platform: Platform) {
            setValue({...modelData, platform})
        },

        setPeriod(period: any) {
            setValue({...modelData, period})
        },

        setBreakdown(breakdown: string) {
            setValue({...modelData, breakdown})
        },

        setSorting(sort: { field: string, direction: string }[]) {
            setValue({...modelData, sort})

        },

        setFilters(filters: any[]) {
            setValue({...modelData, filters})
        },

        setMeasurements(measurements: any[]) {
            setValue({...modelData, measurements})
        },

        getModelName() {
            // expand this over time, based on parameters
            if(modelData.breakdown == "adName" || modelData.breakdown == "campaignName" || modelData.breakdown == "adsetName"){
                return "facebookAdsModel"
            }
            if(modelData.breakdown == "videoName"){
                return "facebookAdVideoModel"
            }
            if(modelData.breakdown == "imageName"){
                return "facebookAdImageModel"
            }
            if(modelData.breakdown == "title"){
                return "facebookAdTitleModel"
            }
            if(modelData.breakdown == "copy"){
                return "facebookAdCopyModel"
            }
            if(modelData.breakdown == "linkUrl"){
                return "facebookAdLinkModel"
            }
            return ""
        },

        setVizMeasurements(viz: string, attributes: string[]) {
            setValue({
                ...modelData,
                vizMeasurements: {...modelData.vizMeasurements, [viz]: attributes}
            })
        },

        setVizAttributes(viz: string, attributes: string[]) {
            setValue({...modelData, vizAttributes: {...modelData.vizAttributes, [viz]: attributes}})
        },

        includeThumbnail() {
            return shouldIncludeThumbnail(modelData.breakdown)
        },


        compileForViz(viz: ChartType): { modelName: string, fields: FieldQuery[], filters: any[] , dateRange: any} {
            //const period = getDatePeriodsValue(modelData.period)
            if (!Array.isArray(modelData.sort)) {
                modelData.sort = [modelData.sort];
            }

            return {
                modelName: this.getModelName(),
                fields: [
                    this.includeThumbnail() && {name: "thumbnailDataUrl", type: "ANY_VALUE"},
                    {name: modelData.breakdown, type: "DIMENSION"},
                    ...modelData.vizAttributes[viz].map(it => ({name: it, type: "DIMENSION"})),
                    //...period.map(it => ({name: it.name, type: "FILTER", sql: it.sql})),
                    ...modelData.vizMeasurements[viz].map(it => ({name: it})),
                    viz == "LINE" && {name: "dateStart", type: "DIMENSION"},
                    viz == "TABLE" && {name: "countAdId"},
                    //...modelData.filters.map((it: any) => ({name: it.field, type: "FILTER", sql: it.sql})),
                    ...modelData.sort.map(it => ({name: it.field, type: "SORT", direction: it.direction})),
                    {name: "spend", type: "FILTER", sql: "$FIELD > 0"} //don't include non-spending ads, this should be filtered away in the model,
                ].filter(Boolean) as FieldQuery[],
                filters: [
                    ...modelData.filters,
                    modelData.period?.start && {
                        operator: "AND", conditions: [{
                            fieldName: "dateStart",
                            operator: "BETWEEN",
                            value: `${modelData.period.start.toString()},${modelData.period.end.toString()}`
                        }]
                    }
                ].filter(Boolean),
                dateRange: {
                    start: modelData.period.start.toDate(),
                    end: modelData.period.start.toDate()
                },


            }
        },

    }

}

export function useAdBreakdownModel(modelData: any, updateFunction: any): AdBreakdownModel {
    // need to rewrite this better, but works as a POC
    const [model, setModel] = useState<AdBreakdownModelValue>(init(modelData))

    useEffect(() => {
        updateFunction(model)
    }, [model])

    return useMemo(() => createAdBreakdownObj(model, setModel), [model])
}