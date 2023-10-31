'use client'
import {Item, Menu, MenuTrigger, Popover} from 'react-aria-components'
import {CheckIcon, ChevronDownIcon} from '@heroicons/react/20/solid'
import {classNames} from "../utils/classNames";
import Button, {ButtonProps} from "./Button";


interface DefaultDropdownProps {
    options: { value: string; imgSrc?: string; label: string; disabled?: boolean }[];
    buttonProps?: ButtonProps,
    value?: string;
    className?: string;
    disabled?: boolean;
    label?: string;
    onChange: (value: string) => void;
}

export default function MenuButton(props: DefaultDropdownProps) {
    const selectedProperty = props.options?.find(it => it.value == props.value)
    const disabledKeys = props.options
        .filter(it => it.disabled)
        .map(it => it.value)
    return (
        <MenuTrigger>
            <Button
                className="inline-flex justify-between items-center gap-x-1.5"
                isDisabled={!!props.disabled}
                color="default"
                {...props.buttonProps}
            ><>
                {selectedProperty?.imgSrc &&
                    <img className="h-5 w-5 text-gray-500" aria-hidden="true" src={selectedProperty?.imgSrc}/>}
                {props.label && <span className="text-gray-500">{props.label}</span>}
                <span
                    className={classNames("truncate", !selectedProperty && "opacity-0")}>{selectedProperty?.label || "No value"}</span>
                {!props.disabled && <ChevronDownIcon className="-mr-1 h-4 w-4 text-gray-400" aria-hidden="true"/>}
            </>
            </Button>
            {!props.disabled && <Popover className="overflow-y-auto">
                <Menu onAction={props.onChange}
                      disabledKeys={disabledKeys}
                      className="rounded-md bg-white shadow-lg border border-neutral-3">
                    {props.options.map(it => (
                        <Item id={it.value}
                              className={({isDisabled}) => classNames("text-sm pl-2 pr-5 py-1 flex gap-1.5", isDisabled ? "cursor-default opacity-50" : "cursor-pointer")}
                        >
                                {it.value == props.value
                                    ? <CheckIcon className="h-5 w-5 text-gray-500"/>
                                    : <div className="h-5 w-5 inline-block"></div>}
                                {it.imgSrc &&
                                    <img className="h-5 w-5 text-gray-500" aria-hidden="true" src={it.imgSrc}/>}
                                {it.label}
                            </Item>
                        )
                    )}
                </Menu>
            </Popover>}

        </MenuTrigger>
    )
}
