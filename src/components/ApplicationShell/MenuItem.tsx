'use client'
import Link from "next/link";
import {usePathname} from "next/navigation";
import {ComponentType, ReactNode} from "react";
import {classNames} from "../../utils/classNames";


export function UiMenuItem(props: { component: ComponentType<any>, current: boolean , children: ReactNode|ReactNode[], [props: string]: any}) {
    const {component: Component = 'div', current, children, ...rest} = props
    return <Component
        {...rest}
        className={classNames(
            current
                ? 'text-gray-100 bg-primary-5'
                : 'text-gray-100 hover:bg-primary-6',
            'group flex items-center gap-x-1 rounded-md p-1 text-sm leading-6 font-semibold cursor-pointer'
        )}
    >
        {children}
    </Component>

}

export function UiIcon(props: { icon: ComponentType<any>, current: boolean }) {
    const {icon: Icon, current, ...rest} = props
    return <Icon
        {...rest}
        className={classNames(
            props.current ? 'text-gray-100' : 'text-gray-100 group-hover:text-font-bold',
            'h-4 w-4 shrink-0'
        )}
        aria-hidden="true"
    />
}

export default function MenuItem(props: { name: string, href: string, icon?: any, current?: boolean, innerRef?: React.Ref<any> }) {
    const {name, href, icon, current, innerRef, ...rest} = props
    const pathname = usePathname()
    return <li key={props.name} {...rest} ref={innerRef}>
        <UiMenuItem current={props.current || pathname == href} component={Link} href={props.href}>
            {props.icon && <UiIcon icon={props.icon} current={props.current||pathname==href}/>}
            {props.name}
        </UiMenuItem>
    </li>

}