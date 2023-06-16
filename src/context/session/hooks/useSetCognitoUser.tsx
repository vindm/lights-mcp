import React from "react";
import {SessionContext} from "../SessionContext.tsx";


const useSetCognitoUser = () => {
    const context = React.useContext(SessionContext);
    if (context === null) {
        throw new Error('useSessionUser must be used within a SessionProvider');
    }
    return context.setCognitoUser;
}
export {useSetCognitoUser};