import React from "react";
import {SessionContext} from "../SessionContext.tsx";

const useWorkspace = () => {
    const context = React.useContext(SessionContext);
    if (context === null) {
        throw new Error('useWorkspace must be used within a SessionProvider');
    }
    function setWorkspace (workspace) {
        context.setWorkspace(workspace);
        localStorage.setItem("workspace", JSON.stringify(workspace));
    }
    return [context.workspace, setWorkspace];
}
export {useWorkspace};