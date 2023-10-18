'use client'
import {NoSymbolIcon} from "@heroicons/react/20/solid";
import {ComponentType} from "react";

interface AlertComponentProps {
    symbol?: ComponentType,
  children: React.ReactNode|React.ReactNode[]|string;
}
export function AlertComponent(props: AlertComponentProps) {
    const Symbol = props.symbol || NoSymbolIcon
    return <div className="rounded-md bg-callout-2 p-4">
        <div className="flex">
            <div className="flex-shrink-0">
                <Symbol className="h-5 w-5 text-callout-6"/>
            </div>
            <div className="ml-3">
                <p className="text-sm font-medium text-gray-800">{props.children}</p>
            </div>
        </div>
    </div>
}