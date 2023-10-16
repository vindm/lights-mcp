import {AdBreakdownResult} from "#/src/api/datamodel";
import Loader from "#/src/components/Loader";
import {AnimatePresence, motion} from "framer-motion";

type LoadingScreenProps = {
    height: number,
    queryResult: AdBreakdownResult | undefined
}

export function LoadingScreen(props: LoadingScreenProps) {
    const {queryResult} = props
    const {completed, percentage, status} = queryResult || {}
    const statusText = parseToNaturalLanguage(status || "")
    const statusPercentage = (percentage == undefined || percentage == 1) ? "" : `${Math.round((percentage || 0) * 100)} %`

    return <AnimatePresence>
        {!completed && <motion.div
            className="bg-white bg-opacity-60 opacity-0 absolute left-0 right-0 top-0 bottom-0"
            transition={{
                layout: {
                    type: "spring",
                },
                duration: 0.5,
            }}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
        >
            <div className="absolute h-10 w-full m-auto left-0 right-0"
                 style={{height: `${props.height}px`, marginTop: `${props.height / 3}px`}}>
                <Loader/>
                <div className="text-sm text-center mt-2 ">{statusText} </div>
                <div className="text-xs text-center">{statusPercentage}</div>
            </div>
        </motion.div>}
    </AnimatePresence>
}

function parseToNaturalLanguage(s: string) {
    // Split by underscore
    const words = s.split('_');

    // Convert to title case
    const titleCased = words.map((word: string, index: number) => {
        if (index == 0) {
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        }
        return word.toLowerCase()
    }).join(' ');

    // Check for certain keywords to add ellipsis or other punctuation
    if (titleCased.includes("Fetching")) {
        return titleCased + "...";
    } else if (titleCased.includes("Completed")) {
        return titleCased;
    } else {
        return titleCased;
    }
}