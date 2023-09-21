'use client'
import AuthenticationLayout from "../AuthenticationLayout.tsx";
import {classNames} from "../../utils/classNames.tsx";
import {useWorkspace} from "../../context/session/hooks/useWorkspace.tsx";
import {useGetWorkspaces} from "../../api/workspace.tsx";
import {Workspace} from "../../types/Workspace.tsx";
import CreateWorkspaceScreen from "./CreateWorkspaceScreen.tsx";


export default function SelectWorkspaceScreen(){
    const {data, isLoading, isSuccess} = useGetWorkspaces()
    const [workspace, setWorkspace] = useWorkspace()
    if(isSuccess && data?.length === 0){
        return <CreateWorkspaceScreen/>
    }

    return  <AuthenticationLayout header="Select your workspace">
        {isLoading && <div>Loading workspaces...</div>}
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