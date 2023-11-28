'use client'
import React, {useEffect, useRef, useState} from "react";
import {Modal} from "./Modal";
import {useQuery} from "@tanstack/react-query";
import httpClient from "#/src/api/backendHttpClient";
import VideoJS from "./VideoJS";
import {ParentSize} from "@visx/responsive";

declare const videojs: any;


type VideoPlayerModalProps = {
    adId: string,
    accountId: string,
    onClose: () => void
}

export function VideoPlayerModal(props: VideoPlayerModalProps) {

    const mediaQuery =  useQuery({
        queryKey: ["metaMedia", props.adId, props.accountId],
        queryFn: () => httpClient.get(`/data/meta-assets?adId=${props.adId}&accountId=${props.accountId}`)
    });

    const [assetId, setAssetId] = useState<string>()
    useEffect(()=>{
        if(mediaQuery.isSuccess && mediaQuery.data.length > 0){
            setAssetId(mediaQuery.data[0].id)
        }
    }, [ mediaQuery.isSuccess])

    const asset = assetId?mediaQuery.data.find(v=>v.id==assetId):null

    return (
        <Modal show={true} onClose={props.onClose}>
            {mediaQuery.isLoading && "Loading videos..."}

            {mediaQuery.isSuccess && <>
                <SelectMenu name="asset" defaultValue="0" options={(mediaQuery.data).map((a) => {
                    return {label: a.title, value: a.id}
                })} onChange={(v) => {
                    setAssetId(v)
                }}/>

                {asset && <RenderMedia asset={asset}/>}
            </>}



        </Modal>
    )
}

interface RenderMediaProps {
    asset: {
        type: string;
        source: string;
        embedHtml?: string;
        width: number
        height: number
    };
}

function RenderMedia(props: RenderMediaProps) {
    const asset = props.asset;
    if (asset.type == "VIDEO") {
        if (asset.source) {
            // if source is downloaded, render that
            return <RenderVideoPlayer {...props}/>
        }

        if (asset.embedHtml) {
            // bet that the embeded video is ready
            const parser = new DOMParser();
            const doc = parser.parseFromString(asset.embedHtml, 'text/html');
            const iframe = doc.querySelector('iframe');
            if (iframe) {
                const iframeWidth = iframe.getAttribute('width')!;
                const iframeHeight = iframe.getAttribute('height')!;
                return <ParentSize>
                    {parent => {
                        const width = parent.width
                        const height = (parent.width * parseInt(iframeHeight)) / parseInt(iframeWidth)
                        return <iframe allow={iframe.getAttribute('allow') || undefined}
                                       src={iframe.getAttribute('src') || undefined}
                                       allowFullScreen={true}
                                       height={height}
                                       width={width}
                        />
                    }}
                </ParentSize>
            } else {
                return <div>Could not parse iframe</div>
            }
        }

        return <div>Video not longer available</div>
    }else{
        return <img src={asset.source} width={asset.width} height={asset.height}/>
    }
}

function RenderVideoPlayer(props: RenderMediaProps) {
    const asset = props.asset;
    const playerRef = useRef(null);

    const videoJsOptions = {
        autoplay: true,
        controls: true,
        responsive: true,
        fluid: true,
        sources: [{
            src: asset.source,
            type: 'video/mp4'
        }]
    };

    const handlePlayerReady = (player: any) => {
        playerRef.current = player;

        // You can handle player events here, for example:
        player.on('waiting', () => {
            videojs.log('player is waiting');
        });

        player.on('dispose', () => {
            videojs.log('player will dispose');
        });
    };

    return <VideoJS options={videoJsOptions} onReady={handlePlayerReady}/>


}

interface SelectMenuProps {
    name: string,
    defaultValue: string,
    options: { label: string, value: string }[]

    onChange(v: string): void,
}

function SelectMenu(props: SelectMenuProps) {
    return <div>
        <select
            id={props.name}
            name={props.name}
            className="mt-2 mb-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
            defaultValue={props.defaultValue}
            onChange={(e) => props.onChange(e.target.value)}
        >
            {props.options.map(o => {
                return <option value={o.value}>{o.label}</option>
            })}
        </select>
    </div>
}
