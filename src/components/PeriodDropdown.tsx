'use client'
import {Fragment} from 'react'
import {Menu, Transition} from '@headlessui/react'
import {ChevronDownIcon} from '@heroicons/react/20/solid'
import {CalendarIcon} from "@heroicons/react/24/outline";
import {DatePeriodsValues} from "../constants/DatePeriodsValues.tsx";
import {classNames} from "../utils/classNames.tsx";
import Button from "./Button.tsx";


type PeriodDropdownProps = {
    value?: {
        period: string;
    };
    className?: string;
    disabled?: boolean;
    onChange: (key: string) => void;
};
export default function PeriodDropdown(props: PeriodDropdownProps) {

    const selectedProperty= DatePeriodsValues.find(it=>it.key == props.value?.period)?.name
    return (
        <Menu as="div" className={classNames("inline-block text-left relative", props.className)}>
            <div>
                <Button
                    color="default"
                    component={Menu.Button}
                    className="inline-flex w-full justify-center gap-x-1.5 "
                    isDisabled={props.disabled}
                    >
                    <CalendarIcon className="h-5 w-5 text-gray-500" aria-hidden="true" />
                     {selectedProperty}
                    <ChevronDownIcon className="-mr-1 h-5 w-5 text-gray-400" aria-hidden="true" />
                </Button>
            </div>

            <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
            >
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
            </Transition>
        </Menu>
    )
}
