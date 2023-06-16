import {Fragment, useState} from 'react'
import {Dialog, Menu, Transition} from '@headlessui/react'
import {Bars3Icon, HomeIcon, PlusIcon, XMarkIcon,} from '@heroicons/react/24/outline'
import Genie from "../../assets/genie.png"
import WorkspaceDropdown from "../WorkspaceDropdown.tsx";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {createReportApi, getReportsApi} from "../../api/report.tsx";
import {useWorkspace} from "../../context/session/hooks/useWorkspace.tsx";
import {useLocation, useNavigate} from "react-router-dom";
import MenuItem from "./MenuItem.tsx";
import ReportMenuItems from "./ReportMenuItems.tsx";
import {classNames} from "../../utils/classNames.tsx";


export default function ApplicationShell(props) {
    const {pathname} = useLocation()
    const navigate = useNavigate()
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const workspace = useWorkspace()[0]
    const {data: reports = [], isLoading} = useQuery({
        queryKey: ["reports", workspace?.id],
        queryFn: () => {
            if (workspace?.id == null) return
            return getReportsApi(workspace?.id)
        }
    });

    const minPosition = reports.length > 0 ? Math.min(...reports.map(it => it.position)) : 1

    const queryClient = useQueryClient()
    const createReport = useMutation({
        mutationFn: (type) => createReportApi({type, workspaceId: workspace?.id, position: minPosition - 1}),
        onSuccess: (report) => {
            if(report.type == "REPORT") {
                navigate("/report/" + report.id)
            }
            queryClient.invalidateQueries({queryKey: ['reports', workspace?.id]})
        }
    })


    const createOptions = [{
        label: "Create report",
        onClick: () => createReport.mutate("REPORT")
    }, {
        label: "Create folder",
        onClick: () => createReport.mutate("FOLDER")
    }]

    return (
        <>

            <div>
                <Transition.Root show={sidebarOpen} as={Fragment}>
                    <Dialog as="div" className="relative z-20 lg:hidden" onClose={setSidebarOpen}>
                        <Transition.Child
                            as={Fragment}
                            enter="transition-opacity ease-linear duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="transition-opacity ease-linear duration-300"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <div className="fixed inset-0 bg-gray-900/80"/>
                        </Transition.Child>

                        <div className="fixed inset-0 flex">
                            <Transition.Child
                                as={Fragment}
                                enter="transition ease-in-out duration-300 transform"
                                enterFrom="-translate-x-full"
                                enterTo="translate-x-0"
                                leave="transition ease-in-out duration-300 transform"
                                leaveFrom="translate-x-0"
                                leaveTo="-translate-x-full"
                            >
                                <Dialog.Panel className="relative mr-16 flex w-full max-w-xs flex-1">
                                    <Transition.Child
                                        as={Fragment}
                                        enter="ease-in-out duration-300"
                                        enterFrom="opacity-0"
                                        enterTo="opacity-100"
                                        leave="ease-in-out duration-300"
                                        leaveFrom="opacity-100"
                                        leaveTo="opacity-0"
                                    >
                                        <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
                                            <button type="button" className="-m-2.5 p-2.5"
                                                    onClick={() => setSidebarOpen(false)}>
                                                <span className="sr-only">Close sidebar</span>
                                                <XMarkIcon className="h-6 w-6 text-white" aria-hidden="true"/>
                                            </button>
                                        </div>
                                    </Transition.Child>
                                    {/* Sidebar component, swap this element with another sidebar if you like */}
                                    <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-6 pb-4">
                                        <div className="flex h-16 shrink-0 items-center">
                                            <img
                                                className="h-8 w-auto"
                                                src={Genie}
                                                alt="Superads"
                                            />
                                            <span className="ml-2 text-indigo-600"></span>
                                        </div>
                                        <nav className="flex flex-1 flex-col">
                                            <ul role="list" className="flex flex-1 flex-col gap-y-7">
                                                <li>
                                                    <ul role="list" className="-mx-2 space-y-1">
                                                        <MenuItem name="Home" href="/home" icon={HomeIcon}
                                                                  current={pathname=="/home"}
                                                        />
                                                    </ul>
                                                    <div className="flex">
                                                        <div
                                                            className="flex-1 text-xs font-semibold leading-6 text-gray-400 -mx-2 mt-2">Reports
                                                        </div>
                                                        <button
                                                            className="flex-0 font-bold text-gray-400 hover:text-indigo-600">+
                                                        </button>
                                                    </div>
                                                    <ReportMenuItems reports={reports}/>
                                                </li>
                                                <li className="mt-auto">
                                                    <WorkspaceDropdown/>
                                                </li>
                                            </ul>
                                        </nav>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </Dialog>
                </Transition.Root>

                {/* Static sidebar for desktop */}
                <div className="hidden lg:fixed lg:inset-y-0 lg:z-10 lg:flex lg:w-72 lg:flex-col">
                    {/* Sidebar component, swap this element with another sidebar if you like */}
                    <div
                        className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white px-6 pb-4">
                        <div className="flex h-16 shrink-0 items-center">
                            <img
                                className="h-8 w-auto"
                                src={Genie}
                                alt="Your Company"
                            />
                            <span className="ml-2 text-indigo-600"></span>

                        </div>
                        <nav className="flex flex-1 flex-col">
                            <ul role="list" className="flex flex-1 flex-col gap-y-7">
                                <li>
                                    <ul role="list" className="-mx-2 space-y-1">
                                        <MenuItem name="Home" href="/home" icon={HomeIcon}
                                                  current={pathname=="/home"}
                                        />
                                    </ul>
                                    <div className="flex">
                                        <div
                                            className="flex-1 text-sm font-semibold leading-6 text-gray-400 -mx-2 mt-2">Reports
                                        </div>
                                        <MenuDropdown icon={PlusIcon}
                                                      items={createOptions}
                                                      className="flex-0 text-sm text-gray-400 hover:text-indigo-600"
                                        />
                                    </div>
                                    <ReportMenuItems reports={reports}/>
                                </li>
                                <li className="mt-auto">
                                    <WorkspaceDropdown/>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>

                <div className="lg:pl-72">
                    <div
                        className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8 lg:hidden">
                        <button type="button" className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
                                onClick={() => setSidebarOpen(true)}>
                            <span className="sr-only">Open sidebar</span>
                            <Bars3Icon className="h-6 w-6" aria-hidden="true"/>
                        </button>

                        {/* Separator */}
                        <div className="h-6 w-px bg-gray-200 lg:hidden" aria-hidden="true"/>

                        <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
                            <div className="relative flex flex-1">
                                <HomeIcon
                                    className="pointer-events-none absolute inset-y-0 left-0 h-full w-5"
                                    aria-hidden="true"
                                />
                                <div className="block w-full py-0 pl-8 pr-0 sm:text-sm align-middle m-auto">HomePage</div>
                            </div>
                        </div>
                    </div>

                    <main className="py-10">
                        <div className="px-4 sm:px-6 lg:px-8">{props.children}</div>
                    </main>
                </div>
            </div>

        </>
    )
}


function MenuDropdown(props) {
    const Icon = props.icon || PlusIcon;
    const items = props.items || [];
    const className = props.className || "";
    return (
        <Menu as="div" className={classNames("relative text-left", className)}>
            <Menu.Button
                className="flex h-full  items-center rounded-full text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-100">
                <span className="sr-only">Open options</span>
                <Icon className="h-4 w-4" aria-hidden="true"/>
            </Menu.Button>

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
                    className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                    <div className="py-1">
                        {items.map((item) => (
                            <Menu.Item key={item.key}>
                                {({active}) => (
                                    <a
                                        onClick={item.onClick}
                                        className={classNames(
                                            active ? 'bg-gray-100 text-gray-900' : 'text-gray-700',
                                            'block px-4 py-2 text-sm'
                                        )}
                                    >
                                        {item.label}
                                    </a>
                                )}
                            </Menu.Item>)
                        )}
                    </div>
                </Menu.Items>
            </Transition>
        </Menu>
    )
}
