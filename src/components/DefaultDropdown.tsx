import {Fragment} from 'react'
import {Menu, Transition} from '@headlessui/react'
import {ChevronDownIcon} from '@heroicons/react/20/solid'
import {classNames} from "../utils/classNames";


interface DefaultDropdownProps {
    options: { value: string; imgSrc?: string; label: string; }[];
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
                <Menu.Button
                    disabled={!!props.disabled}
                    className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                ><>
                    {selectedProperty?.imgSrc &&
                        <img className="h-5 w-5 text-gray-500" aria-hidden="true" src={selectedProperty?.imgSrc}/>}
                    {props.label && <span className="text-gray-500">{props.label}</span>}{selectedProperty?.label}
                    <ChevronDownIcon className="-mr-1 h-5 w-5 text-gray-400" aria-hidden="true"/>
                </>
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
                        {props.options.map(it => <Menu.Item>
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
            </Transition>
        </Menu>
    )
}
