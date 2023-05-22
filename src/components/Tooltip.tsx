import React from "react";

export default function Tooltip(props) {
    return   <div className="relative flex flex-col items-center group">
        {props.children}
        <div className="absolute bottom-0 flex flex-col items-center hidden mb-6 group-hover:flex">
                        <span
                            className="relative z-10 p-2 text-xs leading-none text-white whitespace-pre-wrap bg-black shadow-lg">{props.text}</span>
            <div className="w-3 h-3 -mt-2 rotate-45 bg-black"></div>
        </div>
    </div>


}