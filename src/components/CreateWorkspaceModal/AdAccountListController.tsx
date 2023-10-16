'use client'
import {useCallback, useState} from "react";
import fbLoginConfig from "../../config/fbLoginConfig";
import metaIcon from "../../assets/meta.svg";
import tiktokIcon from "../../assets/tiktok.svg";
import {ConnectWithFacebookModal} from "./ConnectWithFacebookModal";
import {classNames} from "../../utils/classNames";

declare const FB: any;

type Platform = "META" | "TIKTOK"
interface AdModals {
   "META"?: boolean,
    "TIKTOK"?: boolean
}
interface AdAccessToken{
    "META"?: string,
    "TIKTOK"?: string
}

type AdAccountListControllerProps = {
    className?: string;
    control: any;
    value?: Array<any>;
};

type FacebookData = {
    authResponse: {
        accessToken: string;
        userID: string;
        expiresIn: number;
        signedRequest: string;
        graphDomain: string;
        data_access_expiration_time: number;
    };
    status: "connected" | "not_authorized" | "unknown";
};

export function AdAccountListController(props: AdAccountListControllerProps) {

    const [adModals, setAdModals] = useState<AdModals>({})


    const setAdModal = (key: Platform, value: boolean) => setAdModals(prev => ({...prev, [key]: value}))
    const [accessTokens, setAccessTokens] = useState<AdAccessToken>({})
    const setAccessToken = (key: Platform, value: string) => setAccessTokens(prev =>({...prev, [key]: value}))


    const fbLogin = useCallback((e) => {
        e.preventDefault()
        FB.login(function (response: FacebookData) {
            if (response.status === 'connected') {
                setAdModal("META", true)
                setAccessToken("META", response.authResponse.accessToken)
                console.log('Logged in.');
            } else {
                console.log('Not logged in.');
            }
        }, fbLoginConfig);
    }, [])

    const adAccounts = [
        {name: 'Meta', key: "META", icon: metaIcon.src, onClick: fbLogin},
        {
            name: 'Tiktok (coming soon)',
            key: "TIKTOK",
            icon: tiktokIcon.src,
            onClick: () => setAdModal("TIKTOK", true),
            disabled: true
        },
    ]

    return (
        <>
            {adModals["META"] &&
                <ConnectWithFacebookModal show={true}
                                          setOpen={(state: boolean) => setAdModal("META", state)}
                                          accessToken={accessTokens["META"]}
                                          control={props.control}
                />}
            <div className={classNames("flex flex-1 flex-col", props.className)} aria-label="Sidebar">
                <ul role="list" className="ml-1 mr-1">
                    {adAccounts.map((item) => {
                        const connected = (props.value || []).findIndex(it => it.type == item.key) != -1;
                        return <li key={item.name}
                                   className={classNames("w-full", connected && "bg-gray-200", item.disabled && "cursor-default opacity-50")}>
                            <button
                                type="button"
                                onClick={item.onClick}
                                className={classNames(
                                    'w-full text-gray-700 hover:text-indigo-600 hover:bg-gray-50',
                                    'group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold'
                                )}
                            >
                                <img
                                    src={item.icon}
                                    className={classNames(
                                         'text-gray-400 group-hover:text-indigo-600',
                                        'h-6 w-6 shrink-0'
                                    )}
                                    aria-hidden="true"
                                />
                                {item.name}
                                {connected ? (
                                    <span
                                        className="ml-auto w-9 min-w-max whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-center text-xs font-medium leading-5 text-gray-600 ring-1 ring-inset ring-gray-200"
                                        aria-hidden="true"
                                    >
                                    Connected
                                    </span>
                                ) : null}
                            </button>
                        </li>
                    })}
                </ul>
            </div>
        </>
    )
}