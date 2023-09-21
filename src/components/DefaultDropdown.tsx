'use client'
import {Fragment} from 'react'
import {Menu, Transition} from '@headlessui/react'
import {ChevronDownIcon} from '@heroicons/react/20/solid'
import {classNames} from "../utils/classNames";
import Button, {ButtonProps} from "./Button.tsx";


interface DefaultDropdownProps {
    options: { value: string; imgSrc?: string; label: string; }[];
    buttonProps?: ButtonProps,
    value: string;
    className?: string;
    disabled?: boolean;
    label?: string;
    onChange: (value: string) => void;
}

export default function DefaultDropdown(props: DefaultDropdownProps) {
    const selectedProperty = props.options?.find(it => it.value == props.value)
    return (
        <Menu as="div" className={classNames(" inline-block text-left relative", props.className)}>
            <div>
                <Button
                    component={Menu.Button}
                    className="inline-flex w-full justify-between items-center gap-x-1.5"
                    isDisabled={!!props.disabled}
                    color="default"
                    {...props.buttonProps}
                ><>
                    {selectedProperty?.imgSrc &&
                        <img className="h-5 w-5 text-gray-500" aria-hidden="true" src={selectedProperty?.imgSrc}/>}
                    {props.label && <span className="text-gray-500">{props.label}</span>}
                    <span className={classNames("truncate", !selectedProperty && "opacity-0")}>{selectedProperty?.label || "No value"}</span>
                    {!props.disabled && <ChevronDownIcon className="-mr-1 h-4 w-4 text-gray-400" aria-hidden="true"/>}
                </>
                </Button>
            </div>

            {!props.disabled && <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
            >
                <Menu.Items
                    className="absolute left-0 z-10 mt-2 w-72 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black border-1 border-black ring-opacity-5 focus:outline-none">
                    <div className="py-1">
                        {props.options.map(it => <Menu.Item key={it.value}>
                            {({active}) => (
                                <a
                                    href="#"
                                    onClick={() => props.onChange(it.value)}
                                    className={classNames(
                                        active ? 'bg-gray-100 text-gray-900' : 'text-gray-700',
                                        'block px-4 py-2 text-sm inline-flex w-full gap-x-1.5 '
                                    )}
                                >
                                    {it.imgSrc &&
                                        <img className="h-5 w-5 text-gray-500" aria-hidden="true" src={it.imgSrc}/>}
                                    {it.label}
                                </a>
                            )}
                        </Menu.Item>)}

                    </div>
                </Menu.Items>
            </Transition>}
        </Menu>
    )
}
