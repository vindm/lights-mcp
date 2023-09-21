'use client'
/*
  This example requires some changes to your config:

  ```
  // tailwind.config.js
  module.exports = {
    // ...
    plugins: [
      // ...
      require('@tailwindcss/forms'),
    ],
  }
  ```
*/
import {classNames} from "../utils/classNames.tsx";


interface TabsProps {
    items: {
        key: string;
        name: string;
        href: string;
        icon: React.ComponentType<any>;
    }[];
    current: string;
    setCurrent: (key: string) => void
}

export default function Tabs(props: TabsProps) {
    const items = props.items;
    const current = props.current;
    return (
        <div>
            <div className="sm:hidden">
                <label htmlFor="tabs" className="sr-only">
                    Select a tab
                </label>
                {/* Use an "onChange" listener to redirect the user to the selected tab URL. */}
                <select
                    id="tabs"
                    name="tabs"
                    className="block w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                    defaultValue={items.find((tab) => tab.key == current)!.name}
                >
                    {items.map((tab) => (
                        <option key={tab.name}>{tab.name}</option>
                    ))}
                </select>
            </div>
            <div className="hidden sm:block">
                <div className="border-b border-gray-200 mb-2">
                    <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                        {items.map((tab) => (
                            <a
                                key={tab.name}
                                onClick={()=> props.setCurrent(tab.key)}
                                href={tab.href}
                                className={classNames(
                                    tab.key == current
                                        ? 'border-indigo-500 text-indigo-600'
                                        : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700',
                                    'cursor-pointer group inline-flex items-center border-b-2 py-4 px-1 text-sm font-medium'
                                )}
                                aria-current={tab.key == current ? 'page' : undefined}
                            >
                                <tab.icon
                                    className={classNames(
                                        tab.key == current ? 'text-indigo-500' : 'text-gray-400 group-hover:text-gray-500',
                                        '-ml-0.5 mr-2 h-5 w-5'
                                    )}
                                    aria-hidden="true"
                                />
                                <span>{tab.name}</span>
                            </a>
                        ))}
                    </nav>
                </div>
            </div>
        </div>
    )
}
