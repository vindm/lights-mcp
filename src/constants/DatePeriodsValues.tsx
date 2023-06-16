
export enum DatePeriod {
    LAST_7_DAYS = "LAST_7_DAYS",
    LAST_14_DAYS = "LAST_14_DAYS",
    LAST_30_DAYS = "LAST_30_DAYS",
    CUSTOM = "CUSTOM"
}
export const DatePeriodsValues = [
    {
        name: "Last 7 days",
        key: DatePeriod.LAST_7_DAYS,
        value: [{name: "dateStart", sql: "$FIELD >= DATE_TRUNC('day', CURRENT_DATE()) - INTERVAL '7 days'"}]
    },
    {
        name: "Last 14 days",
        key: DatePeriod.LAST_14_DAYS,
        value: [{name: "dateStart", sql: "$FIELD >= DATE_TRUNC('day', CURRENT_DATE()) - INTERVAL '14 days'"}]
    },
    {
        name: "Last 30 days",
        key: DatePeriod.LAST_30_DAYS,
        value: [{name: "dateStart", sql: "$FIELD >= DATE_TRUNC('day', CURRENT_DATE()) - INTERVAL '30 days'"}]
    }
]

export function getDatePeriodsValue(key: DatePeriod, startDate?: Date , endDate?: Date ) {
    if(key === DatePeriod.CUSTOM) {
        throw new Error("Not implemented")
    }
    return DatePeriodsValues.find(it => it.key === key)!.value
}