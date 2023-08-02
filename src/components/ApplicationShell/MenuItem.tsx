import {NavLink, useLocation} from "react-router-dom";
import {ComponentType, ReactNode} from "react";
import {classNames} from "../../utils/classNames.tsx";


export function UiMenuItem(props: { component: ComponentType<any>, current: boolean , children: ReactNode|ReactNode[], [props: string]: any}) {
    const {component: Component = 'div', current, children, ...rest} = props
    return <Component
        {...rest}
        className={classNames(
            current
                ? 'text-gray-600 bg-gray-200'
                : 'text-gray-600 hover:bg-gray-200',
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
            props.current ? 'text-gray-600' : 'text-gray-600 group-hover:text-font-bold',
            'h-4 w-4 shrink-0'
        )}
        aria-hidden="true"
    />
}

export default function MenuItem(props: { name: string, href: string, icon?: any, current?: boolean, innerRef?: React.Ref<any> }) {
    const {name, href, icon, current, innerRef, ...rest} = props
    const {pathname} = useLocation()
    return <li key={props.name} {...rest} ref={innerRef}>
        <UiMenuItem current={props.current||pathname==href} component={NavLink} to={props.href}>
            {props.icon && <UiIcon icon={props.icon} current={props.current||pathname==href}/>}
            {props.name}
        </UiMenuItem>
    </li>

}