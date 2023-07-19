import {Menu, Transition} from "@headlessui/react";
import {CheckIcon} from "@heroicons/react/20/solid";
import {PlusIcon, XMarkIcon} from "@heroicons/react/24/outline";
import {Fragment} from "react";
import {classNames} from "../utils/classNames.tsx";


type MeasurementTagsProps = {
    value?: Array<string>;
    onChange: (value: Array<string>) => void;
    className?: string;
    colorScale: (value: string) => string;
    options: Array<{ value: string; label: string }>;
    disabled?: boolean;
};
export default function MeasurementTags(props: MeasurementTagsProps) {
    const value = props.value || [];
    const onChange = (v: any) => {
        const index = value.indexOf(v.value);
        if (index == -1) {
            value.push(v.value);
        }
        props.onChange([...value]);
    }

    const removeValue = (v: any) => {
        const index = value.indexOf(v);
        console.log(v, value, index)
        if (index != -1) {
            value.splice(index, 1);
            props.onChange([...value]);
        }
    }
    return <span className={classNames(props.className, "flex items-start")}>
        {value.map(it => <div className="inline-block text-left relative mr-2">
            <div
                className="inline-flex cursor-default w-full justify-center items-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
                <div className="w-4 h-4 inline-block" style={{backgroundColor: props.colorScale(it)}}></div>
                {props.options.find(v => v.value == it)?.label}
                {!props.disabled && <XMarkIcon className="-mr-1 h-5 w-5 text-gray-400 cursor-pointer" aria-hidden="true"
                                               onClick={() => removeValue(it)}/>}
            </div>
        </div>)}
        {!props.disabled && <Menu as="div" className={"inline-block text-left relative"}>
            <div>
                <Menu.Button
                    className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
                    <span className="text-gray-500">Add metric</span>
                    <PlusIcon className="-mr-1 h-5 w-5 text-gray-400" aria-hidden="true"/>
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
                <Menu.Items
                    className="absolute left-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                    <div className="py-1">
                        {props.options.map(it => {
                            const selected = value.indexOf(it.value) != -1;
                            return <Menu.Item
                                disabled={selected}
                            >
                                <a
                                    href="#"
                                    onClick={() => onChange(it)}
                                    className={classNames(selected && "text-gray-500 cursor-default", 'block px-4 py-2 text-sm')}
                                >
                                    {it.label}
                                    {selected && <CheckIcon className="ml-1 h-4 w-4 text-gray-500 inline-block"
                                                            aria-hidden="true"/>}
                                </a>

                            </Menu.Item>
                        })}

                    </div>
                </Menu.Items>
            </Transition>
        </Menu>}
    </span>
}