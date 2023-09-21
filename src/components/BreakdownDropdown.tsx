'use client'
import {Fragment} from 'react'
import {Menu, Transition} from '@headlessui/react'
import {ChevronDownIcon} from '@heroicons/react/20/solid'
import {getModelFields} from "../api/datamodel.tsx";
import {useQuery} from "@tanstack/react-query";
import {classNames} from "../utils/classNames.tsx";


type BreakdownDropdownProps = {
    value: string;
    onChange: (propertyName: string) => void;
    className?: string;
};
export default function BreakdownDropdown(props: BreakdownDropdownProps) {

    const {data, isLoading} = useQuery({
        queryKey: ["getModelFields"],
        queryFn: ()=>getModelFields("FACEBOOK_ADS_INSIGHT")
    });
    const dimensions = data?.filter(it=>it.fieldType==="DIMENSION" && it.visible)||[]
    const selectedProperty= data?.find(it=>it.propertyName == props.value)?.name
    return (
        <Menu as="div" className={classNames(" inline-block text-left relative", props.className)}>
            <div>
                <Menu.Button className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
                    <span className="text-gray-500">Break down by</span> {selectedProperty}
                    <ChevronDownIcon className="-mr-1 h-5 w-5 text-gray-400" aria-hidden="true" />
                </Menu.Button>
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
                        {dimensions.map(it=><Menu.Item>
                            {({ active }) => (
                                <a
                                    href="#"
                                    onClick={()=>props.onChange(it.propertyName)}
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
