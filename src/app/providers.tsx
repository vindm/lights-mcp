'use client'

import amplifyConfig from "#/src/config/amplifyConfig";
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import {SessionProvider} from "#/src/context/session/SessionContext";
import {useState} from 'react';
import {Amplify} from "aws-amplify";

Amplify.configure({Auth: amplifyConfig, ssr: true})

export default function Providers({children}) {
    const [queryClient] = useState(() => new QueryClient())

    return (
        <SessionProvider>
            <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
        </SessionProvider>
    )
}

