import {FieldQuery} from "../types/FieldQuery.tsx";
import FacebookImg from "./../assets/facebook.png"
import InstagramImg from "./../assets/instagram.png"
import MessengerImg from "./../assets/messenger.jpeg"
import {useEffect, useMemo, useState} from "react";
import {AdBreakdownModel, AdBreakdownModelValue, ChartType, Platform} from "../types/AdBreakdownModel.tsx";
import {getLocalTimeZone, today} from "@internationalized/date";


function createInterval(days){
    const t = today(getLocalTimeZone())
    return {start: t.subtract({days}), end: t}
}
function init(initValue: any): AdBreakdownModelValue {
    return {
        platform: initValue.platform || Platform.ALL,
        period: createInterval(14),
        breakdown: initValue.breakdown || "publisherPlatform",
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

function createAdBreakdownObj(modelData: AdBreakdownModelValue, setValue: (v: AdBreakdownModelValue) => void): AdBreakdownModel {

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
            return "facebookAdPlatformModel"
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
            return true
        },


        compileForViz(viz: ChartType): { modelName: string, fields: FieldQuery[], filters: any } {
            //const period = getDatePeriodsValue(modelData.period)
            if (!Array.isArray(modelData.sort)) {
                modelData.sort = [modelData.sort];
            }

            return {
                modelName: this.getModelName(),
                fields: [
                    {name: modelData.breakdown, type: "DIMENSION"},
                    ...modelData.vizAttributes[viz].map(it => ({name: it, type: "DIMENSION"})),
                    //...period.map(it => ({name: it.name, type: "FILTER", sql: it.sql})),
                    ...modelData.vizMeasurements[viz].map(it => ({name: it})),
                    viz == "LINE" && {name: "dateStart", type: "DIMENSION"},
                    ...modelData.filters.map((it: any) => ({name: it.field, type: "FILTER", sql: it.sql})),
                    ...modelData.sort.map(it => ({name: it.field, type: "SORT", direction: it.direction})),
                    {name: "publisherPlatform", type: "FILTER", sql: "$FIELD != 'unknown'"}, //don't include non-spending ads, this should be filtered away in the model,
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
                ].filter(Boolean)

            }
        },
        postProcessing(result: any[]): any[] {
            if(result && modelData.breakdown == "publisherPlatform"){
                return result.map(it=>{
                    return {...it, thumbnailUrl: getThumbnailForPlatform(it.publisherPlatform)}
                })
            }
            return result;
        }
    }

}

function getThumbnailForPlatform(publisherPlatform: string){
    if(publisherPlatform == "facebook"){
        return FacebookImg.src
    }
    if(publisherPlatform == "instagram"){
        return InstagramImg.src
    }
    if(publisherPlatform == "messenger"){
        return MessengerImg.src
    }
}

export function useAdPlatformBreakdownModel(modelData: any, updateFunction?: any): AdBreakdownModel {
    // need to rewrite this better, but works as a POC
    const [model, setModel] = useState<AdBreakdownModelValue>(init(modelData))

    useEffect(() => {
        if (updateFunction)
            updateFunction(model)
    }, [model])

    return useMemo(() => createAdBreakdownObj(model, setModel), [model])
}