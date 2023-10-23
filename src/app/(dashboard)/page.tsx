'use client'
import {useAdPlatformBreakdownModel} from "../../hooks/useAdPlatformBreakdownModel";
import {useWorkspace} from "../../context/session/hooks/useWorkspace";
import {classNames} from "#/src/utils/classNames";
import {platformOptions} from "#/src/constants/PlatformOptions";
import {AlertComponent} from "#/src/components/AlertComponent";
import {RocketLaunchIcon} from "@heroicons/react/20/solid";
import {useGetAdAccountsImportStatus} from "#/src/api/workspace";
import Loader from "#/src/components/Loader";


function Page() {
    const model = useAdPlatformBreakdownModel({})
    const modelValue = model.modelData
    const workspace = useWorkspace()[0]!
    const workAdAccountImportQuery = useGetAdAccountsImportStatus()

    //const [modalData, setModalData] = useState<any | null>(null)
    return (
        <div className={"h-screen"}>
            <h1 className="w-full mb-4 bg-transparent text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl">Home</h1>
            <p className="text-sm text-gray-500">
                Welcome to Superads, simple and powerful ad analytics that helps everyone make better decisions. Get
                started by creating a report!
            </p>
            <div className="mt-4 mb-4">
                <AlertComponent symbol={RocketLaunchIcon}>
                    After the import of ads is completed, you'll be able to build reports instant without loading, as it
                    will be powered by Superads' data platform.
                </AlertComponent>
            </div>
            <h3 className="mt-4 mb-4 text-sm">Connected accounts:</h3>
            <div>
                {workAdAccountImportQuery.isLoading && <div>
                    <Loader/>
                </div>}
                {workAdAccountImportQuery.data?.map(adAccount => {
                    const platform = platformOptions.find(it => it.value == adAccount.type)
                    const percentage = Math.ceil(adAccount.importResult.percentage * 100)
                    return <div className="flex border-t border-b border-neutral-3 p-2 gap-2 items-center">
                        <div className="flex-1 text-sm flex gap-1 items-center">
                            <img className="w-6 h-6" src={platform!.imgSrc}/>
                            {adAccount.adsAccountName} ({adAccount.adsAccountId})
                        </div>
                        <div className="w-60 flex gap-2">
                            <div className="text-sm">Imported {percentage} %</div>
                            <Progressbar className="flex-1" percentage={percentage}/>
                        </div>
                    </div>
                })}
            </div>


        </div>
    )
}

function Progressbar(props) {
    const percentage = props.percentage
    return <div className={classNames("bg-gray-200 rounded-full dark:bg-gray-200", props.className)}>
        <div
            className="h-full bg-primary-5 text-xs font-medium text-primary-1 text-center p-0.5 leading-none rounded-full"
            style={{width: `${percentage}%`}}></div>
    </div>
}

export default Page
