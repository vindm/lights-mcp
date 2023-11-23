import {FieldQuery} from "../types/FieldQuery";
import {useEffect, useMemo, useState} from "react";
import {AdBreakdownModel, AdBreakdownModelValue, ChartType, createInterval} from "./AdBreakdownModel";
import {CalendarDate} from "@internationalized/date";

const shouldIncludeThumbnail = (breakdown: string) => ["adId", "adName", "adsetName", "campaignName", "videoName", "imageName"].includes(breakdown)

function createAdBreakdownObj(modelData: AdBreakdownModelValue, setValue: (v: AdBreakdownModelValue) => void): AdBreakdownModel {

    return {
        modelData: modelData,
        setChartType(chartType: ChartType) {
            setValue({...modelData, selectedChartType: chartType})
        },

        setAdsAccountId(adsAccountId: string) {
            setValue({...modelData, adsAccountId})
        },

        setPeriod(period: any, periodStart?: Date, periodEnd?: Date) {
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


        compileForViz(viz: ChartType): { adsAccountId: string, fields: FieldQuery[], filters: any, dateRange: any } {
            //const period = getDatePeriodsValue(modelData.period)
            if (!Array.isArray(modelData.sort)) {
                modelData.sort = [modelData.sort];
            }

            return {
                adsAccountId: modelData.adsAccountId,
                fields: [
                    this.includeThumbnail() && {name: "thumbnailUrl", type: "ANY_VALUE"},
                    {name: modelData.breakdown, type: "DIMENSION"},
                    ...modelData.vizAttributes[viz].map(it => ({name: it, type: "DIMENSION"})),
                    //...period.map(it => ({name: it.name, type: "FILTER", sql: it.sql})),
                    ...modelData.vizMeasurements[viz].map(it => ({name: it})),
                    viz == "LINE" && {name: "dateStart", type: "DIMENSION"},
                    viz == "TABLE" && {name: "countAdId"},
                    //...modelData.filters.map((it: any) => ({name: it.field, type: "FILTER", sql: it.sql})),
                    ...modelData.sort.map(it => ({name: it.field, type: "SORT", direction: it.direction})),
                ].filter(Boolean) as FieldQuery[],
                filters: [
                    ...modelData.filters
                ].filter(Boolean),
                dateRange: {
                    start: modelData.period.start.toString(),
                    end: modelData.period.end.toString()
                }


            }
        },

    }

}

function createDate(obj: any) {
    return new CalendarDate(obj.year, obj.month, obj.day)
}

function createPeriod(period: any) {
    return {start: createDate(period.start), end: createDate(period.end)}

}

function init(initValue: any): AdBreakdownModelValue {
    return {
        workspaceId: initValue.workspaceId,
        adsAccountId: initValue.adsAccountId,
        period: initValue.period?.start ? createPeriod(initValue.period) : createInterval(14),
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

export function useAdDetailedBreakdownModel(modelData: any, updateFunction: any): AdBreakdownModel {
    // need to rewrite this better, but works as a POC
    const [model, setModel] = useState<AdBreakdownModelValue>(init(modelData))

    useEffect(() => {
        updateFunction(model)
    }, [model])
    return useMemo(() => createAdBreakdownObj(model, setModel), [model])
}
