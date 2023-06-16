import {NavLink, useLocation} from "react-router-dom";
import {ComponentType, HTMLFactory, ReactComponentElement, ReactElement, ReactNode} from "react";

function classNames(...classes) {
    return classes.filter(Boolean).join(' ')
}

export function UiMenuItem(props: { component: ComponentType<any>, current: boolean , children: ReactNode|ReactNode[]}) {
    const {component: Component = 'div', current, children, ...rest} = props
    return <Component
        {...rest}
        className={classNames(
            current
                ? 'bg-gray-50 text-indigo-600'
                : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50',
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
            props.current ? 'text-indigo-600' : 'text-gray-400 group-hover:text-indigo-600',
            'h-4 w-4 shrink-0'
        )}
        aria-hidden="true"
    />
}

export default function MenuItem(props: { name: string, href: string, icon: any, current: boolean, innerRef: any }) {
    const {name, href, icon, current, innerRef, ...rest} = props
    return <li key={props.name} {...rest} ref={innerRef}>
        <UiMenuItem current={props.current} component={NavLink} to={props.href}>
            {props.icon && <UiIcon icon={props.icon} current={props.current}/>}
            {props.name}
        </UiMenuItem>
    </li>

}