'use client'
import {Item, Menu, MenuTrigger, Popover} from "react-aria-components";
import Button from "./Button.tsx";
import {CheckIcon} from "@heroicons/react/20/solid";
import {classNames} from "../utils/classNames.tsx";

type MetricAddButtonProps = {
    disabled?: boolean;
    buttonProps?: any;
    label: React.ReactNode;
    value: Set<string>;
    onChange: (selectedKeys: Set<string>) => void;
    options: { value: string; label: string }[];
}
export function MultiSelectMenuButton(props: MetricAddButtonProps) {
    return <MenuTrigger>
        <Button
            className="inline-flex justify-between items-center gap-x-1.5"
            isDisabled={!!props.disabled}
            color="default"
            {...props.buttonProps}
        ><>
            {props.label}
        </>
        </Button>
        {!props.disabled && <Popover className="overflow-y-auto border border-neutral-3">
            <Menu
                selectionMode="multiple"
                selectedKeys={props.value}
                onSelectionChange={props.onChange}
                className="rounded-md bg-white shadow-lg "
            >
                {props.options.map(it => (
                        <Item id={it.value} className="text-sm pl-2 pr-5 py-1 cursor-pointer flex gap-1.5">
                            {({isSelected}) => (
                                <>
                                    {isSelected
                                        ? <CheckIcon className="h-5 w-5 text-gray-400"/>
                                        : <div className="h-5 w-5 inline-block"></div>}
                                    <span className={classNames(isSelected && "text-gray-400")}>{it.label}</span>
                                </>
                            )}
                        </Item>
                    )
                )}
            </Menu>
        </Popover>}

    </MenuTrigger>

}