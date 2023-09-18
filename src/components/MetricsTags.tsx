import {CheckIcon} from "@heroicons/react/20/solid";
import {PlusIcon, XMarkIcon} from "@heroicons/react/24/outline";
import {classNames} from "../utils/classNames.tsx";
import Button from "./Button.tsx";
import {Button as AriaButton} from "react-aria-components"
import {Item, Menu, MenuTrigger, Popover, Tag, TagGroup, TagList} from "react-aria-components";
import {MultiSelectMenuButton} from "./MultiSelectMenuButton.tsx";

interface Option{
    value: string; label: string
}

type MeasurementTagsProps = {
    value?: Array<string>;
    onChange: (value: Array<string>) => void;
    className?: string;
    colorScale: (value: string) => string;
    options: Array<Option>;
    disabled?: boolean;
};
export default function MetricsTags(props: MeasurementTagsProps) {
    const onChange = (v: any) => {
        props.onChange(Array.of(...v))
    }

    const valueAsSet = new Set(props.value||[])
    const onRemove = (keys: Set<string|number>)=>{
        keys.forEach(key=> valueAsSet.delete(key as string))
        onChange([...valueAsSet])
    }

    const valueAsArray = (props.value || [])
        .map(v => props.options.find(it => it.value == v)!)


    console.log("VALUE", props.value, Array.of(props.value))
    return <TagGroup
        onRemove={onRemove}
        className={classNames(props.className, "flex flex-wrap items-start gap-2")}>
        <TagList className="contents"
                 items={valueAsArray}
        >
            {(item )=>(
                <Button
                    component={Tag}
                    id={item.value}
                    color="default"
                    className="cursor-default [&>div]:flex [&>div]:items-center [&>div]:gap-1">
                    {}
                    <div className="w-4 h-4 inline-block rounded-sm"
                         style={{backgroundColor: props.colorScale(item.value)}}></div>
                    {item.label}
                    <AriaButton slot="remove" className="text-neutral-6">
                        <XMarkIcon className="h-4 w-4"/>
                    </AriaButton>
                </Button>
            )}
        </TagList>

        {!props.disabled && <MultiSelectMenuButton options={props.options}
                                             value={valueAsSet}
                                             label={<> <PlusIcon className="h-5 w-5"/> Add metric</>}
                                             buttonProps={{flex: true}}
                                             onChange={onChange}
        />}
    </TagGroup>
}
