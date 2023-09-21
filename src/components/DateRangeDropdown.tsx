'use client'
import React, {forwardRef, Fragment, useRef} from 'react'
import {Menu, Transition} from '@headlessui/react'
import {ChevronLeftIcon, ChevronRightIcon} from '@heroicons/react/20/solid'
import {CalendarIcon} from "@heroicons/react/24/outline";
import {classNames} from "../utils/classNames.tsx";
import Button from "./Button.tsx";
import {useDateFieldState, useDateRangePickerState, useRangeCalendarState} from "react-stately";
import {
    DismissButton,
    mergeProps,
    Overlay,
    useButton,
    useCalendarCell,
    useCalendarGrid,
    useDateRangePicker,
    useDialog,
    useFocusRing,
    useLocale,
    usePopover,
    useRangeCalendar
} from "react-aria";
import {
    CalendarDate,
    createCalendar,
    getDayOfWeek,
    getLocalTimeZone,
    getWeeksInMonth,
    isSameDay,
    startOfMonth,
    startOfWeek,
    today
} from "@internationalized/date";


type PeriodDropdownProps = {
    value?: {
        period: string;
    };
    className?: string;
    disabled?: boolean;
    onChange: (v: any) => void;
};
export default function DateRangeDropdown(props: PeriodDropdownProps) {
    const state = useDateRangePickerState(props);
    const ref = useRef();
    const {
        groupProps,
        labelProps,
        startFieldProps,
        endFieldProps,
        buttonProps,
        dialogProps,
        calendarProps
    } = useDateRangePicker(props, state, ref);

    const buttonRef = useRef()

    function createIntervalOnChange(subtractDays: number, t: CalendarDate){

        state.close()
        return props.onChange({start: t.subtract({days: subtractDays}), end: t})
    }

    const now = today(getLocalTimeZone())
    const lastWeek = startOfWeek(now, 'en-US')
    const lastMonth = startOfMonth(now).subtract({days: 1})





    return (
        <Menu as="div" className={classNames("inline-block text-left relative", props.className)}>
            <div ref={ref}>
                <Button
                    color="default"
                    className="inline-flex w-full justify-center gap-x-1.5 text-sm"
                    isDisabled={props.disabled}
                    onClick={()=>state.open()}
                >
                    <div ref={buttonRef} {...buttonProps}>
                        <CalendarIcon
                            className="w-4 h-4 text-gray-700 group-focus-within:text-violet-700"/>
                    </div>
                    <span className="flex gap-x-0"
                    >
                    <DateField {...startFieldProps} />
                    <span aria-hidden="true" className="text-gray-500">–</span>
                    <DateField {...endFieldProps} />
                    </span>
                </Button>
            </div>

            {state.isOpen && !props.disabled && (
                <Popover triggerRef={ref} state={state} placement="bottom start">
                    <Dialog {...dialogProps}>
                        <div className="flex">
                            <div className="flex flex-col pr-6 gap-2 justify-center">
                                <Button color="default" onClick={()=>createIntervalOnChange(7, now)}>Last 7 days</Button>
                                <Button color="default" onClick={()=>createIntervalOnChange(14, now)}>Last 14 weeks</Button>
                                <Button color="default" onClick={()=>createIntervalOnChange(30, now)}>Last 30 days</Button>
                                <Button color="default" onClick={()=>createIntervalOnChange(7, lastWeek)}>Previous week</Button>
                                <Button color="default" onClick={()=>createIntervalOnChange(30, lastMonth)}>Previous month</Button>
                            </div>
                            <RangeCalendar {...calendarProps} />
                        </div>
                    </Dialog>
                </Popover>
            )}

            <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
            >

                {/*
                <Menu.Items className="absolute left-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                    <div className="py-1">
                        {DatePeriodsValues.map(it=><Menu.Item key={it.key}>
                            {({ active }) => (
                                <a
                                    href="#"
                                    onClick={()=>props.onChange(it.key)}
                                    className={classNames(
                                        active ? 'bg-gray-100 text-gray-900' : 'text-gray-700',
                                        'block px-4 py-2 text-sm'
                                    )}
                                >
                                    {it.name}
                                </a>
                            )}
                        </Menu.Item>)}

                    </div>
                </Menu.Items>
                */}
            </Transition>
        </Menu>
    )
}

