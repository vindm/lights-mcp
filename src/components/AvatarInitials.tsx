'use client'
import {classNames} from "../utils/classNames.tsx";


interface AvatarInitialsProps {
   className?: string;
   textClassName?: string;
   name?: string
}
export default function AvatarInitials(props: AvatarInitialsProps){
    const initial = props.name?.length ? props.name.substring(0,1).toUpperCase() : "";
    return <span className={classNames("inline-flex h-5 w-5 items-center justify-center rounded-full ", props.className)}>
        <span className="text-xs font-medium leading-none text-white">{initial}</span>
      </span>
}