import {FieldQuery} from "../types/FieldQuery.tsx";
import {DatePeriod} from "../constants/DatePeriodsValues.tsx";
import {useEffect, useMemo, useState} from "react";
import {AdBreakdownModel, AdBreakdownModelValue, ChartType, Platform} from "../types/AdBreakdownModel.tsx";
import {CalendarDate} from "@internationalized/date";

const shouldIncludeThumbnail = (breakdown: string) => ["adId", "adName", "adsetName", "campaignName", "videoName", "imageName"].includes(breakdown)

function createAdBreakdownObj(modelName: string, modelData: AdBreakdownModelValue, setValue: (v: AdBreakdownModelValue) => void): AdBreakdownModel {

    return {
        modelData: modelData,
        setChartType(chartType: ChartType) {
            setValue({...modelData, selectedChartType: chartType})
        },

        setPlatform(platform: Platform) {
            setValue({...modelData, platform})
        },

        setPeriod(period: any, periodStart?: Date, periodEnd?: Date) {
            console.log(periodStart, periodEnd, "not implemented")
            setValue({...modelData, period})
        },

        setBreakdown(breakdown: string) {
            console.log(breakdown)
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
            return modelName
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


        compileForViz(viz: ChartType): { modelName: string, fields: FieldQuery[], filters: any,dateRange: any } {
            //const period = getDatePeriodsValue(modelData.period)
            if (!Array.isArray(modelData.sort)) {
                modelData.sort = [modelData.sort];
            }

            return {
                modelName: this.getModelName(),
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
        platform: Platform.META,
        period: initValue.period?.start ? createPeriod(initValue.period) : DatePeriod.LAST_14_DAYS,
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

export function useAdDetailedBreakdownModel(modelName: string, modelData: any, updateFunction: any): AdBreakdownModel {
    // need to rewrite this better, but works as a POC
    const [model, setModel] = useState<AdBreakdownModelValue>(init(modelData))

    useEffect(() => {
        updateFunction(model)
    }, [model])

    return useMemo(() => createAdBreakdownObj(modelName, model, setModel), [model])
}