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
    FACEBOOK = "FACEBOOK",
    INSTAGRAM = "INSTAGRAM",
    TIKTOK = "TIKTOK"
}

interface AdBreakdownModelValue {
    chartType: string,
    platform: Platform,
    period: any,
    breakdown: string,
    measurements: any[]
}


const shouldIncludeThumbnail = (breakdown: string)=>["adName", "adsetName", "campaignName", "title", "creative"].includes(breakdown)



class AdBreakdownModel{
    modelData: AdBreakdownModelValue
    constructor(initValue: AdBreakdownModelValue) {
        this.modelData = {
            chartType: initValue.chartType || "BAR",
            platform: initValue.platform || "FACEBOOK",
            period: initValue.period || DatePeriod.LAST_14_DAYS,
            breakdown: initValue.breakdown || "adName",
            measurements: initValue.measurements || [
                {label: "Spend", value: "spend", type: "sum"},
                {label: "Clicks", value: "clicks", type: "sum"}
            ]
        }
    }

    setChartType(chartType: ChartType) {
        this.modelData = {...this.modelData, chartType}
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
    setMeasurements(measurements: any[]) {
        this.modelData = {...this.modelData, measurements}
    }
    getModelName() {
        // expand this over time, based on parameters
        return "facebookAdsModel"
    }

    includeThumbnail() {
        return shouldIncludeThumbnail(this.modelData.breakdown)
    }
    compileModel() {
        const modelData = this.modelData
        const period = getDatePeriodsValue(modelData.period)
        return {
                modelName: this.getModelName(), fields: [
                    {name: modelData.breakdown, type: "DIMENSION"},
                    this.includeThumbnail() && {name: "thumbnailDataUrl", type: "ANY_VALUE"},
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
    }, [modelData, updateFunction])
    return model;
}