const FieldButton = forwardRef(function FieldButton(props, ref) {
    const {buttonProps, isPressed} = useButton(props, ref);
    return (
        <button
            {...buttonProps}
            ref={ref}
            className={`transition-colors rounded-r-md group-focus-within:border-violet-600 group-focus-within:group-hover:border-violet-600 outline-none ${
                isPressed || props.isPressed
                    ? "bg-gray-200 border-gray-400"
                    : "bg-gray-50 border-gray-300 group-hover:border-gray-400"
            }`}
        >
            {props.children}
        </button>
    );
})


export function DateField(props) {
    const {locale} = useLocale();
    const state = useDateFieldState({
        ...props,
        locale,
        createCalendar
    });

    const ref = useRef();
    //const {fieldProps} = useDateField(props, state, ref);


    return (
        <div className="flex">
            {state.segments.map((segment, i) => (
                <DateSegment key={i} segment={segment} state={state}/>
            ))}
        </div>
    );
}

function DateSegment({segment, state}) {
    //let ref = useRef();
    //let {segmentProps} = useDateSegment(segment, state, ref);

    return <span >{segment.text}</span>

    /*
    return (
        <div
            {...segmentProps}
            ref={ref}
            style={{
                ...segmentProps.style,
            }}
            className={`box-content tabular-nums text-right outline-none rounded-sm focus:bg-violet-600 focus:text-white group ${
                !segment.isEditable ? "text-gray-500" : "text-gray-800"
            }`}
        >
            {segment.isPlaceholder ? "" : segment.text}
        </div>
    );
     */
}

export function CalendarButton(props) {
    const ref = useRef();
    const {buttonProps} = useButton(props, ref);
    const {focusProps, isFocusVisible} = useFocusRing();
    return (
        <button
            {...mergeProps(buttonProps, focusProps)}
            ref={ref}
            className={`p-2 rounded-full ${props.isDisabled ? "text-gray-400" : ""} ${
                !props.isDisabled ? "hover:bg-violet-100 active:bg-violet-200" : ""
            } outline-none ${
                isFocusVisible ? "ring-2 ring-offset-2 ring-purple-600" : ""
            }`}
        >
            {props.children}
        </button>
    );
}

export function RangeCalendar(props) {
    let {locale} = useLocale();
    let state = useRangeCalendarState({
        ...props,
        locale,
        createCalendar
    });

    const ref = useRef();
    const {
        calendarProps,
        prevButtonProps,
        nextButtonProps,
        title
    } = useRangeCalendar(props, state, ref);

    return (
        <div {...calendarProps} ref={ref} className="inline-block">
            <div className="flex items-center pb-4">
                <h2 className="flex-1 font-bold text-xl ml-2">{title}</h2>
                <CalendarButton {...prevButtonProps}>
                    <ChevronLeftIcon className="h-6 w-6"/>
                </CalendarButton>
                <CalendarButton {...nextButtonProps}>
                    <ChevronRightIcon className="h-6 w-6"/>
                </CalendarButton>
            </div>
            <CalendarGrid state={state}/>
        </div>
    );
}

export function CalendarGrid({state, ...props}) {
    const {locale} = useLocale();
    const {gridProps, headerProps, weekDays} = useCalendarGrid(props, state);

    // Get the number of weeks in the month so we can render the proper number of rows.
    const weeksInMonth = getWeeksInMonth(state.visibleRange.start, locale);

    return (
        <table {...gridProps} cellPadding="0" className="flex-1">
            <thead {...headerProps} className="text-gray-600">
            <tr>
                {weekDays.map((day, index) => (
                    <th className="text-center" key={index}>
                        {day}
                    </th>
                ))}
            </tr>
            </thead>
            <tbody>
            {[...new Array(weeksInMonth).keys()].map((weekIndex) => (
                <tr key={weekIndex}>
                    {state
                        .getDatesInWeek(weekIndex)
                        .map((date, i) =>
                            date ? (
                                <CalendarCell key={i} state={state} date={date}/>
                            ) : (
                                <td key={i}/>
                            )
                        )}
                </tr>
            ))}
            </tbody>
        </table>
    );
}

