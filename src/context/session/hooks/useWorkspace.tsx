import React from "react";
import {SessionContext} from "../SessionContext.tsx";

const useWorkspace = () => {
    const context = React.useContext(SessionContext);
    if (context === null) {
        throw new Error('useWorkspace must be used within a SessionProvider');
    }
    return [context.workspace, context.setWorkspace];
}
export {useWorkspace};