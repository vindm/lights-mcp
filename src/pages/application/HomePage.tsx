import './Home.css'
import React from "react";

import {useWorkspace} from "../../context/session/hooks/useWorkspace.tsx";

const facebookModel = "facebookAdsModel"

function HomePage() {
    const workspace = useWorkspace()[0]


    if(!workspace) return <div>Please select an ad account</div>


    return (
        <div>
            <h1 className="w-full mb-4 bg-transparent text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl">Home</h1>
            <p className="text-gray-700">Here you can get a high level overview of all your ad accounts. Create an report to dig more in the details.</p>
        </div>
    )
}

export default HomePage