export function CalendarCell({state, date}) {
    let ref = useRef();
    let {
        cellProps,
        buttonProps,
        isSelected,
        isOutsideVisibleRange,
        isDisabled,
        formattedDate,
        isInvalid
    } = useCalendarCell({date}, state, ref);

    // The start and end date of the selected range will have
    // an emphasized appearance.
    let isSelectionStart = state.highlightedRange
        ? isSameDay(date, state.highlightedRange.start)
        : isSelected;
    let isSelectionEnd = state.highlightedRange
        ? isSameDay(date, state.highlightedRange.end)
        : isSelected;

    // We add rounded corners on the left for the first day of the month,
    // the first day of each week, and the start date of the selection.
    // We add rounded corners on the right for the last day of the month,
    // the last day of each week, and the end date of the selection.
    let {locale} = useLocale();
    let dayOfWeek = getDayOfWeek(date, locale);
    let isRoundedLeft =
        isSelected && (isSelectionStart || dayOfWeek === 0 || date.day === 1);
    let isRoundedRight =
        isSelected &&
        (isSelectionEnd ||
            dayOfWeek === 6 ||
            date.day === date.calendar.getDaysInMonth(date));

    let {focusProps, isFocusVisible} = useFocusRing();

    return (
        <td
            {...cellProps}
            className={`py-0.5 relative ${isFocusVisible ? "z-10" : "z-0"}`}
        >
            <div
                {...mergeProps(buttonProps, focusProps)}
                ref={ref}
                hidden={isOutsideVisibleRange}
                className={`w-10 h-10 outline-none group ${
                    isRoundedLeft ? "rounded-l-full" : ""
                } ${isRoundedRight ? "rounded-r-full" : ""} ${
                    isSelected ? (isInvalid ? "bg-red-300" : "bg-primary-3") : ""
                } ${isDisabled ? "disabled" : ""}`}
            >
                <div
                    className={`w-full h-full rounded-full flex items-center justify-center ${
                        isDisabled && !isInvalid ? "text-gray-400" : ""
                    } ${
                        // Focus ring, visible while the cell has keyboard focus.
                        isFocusVisible
                            ? "ring-2 group-focus:z-2 ring-primary-4 ring-offset-2"
                            : ""
                    } ${
                        // Darker selection background for the start and end.
                        isSelectionStart || isSelectionEnd
                            ? isInvalid
                                ? "bg-red-600 text-white hover:bg-red-700"
                                : "bg-primary-4 text-white hover:bg-violet-5"
                            : ""
                    } ${
                        // Hover state for cells in the middle of the range.
                        isSelected && !isDisabled && !(isSelectionStart || isSelectionEnd)
                            ? isInvalid
                                ? "hover:bg-red-400"
                                : "hover:bg-primary-4"
                            : ""
                    } ${
                        // Hover state for non-selected cells.
                        !isSelected && !isDisabled ? "hover:bg-primary-1" : ""
                    } cursor-default`}
                >
                    {formattedDate}
                </div>
            </div>
        </td>
    );
}

export function Popover(props) {
    const ref = useRef(null);
    const {state, children} = props;

    const {popoverProps, underlayProps} = usePopover(
        {
            ...props,
            popoverRef: ref
        },
        state
    );


    return (
        <Overlay>
            <div {...underlayProps} className="fixed inset-0"/>
            <div
                {...popoverProps}
                ref={ref}
                className="absolute top-full bg-white border border-gray-300 rounded-md shadow-lg mt-2 p-8 z-10"
            >
                <DismissButton onDismiss={state.close}/>
                {children}
                <DismissButton onDismiss={state.close}/>
            </div>
        </Overlay>
    );
}

export function Dialog({title, children, ...props}) {
    let ref = useRef();
    let {dialogProps} = useDialog(props, ref);

    return (
        <div {...dialogProps} ref={ref}>
            {children}
        </div>
    );
}

