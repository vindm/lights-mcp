import {Controller, useForm} from "react-hook-form";
import {AdAccountListController} from "../../components/CreateWorkspaceModal/AdAccountListController.tsx";
import {classNames} from "../../utils/classNames.tsx";

export default function WorkspaceDataSourceSettingsPage(){
    const {
        register,
        control,
        handleSubmit,
        reset,
        formState: {errors, isSubmitting}
    } = useForm();

    return <div>
        <h1 className="w-full mb-4 bg-transparent text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl">Data sources</h1>
        <div className="text-sm text-gray-700 mb-2">
            Manage data sources
        </div>
        <form onSubmit={handleSubmit(()=>{console.log("not implemented")})}>
            <label htmlFor="adAccounts"
                   className="block mt-3 text-sm font-medium leading-6 text-gray-900">
                Connect your ad accounts:
            </label>
            <div className="relative mt-2 rounded-md shadow-sm">
                <Controller
                    name="adAccounts"
                    control={control}
                    render={({field}) => (
                        <AdAccountListController
                            className={classNames("w-full rounded-md border-0 py-1.5 ring-1 sm:leading-6", errors.adAccounts ? "text-red-900 ring-inset ring-red-300 placeholder:text-red-300 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm" : "ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm")}
                            control={control}
                            {...field}
                        />)}
                />

            </div>
        </form>
        </div>
}