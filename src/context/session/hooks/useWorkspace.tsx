import React from "react";
import {SessionContext} from "../SessionContext.tsx";
import {Workspace} from "../../../types/Workspace.tsx";

const useWorkspace = (): [Workspace|null, (workspace: Workspace)=>void] => {
    const context = React.useContext(SessionContext);
    if (context === null) {
        throw new Error('useWorkspace must be used within a SessionProvider');
    }
    function setWorkspace (workspace: Workspace): void {
        context!.setWorkspace(workspace);
        localStorage.setItem("workspace", JSON.stringify(workspace));
    }
    return [context.workspace, setWorkspace];
}
export {useWorkspace};