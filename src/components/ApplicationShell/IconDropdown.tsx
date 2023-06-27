import {PlusIcon} from "@heroicons/react/24/outline";
import {Menu, Transition} from "@headlessui/react";
import {classNames} from "../../utils/classNames.tsx";
import {ComponentClass, ComponentType, Fragment} from "react";

interface IconDropdownProps{
    icon: ComponentType,
    items: {key: string, icon?: ComponentType, label: string, onClick: any}[],
    className?: string

}
export function IconDropdown(props: IconDropdownProps) {
    const Icon = props.icon || PlusIcon;
    const items = props.items || [];
    const className = props.className || "";


    function onClickWrapper(onClick){
        return (e, close)=>{
            e.preventDefault();
            e.stopPropagation();
            close();
            onClick();
        }
    }

    return (
        <Menu as="div" className={classNames("relative text-left", className)}>
            <span onClick={e=>e.stopPropagation()}>
            <Menu.Button
                className="flex h-full items-center rounded-full text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-100">
                <span className="sr-only">Open options</span>
                <Icon className="h-4 w-4" aria-hidden="true"/>
            </Menu.Button>
            </span>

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
                    className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
                >
                    <div className="py-1">
                        {items.map((item) => (
                            <Menu.Item key={item.key} onClick={e=>{e.stopPropagation();e.preventDefault()}}>
                                {({active }) => (
                                    <div
                                        onClick={item.onClick}
                                        className={classNames(
                                            active ? 'bg-gray-100 text-gray-900' : 'text-gray-700',
                                            'block px-4 py-2 text-sm flex'
                                        )}
                                    >
                                        {item.icon && <item.icon className="h-4 w-4 mr-1"/>}
                                        {item.label}
                                    </div>
                                )}
                            </Menu.Item>
                        ))}
                    </div>
                </Menu.Items>
            </Transition>
        </Menu>
    )
}