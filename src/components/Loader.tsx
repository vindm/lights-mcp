import {ArrowPathIcon} from "@heroicons/react/20/solid";

export default function Loader() {
    return <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 mt-10">
        <ArrowPathIcon className={"animate-spin h-5 w-5 text-gray-500 mx-auto"}/>
    </div>
}