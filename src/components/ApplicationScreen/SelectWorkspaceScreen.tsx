'use client'
import AuthenticationLayout from "../AuthenticationLayout";
import {classNames} from "../../utils/classNames";
import {useWorkspace} from "../../context/session/hooks/useWorkspace";
import {useGetWorkspaces} from "#/src/api/workspace";
import {Workspace} from "../../types/Workspace";
import CreateWorkspaceScreen from "./CreateWorkspaceScreen";
import React, {useEffect} from "react";
import Loader from "#/src/components/Loader";


export default function SelectWorkspaceScreen(){
    const {data, isLoading, isSuccess} = useGetWorkspaces()
    const [workspace, setWorkspace] = useWorkspace()

    useEffect(() => {
        if (data?.length === 1 && !workspace) {
            setWorkspace(data[0])
        }
    }, [workspace, data]);


    if(isSuccess && data?.length === 0){
        return <CreateWorkspaceScreen/>
    }

    if (isLoading || data?.length === 1) {
        return <AuthenticationLayout header="Select your workspace">
            <Loader/>
        </AuthenticationLayout>
    }

    return  <AuthenticationLayout header="Select your workspace">
        <ul role="list" className="ml-1 w-full">
            {(data||[]).map((item: Workspace) => {
                return <li key={"workspace-" + item.id}
                           className={classNames("w-full border-t last:border-b ")}>
                    <button
                        type="button"
                        onClick={() => setWorkspace(item)}
                        className={classNames(
                            workspace == item? 'bg-gray-50 text-indigo-600' : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50',
                            'w-full group flex gap-x-3 p-2 text-sm leading-6 font-semibold'
                        )}
                    >
                        {item.name}
                    </button>
                </li>
            })}
        </ul>
    </AuthenticationLayout>
}