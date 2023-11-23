import React from "react";
import {Credentials, SessionContext} from "../SessionContext";

const useTemporaryCredentials = (): [(Credentials | null), ((v: (Credentials | null)) => void)] => {
    const context = React.useContext(SessionContext);
    if (context === null) {
        throw new Error('useSessionUser must be used within a SessionProvider');
    }
    return [context.temporaryCredentials, context.setTemporaryCredentials];
}
export {useTemporaryCredentials};
