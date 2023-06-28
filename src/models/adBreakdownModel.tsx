/*
    This file translates a graphical representation of the ad breakdown into a BI query.
 */

import {DatePeriod, getDatePeriodsValue} from "../constants/DatePeriodsValues.tsx";
import {useMemo, useState} from "react";

enum ChartType {
    BAR = "BAR",
    LINE = "LINE"
}

enum Platform {
    META = "META",
    TIKTOK = "TIKTOK"
}

export interface AdBreakdownModelValue {
    selectedChartType: ChartType,
    platform: Platform,
    period: any,
    breakdown: string,
    sort: {field: string, direction: string}[],
    measurements: any,
    vizAttributes: {
        [key: string]: string[]
    }
}


const shouldIncludeThumbnail = (breakdown: string)=>["adName", "adsetName", "campaignName", "title", "creative"].includes(breakdown)


/*
 this.modelData = {
            chartType: initValue.chartType || "BAR",
            platform: initValue.platform || "FACEBOOK",
            period: initValue.period || DatePeriod.LAST_14_DAYS,
            breakdown: initValue.breakdown || "adName",
            filter: initValue.filter || [],
            sort: initValue.sort || {field: "spend", direction: "DESC"},
            vizAttributes: {
                BAR: ["spend", "clicks"],
                LINE: ["spend"],
                TABLE: ["spend", "clicks"]
            }

        }
 */

export class AdBreakdownModel{
    modelData: AdBreakdownModelValue
    constructor(initValue: AdBreakdownModelValue) {
        this.modelData = {
            platform: initValue.platform || "META",
            period: initValue.period || DatePeriod.LAST_14_DAYS,
            breakdown: initValue.breakdown || "adName",
            measurements: initValue.measurements || [
                {label: "Spend", value: "spend", type: "sum"},
                {label: "Clicks", value: "clicks", type: "sum"}
            ],
            sort: initValue.sort || [{field: "spend", direction: "DESC"}],
            selectedChartType: initValue.selectedChartType || "BAR",
            vizAttributes: {
                BAR: initValue.vizAttributes?.BAR || ["spend", "clicks"],
                LINE: initValue.vizAttributes?.LINE || ["spend"],
                TABLE: initValue.vizAttributes?.TABLE || ["spend", "socialSpend", "clicks", "views", "reach" ],
            }
        }
    }

    setChartType(chartType: ChartType) {
        console.log("setChartType", chartType)
        this.modelData = {...this.modelData, selectedChartType: chartType}
    }
    setPlatform(platform: Platform) {
        this.modelData = {...this.modelData, platform}
    }
    setPeriod(period: any, periodStart?: Date, periodEnd?: Date){
        console.log(periodStart, periodEnd, "not implemented")
        this.modelData = {...this.modelData, period}
    }
    setBreakdown(breakdown: string) {
        console.log(breakdown)
        this.modelData = {...this.modelData, breakdown}
    }

    setSorting(sort: {field: string, direction: string}[]) {
        this.modelData = {...this.modelData, sort}

    }
    setMeasurements(measurements: any[]) {
        this.modelData = {...this.modelData, measurements}
    }
    getModelName() {
        // expand this over time, based on parameters
        return "facebookAdsModel"
    }

    setVizAttributes(viz: string, attributes: string[]) {
        this.modelData = {...this.modelData, vizAttributes: {...this.modelData.vizAttributes, [viz]: attributes}}
    }

    includeThumbnail() {
        return shouldIncludeThumbnail(this.modelData.breakdown)
    }


    compileForViz(viz) {
        const modelData = this.modelData
        const period = getDatePeriodsValue(modelData.period)
        if(!Array.isArray(modelData.sort)){
            modelData.sort = [modelData.sort];
        }
        return {
            modelName: this.getModelName(), fields: [
                this.includeThumbnail() && {name: "thumbnailDataUrl", type: "ANY_VALUE"},
                {name: modelData.breakdown, type: "DIMENSION"},
                ...period.map(it => ({name: it.name, type: "FILTER", sql: it.sql})),
                ...modelData.vizAttributes[viz].map(it => ({name: it })),
                viz=="LINE" && {name: "dateStart", type: "DIMENSION"},
                ...modelData.sort.map(it => ({name: it.field, type: "SORT", direction: it.direction})),
                {name: "spend", type: "FILTER", sql: "$FIELD > 0"} //don't include non-spending ads, this should be filtered away in the model,
            ].filter(Boolean),

        }
    }


    compileModel() {
        const modelData = this.modelData
        const period = getDatePeriodsValue(modelData.period)
        return {
                modelName: this.getModelName(), fields: [
                    this.includeThumbnail() && {name: "thumbnailDataUrl", type: "ANY_VALUE"},
                    {name: modelData.breakdown, type: "DIMENSION"},
                    ...period.map(it => ({name: it.name, type: "FILTER", sql: it.sql})),
                    ...modelData.measurements.map(it => ({name: it.value, type: it.type.toUpperCase()})),
                    {name: "spend", type: "FILTER", sql: "$FIELD > 0"}, //don't include non-spending ads, this should be filtered away in the model
                ].filter(Boolean)
        }
    }
}

export function useAdBreakdownModel(modelData: AdBreakdownModelValue, updateFunction: any):  AdBreakdownModel {
   // need to rewrite this better, but works as a POC
    const model = useMemo(() => {
        const model = new AdBreakdownModel(modelData)
        const returnObject : any = {}
        const keys = Object.getOwnPropertyNames(Object.getPrototypeOf(model))
        keys.forEach((key: string) => {
            if (key.startsWith("set")) {
                returnObject[key] = function (...rest: any[]) {
                    model[key](...rest)
                    updateFunction(model.modelData);
                }
            } else {
                returnObject[key] = model[key]
            }
        });
        returnObject.modelData = model.modelData
        return returnObject
    }, [modelData])
    return model;
}