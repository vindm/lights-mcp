import {Menu, Transition} from "@headlessui/react";
import {classNames} from "../utils/classNames.tsx";
import {Fragment, useCallback} from "react";
import {FunnelIcon, PlusIcon, TrashIcon, XMarkIcon} from "@heroicons/react/24/outline";
import DefaultDropdown from "./DefaultDropdown.tsx";
import Button from "./Button.tsx";
import {Controller, useFieldArray, useForm} from "react-hook-form";
import {index} from "d3-array";

function generateRandomString(length) {
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let randomString = '';

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        randomString += charset[randomIndex];
    }

    return randomString;
}

const FIELDNAME_OPTIONS = [
    {label: "Ad name", value: "adName"},
    {label: "Ad id", value: "adId"},
    {label: "Adset name", value: "adsetName"},
    {label: "Adset id", value: "adsetId"},
    {label: "Campaign name", value: "campaignName"},
    {label: "Campaign id", value: "campaignId"},
]

const STRING_OPERATORS = [
    {label: "equals", value:"EQUALS"},
    {label: "not equals", value:"NOT_EQUALS"},
    {label: "contains", value:"CONTAINS"},
    {label: "not contains", value:"NOT_CONTAINS"},
]

const defaultValue = {
    operator: "AND",
    conditions: []
}
export default function AdBreakdownFilterButton(props) {
    const {
        control,
        register,
        reset,
        getValues,
        handleSubmit,
        formState: {
           isValid,
           isSubmitting
        }
    } = useForm({
        defaultValues: {
            ...defaultValue,
            ...(props.value && props.value[0])
        }
    });
    const {append, prepend, remove} = useFieldArray({
        control, // control props comes from useForm (optional: if you are using FormContext)
        name: "conditions", // unique name for your Field Array
    });

    function firstColumn(index: number) {
        if (index == 0) {
            return "Where"
        }
        if (index == 1) {
            const options = [
                {label: "and", value: "AND"},
                {label: "or", value: "OR"}
            ]
            return <Controller
                name="operator"
                control={control}
                render={({field}) => (
                    <DefaultDropdown buttonProps={{size: "xs"}}
                                     options={options}
                                     {...field}
                    />
                )}
            />
        } else {
            return getValues("operator").toLowerCase()
        }
    }

    const addCondition = useCallback(() => {
        append({})
    }, [])

    const removeCondition = useCallback((index) => {
        remove(index);
    }, [])

    const save = useCallback(handleSubmit((form) => {
        props.onChange([form])
    }), [handleSubmit])

    const removeValues = useCallback((e)=>{
        e.preventDefault();
        e.stopPropagation();
        reset(defaultValue)
        props.onChange([{...defaultValue}])
    }, [])

    const filterArray = (Array.isArray(props.value)?props.value:[props.value])
    const appliedFilters = ((filterArray||[]).map((it:any)=>it.conditions)||[]).flat().length

    return (
        <Menu as="div" className={classNames(" inline-block text-left relative", props.className)}>
            <div>
                <Button
                    color="default"
                    component={Menu.Button}
                    disabled={!!props.disabled}
                    className="inline-flex w-full justify-center items-center gap-x-1.5"
                ><>
                    {appliedFilters == 0 && <><FunnelIcon className="-mr-1 h-5 w-5 text-gray-400" aria-hidden="true"/> Add filter</>}
                    {appliedFilters == 1 && <><FunnelIcon className="-mr-1 h-4 w-4 text-gray-400" /> {appliedFilters} filter applied</>}
                    {appliedFilters > 1 && <><FunnelIcon className="-mr-1 h-4 w-4 text-gray-400" /> {appliedFilters} filters applied</>}
                    {appliedFilters > 0 && <XMarkIcon className="-mr-1 h-5 w-5 text-gray-400 cursor-pointer" aria-hidden="true"
                                                      onClick={removeValues}/>}
                </>
                </Button>
            </div>

            <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
            >
                <Menu.Items
                    className="w-[32rem] absolute right-0 z-10 p-2 mt-2 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
                >
                    <form onSubmit={save}>
                    <table className="table-auto w-full">
                        <tbody>
                        {getValues("conditions").map((it, index) => <tr key={it.key}>
                            <td className="text-xs p-2">{firstColumn(index)}</td>
                            <td>
                                <Controller
                                    name={`conditions.${index}.fieldName`}
                                    rules={{required: true}}
                                    control={control}
                                    render={({field}) => (
                                        <DefaultDropdown buttonProps={{size: "xs"}}
                                                         options={FIELDNAME_OPTIONS}
                                                         {...field}
                                                         className="w-full"/>
                                    )}
                                />
                            </td>
                            <td>
                                <Controller
                                    name={`conditions.${index}.operator`}
                                    control={control}
                                    rules={{required: true}}
                                    render={({field}) => (
                                        <DefaultDropdown buttonProps={{size: "xs"}}
                                                         options={STRING_OPERATORS}
                                                         {...field}
                                                         className="w-full"/>
                                    )}
                                />
                            </td>
                            <td><input type="text"
                                       {...register(`conditions.${index}.value`)}
                                       className="block text-xs border-0 bg-transparent py-1 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 "/>
                            </td>
                            <td><TrashIcon className="w-4 h-4 cursor-pointer"
                                                         onClick={() => removeCondition(index)}/></td>
                        </tr>)}

                        </tbody>
                    </table>
                    <Button size="sm" color="default" className="text-xs m-2 cursor-pointer" onClick={addCondition}>+ Add condition</Button>
                    <div className="flex justify-end gap-2 content-baseline">
                        <div className="text-sm text-red-500">{!isValid && "Some fields are not filled out"}</div>
                        <Menu.Item>
                        <Button color="primary" type="submit" isLoading={isSubmitting}>Save</Button>
                        </Menu.Item>
                    </div>
                    </form>
                </Menu.Items>
            </Transition>
        </Menu>
    )
}
