import {Fragment, useState} from 'react'
import {Menu, Transition} from '@headlessui/react'
import {UsersIcon, PlusIcon, ArrowRightOnRectangleIcon} from "@heroicons/react/24/outline";
import CreateWorkspaceModal from "./CreateWorkspaceModal/CreateWorkspaceModal.tsx";
import {useQuery} from "@tanstack/react-query";
import {getWorkspaces} from "../api/workspace.tsx";

import {useWorkspace} from "../context/session/hooks/useWorkspace.tsx";
import {useCognitoLogout} from "../context/session/hooks/useCognitoLogout.tsx";

function classNames(...classes) {
    return classes.filter(Boolean).join(' ')
}

export default function WorkspaceDropdown(props) {
    const [createWorkspaceModalOpen, setCreateWorkspaceModalOpen] = useState(false)
    const {data, isLoading} = useQuery({
        queryKey: ["getWorkspaces"],
        queryFn: getWorkspaces
    })
    const logout = useCognitoLogout()



    const [workspace, setWorkspace] = useWorkspace()
    return (
        <>
            <CreateWorkspaceModal show={createWorkspaceModalOpen} setOpen={setCreateWorkspaceModalOpen} onSubmit={(data)=>console.log(data)}/>
            <Menu as="div" className="relative inline-block text-left">
                <div>
                    <Menu.Button
                        className="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-gray-700 hover:bg-gray-50 hover:text-indigo-600">

                        <UsersIcon
                            className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-indigo-600"
                            aria-hidden="true"
                        />
                        {workspace?.name||"Select Workspace"}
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
                        className="absolute -top-2 transform -translate-y-full divide-y divide-gray-100  left-0 z-10 mt-2 w-56 origin-bottom-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                        <div className="py-1">
                            {(data||[]).map(it=><Menu.Item>
                                {({active}) => (
                                    <a
                                        onClick={() => setWorkspace(it)}
                                        className={classNames(
                                            active ? 'bg-gray-100 text-gray-900' : 'text-gray-700',
                                            'group flex items-center px-4 py-2 text-sm'
                                        )}
                                    >
                                        <UsersIcon className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500"/>
                                        {it.name}
                                    </a>
                                )}
                            </Menu.Item>)}
                            <Menu.Item>
                                {({active}) => (
                                    <a
                                        onClick={() => setCreateWorkspaceModalOpen(true)}
                                        className={classNames(
                                            active ? 'bg-gray-100 text-gray-900' : 'text-gray-700',
                                            'group flex items-center px-4 py-2 text-sm'
                                        )}
                                    >
                                        <PlusIcon className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500"/>
                                        Create workspace
                                    </a>
                                )}
                            </Menu.Item>
                        </div>
                        <div className="py-1">
                                <Menu.Item>
                                    {({active}) => (
                                        <button
                                            onClick={logout}
                                            className={classNames(
                                                active ? 'bg-gray-100 text-gray-900' : 'text-gray-700',
                                                'group flex items-center px-4 py-2 text-sm'
                                            )}
                                        >
                                            <ArrowRightOnRectangleIcon
                                                className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500"/>
                                            Sign out
                                        </button>
                                    )}
                                </Menu.Item>
                        </div>
                    </Menu.Items>
                </Transition>
            </Menu>
        </>
    )
}
