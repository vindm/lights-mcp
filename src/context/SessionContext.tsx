import React from "react";
interface SessionContextType {
    user: any| null;
    workspace: any | null;
    setWorkspace: (workspace: any) => void ;
    setUser: (user: any) => void ;


}

const SessionContext = React.createContext<SessionContextType | null>({
    user: null,
    workspace: null,
    setWorkspace: (workspace) => {console.log(workspace)},
    setUser: (user) => {console.log(user)},

});


const SessionProvider: React.FC = ({children}) => {
    const [user, setUser] = React.useState<any | null>(null);
    const [workspace, setWorkspace] = React.useState<any | null>(null);

    return (
        <SessionContext.Provider value={{user, workspace, setWorkspace, setUser}}>
            {children}
        </SessionContext.Provider>
    );
};

const useWorkspace = () => {
    const context = React.useContext(SessionContext);
    if (context === null) {
        throw new Error('useWorkspace must be used within a SessionProvider');
    }
    return [context.workspace, context.setWorkspace];
}

const useUser = () => {
    const context = React.useContext(SessionContext);
    if (context === null) {
        throw new Error('useUser must be used within a SessionProvider');
    }
    return [context.user, context.setUser];
}

export {SessionProvider, useWorkspace, useUser};