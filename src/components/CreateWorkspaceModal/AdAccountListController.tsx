import {useCallback, useState} from "react";
import fbLoginConfig from "../../config/fbLoginConfig.tsx";
import metaIcon from "../../assets/meta.svg";
import tiktokIcon from "../../assets/tiktok.svg";
import {ConnectWithFacebookModal} from "./ConnectWithFacebookModal.tsx";
import {classNames} from "../../utils/classNames.tsx";
declare const FB;

type Platform = "FACEBOOK" | "TIKTOK"
type AdModals = Map<Platform, boolean>
type AdAccessToken= Map<Platform, string>

export function AdAccountListController(props) {

    console.log(props)
    const [adModals, setAdModals] = useState<AdModals>(new Map())
    const setAdModal = (key: Platform, value: boolean) => setAdModals(prev => prev.set(key, value))
    const [accessTokens, setAccessTokens] = useState<AdAccessToken>(new Map())
    const setAccessToken = (key: Platform, value: string) => setAccessTokens(prev => prev.set(key, value))


    const fbLogin = useCallback((e) => {
        e.preventDefault()
        FB.login(function (response) {
            console.log(response)
            if (response.status === 'connected') {
                setAdModal("FACEBOOK", true)
                setAccessToken("FACEBOOK", response.authResponse.accessToken)
                console.log('Logged in.');
            } else {
                console.log('Not logged in.');
            }
        }, fbLoginConfig);
    }, [])

    const adAccounts = [
        {name: 'Meta', key: "FACEBOOK", icon: metaIcon, onClick: fbLogin},
        {name: 'Tiktok', key: "TIKTOK", icon: tiktokIcon, onClick: () => setAdModal("TIKTOK", true)},
    ]

    return (
        <>
            {adModals.get("FACEBOOK") &&
                <ConnectWithFacebookModal show={true}
                                          setOpen={(state: boolean) => setAdModal("FACEBOOK", state)}
                                          accessToken={accessTokens.get("FACEBOOK")}
                                          setAccessToken={(token: string) => setAccessToken("FACEBOOK", token)}
                                          control={props.control}
                />}
            <div className={classNames("flex flex-1 flex-col", props.className)} aria-label="Sidebar">
                <ul role="list" className="ml-1 w-full">
                    {adAccounts.map((item) => {
                        const connected = (props.value || []).findIndex(it => it.type == item.key) != -1;
                        return <li key={item.name}
                                   className={classNames("w-full", connected && "bg-gray-200")}>
                            <button
                                type="button"
                                onClick={item.onClick}
                                className={classNames(
                                    item.current ? 'bg-gray-50 text-indigo-600' : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50',
                                    'group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold'
                                )}
                            >
                                <img
                                    src={item.icon}
                                    className={classNames(
                                        item.current ? 'text-indigo-600' : 'text-gray-400 group-hover:text-indigo-600',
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