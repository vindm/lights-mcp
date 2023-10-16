'use client'
import {Fragment, useState} from 'react'
import {Menu, Transition} from '@headlessui/react'
import {ArrowRightOnRectangleIcon, PlusIcon} from "@heroicons/react/24/outline";
import CreateWorkspaceModal from "./CreateWorkspaceModal/CreateWorkspaceModal";
import {useGetWorkspaces} from "#/src/api/workspace";

import {useWorkspace} from "../context/session/hooks/useWorkspace";
import {useCognitoLogout} from "../context/session/hooks/useCognitoLogout";
import {classNames} from "../utils/classNames";
import {ChevronDownIcon} from "@heroicons/react/20/solid";
import AvatarInitials from "./AvatarInitials";


type WorkspaceDropdownProps = {
    disableOptions?: boolean
}
export default function WorkspaceDropdown(props: WorkspaceDropdownProps) {
    const [createWorkspaceModalOpen, setCreateWorkspaceModalOpen] = useState(false)
    const {data} = useGetWorkspaces();
    const logout = useCognitoLogout()


    const [workspace, setWorkspace] = useWorkspace()
    return (
        <>
            <CreateWorkspaceModal show={createWorkspaceModalOpen}
                                  setOpen={setCreateWorkspaceModalOpen}
            />
            <Menu as="div" className="relative inline-block text-left w-full">
                <Menu.Button
                    className="mb-2 flex items-center w-full group gap-x-1 rounded-md p-1 text-sm font-bold leading-6 text-gray-700">

                    {workspace?.logo ? <img src={workspace.logo} className="mr-1 h-5 w-5"/> :
                        <AvatarInitials name={workspace?.name} className="bg-gray-400 mr-1"/>}
                    <span className="flex-1 text-left">
                    {workspace?.name || "Select Workspace"}
                    </span>
                    <ChevronDownIcon className="w-4 h-4"/>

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
                        className="absolute top-5 transform divide-y divide-gray-100  left-0 z-10 mt-2 w-56 origin-bottom-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                        <div className="py-1">
                            {(data || []).map(it => <Menu.Item key={it.id}>
                                {({active}) => (
                                    <a
                                        onClick={() => setWorkspace(it)}
                                        className={classNames(
                                            active ? 'bg-gray-100 text-gray-900' : 'text-gray-700',
                                            'group flex items-center px-4 py-2 text-sm cursor-pointer'
                                        )}
                                    >
                                        {it.logo ? <img src={it.logo} className="mr-1 h-5 w-5" />: <AvatarInitials name={it?.name} className="bg-gray-400 mr-1"/>}
                                        {it.name}
                                    </a>
                                )}
                            </Menu.Item>)}
                            {!props.disableOptions && <Menu.Item>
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
                            </Menu.Item>}
                        </div>
                        {!props.disableOptions &&<div className="py-1">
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
                        </div>}
                    </Menu.Items>
                </Transition>
            </Menu>
        </>
    )
}
