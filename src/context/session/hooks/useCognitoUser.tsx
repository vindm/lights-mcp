import React from "react";
import {SessionContext} from "../SessionContext";


const useCognitoUser = () => {
    const context = React.useContext(SessionContext);
    if (context === null) {
        throw new Error('useSessionUser must be used within a SessionProvider');
    }
    return context.cognitoUser;
}
export {useCognitoUser};