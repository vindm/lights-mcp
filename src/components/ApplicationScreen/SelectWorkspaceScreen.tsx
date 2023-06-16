import AuthenticationLayout from "../AuthenticationLayout.tsx";
import {classNames} from "../../utils/classNames.tsx";
import {useWorkspace} from "../../context/session/hooks/useWorkspace.tsx";
import {useQuery} from "@tanstack/react-query";
import {getWorkspaces} from "../../api/workspace.tsx";


export default function SelectWorkspaceScreen(props){
    const {data, isLoading} = useQuery({
        queryKey: ["getWorkspaces"],
        queryFn: getWorkspaces
    })
    const [workspace, setWorkspace] = useWorkspace()

    return  <AuthenticationLayout header="Select your workspace">
        {isLoading && <div>Loading workspaces...</div>}
        <ul role="list" className="ml-1 w-full">
            {(data||[]).map((item) => {
                return <li key={item.name}
                           className={classNames("w-full border-t last:border-b ")}>
                    <button
                        type="button"
                        onClick={() => setWorkspace(item)}
                        className={classNames(
                            item.current ? 'bg-gray-50 text-indigo-600' : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50',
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