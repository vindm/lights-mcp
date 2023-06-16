import React from "react";
import {SessionContext} from "../SessionContext.tsx";

const useSessionUser = () => {
    const context = React.useContext(SessionContext);
    if (context === null) {
        throw new Error('useSessionUser must be used within a SessionProvider');
    }
    return [context.user, context.setUser];
}
export {useSessionUser};