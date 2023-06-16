import React, {ReactNode, useState} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {objectHash} from "../utils/objectHash.tsx";
import {getFacebookAdCreativeAsset, getModelQueryResult} from "../api/datamodel.tsx";
import {findFirstNonNull} from "../findFirstNonNull.tsx";
import Sidebar from "./Sidebar.tsx";
import {getWorkflowStatusApi, startWorkflowApi} from "../api/workflow.tsx";
import {useWorkspace} from "../context/session/hooks/useWorkspace.tsx";

declare const FB: any;

interface AdBreakdownSidbarProps {
    data: any;
    setData: (data: any)=>void;
    breakdown: string;

}
export default function AdBreakdownSidebar(props: AdBreakdownSidbarProps): ReactNode{
    const data = props.data;
    const breakdown = props.breakdown;
    const workspace = useWorkspace()[0]

    const {data: assets} = useQuery({
        queryKey: ["sidebarVideoQuery", objectHash(data)],
        queryFn: () => {
            if (data == null) return Promise.resolve(null)
            const query = [
                {name: breakdown, type: "FILTER", sql: `$FIELD = '${data[breakdown]}'`},
            ]
            return getFacebookAdCreativeAsset({workspaceId: workspace.id, query})
        }
    })



    const {data: workflowStatus} = useQuery({
        queryKey: ["workflowStatus", assets && assets[0].creativeId],
        queryFn: () => {
            if(!assets||assets.length == 0) return Promise.resolve(null)
          return getWorkflowStatusApi("meta-ad-creative-"+assets[0]?.creativeId)
        }
    })


    const queryClient = useQueryClient()
    const startWorkflow = useMutation({
        mutationFn: (creativeId) => {
            if (creativeId == null) return Promise.reject("No report id");
            return startWorkflowApi({metaCreativeId: creativeId, workspaceId: workspace.id, workflowId: `meta-ad-creative-${creativeId}`})
        },
        onSuccess: (data) => {
            //queryClient.invalidateQueries({queryKey: ['report', params.uuid]})
            queryClient.invalidateQueries({queryKey: [workflowStatus, assets[0]?.creativeId]})
        }
    })


    return <Sidebar open={!!data} handleClose={()=>props.setData(null)} title={data && data[breakdown]}>
        <RenderAssets assets={assets}/>
        <b>Workflow status:</b> {workflowStatus?.status}
        {workflowStatus?.status == "NOT_STARTED" && <button className="inline-flex justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50" onClick={()=>startWorkflow.mutateAsync(sidebarImgVideoQuery?.creativeId)}>Start workflow</button>}
    </Sidebar>

}

function RenderAssets(props){
    const assets = props.assets;
    const [assetIndex, setAssetIndex] = useState(0)
    if(assets == null) {
        return <></>
    }
    return <div className="w-full">
        <SelectMenu name="asset" options={assets.map((a, i)=>{return {label: a.title, value: i}})} onChange={(v)=>setAssetIndex(parseInt(v))}/>
        <RenderAsset asset={assets[assetIndex]}/>
    </div>


}
function SelectMenu(props){
    return <div>
        <select
            id={props.name}
            name={props.name}
            className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
            defaultValue={props.defaultValue}
            onChange={(e) => props.onChange(e.target.value)}
        >
            {props.options.map(o=>{
                return <option value={o.value}>{o.label}</option>
            })}
        </select>
    </div>
}

function RenderAsset(props){
    const asset = props.asset;
    if(asset == null) {
        return <></>
    }
    if(asset.type == "video"){
        return <div dangerouslySetInnerHTML={{__html: asset.embedHtml}} className="w-full video-wrapper"/>
    }
    if(asset.type == "image"){
        return <img src={asset.source} className="w-full"/>
    }
    return <></>

}