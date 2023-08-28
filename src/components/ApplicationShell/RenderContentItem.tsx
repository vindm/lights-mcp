import {ComponentType} from "react";
import {NavLink, useLocation} from "react-router-dom";
import {DocumentChartBarIcon, FolderIcon, PencilSquareIcon, TrashIcon} from "@heroicons/react/24/outline";
import {classNames} from "../../utils/classNames.tsx";
import {IconDropdown} from "./IconDropdown.tsx";
import {EllipsisVerticalIcon} from "@heroicons/react/20/solid";
import {ContentItemTreeItem} from "../../types/ContentItemTreeItem.tsx";

export function getIcon(contentItem: ContentItemTreeItem) {
    if (contentItem.data.icon) {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        return <em-emoji {...contentItem.data.icon} />
    }
    if (contentItem.isFolder) {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        return <em-emoji id="card_index_dividers"/>
    } else {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        return <em-emoji id="bar_chart"/>
    }
}

type GetTypeProps = {
    isRenaming: boolean;
    isFolder: boolean;
}

function getType(props: GetTypeProps): ComponentType<any> | 'div' {
    if (props.isRenaming) {
        return 'div'
    }
    if (!props.isFolder) {
        return NavLink
    }
    return 'div'
}

type RenderContentItemProps = {
    item: any;
    depth: number;
    children: any;
    title: any;
    context: any;
    arrow: any;
};

export function RenderContentItem(props: RenderContentItemProps) {
    const {item, depth, children, title, context, arrow} = props;
    const InteractiveComponent = getType({isRenaming: context.isRenaming, isFolder: item.isFolder})
    const icon = getIcon(item)
    const to = item.isFolder ? undefined : `/report/${item.index}`
    const current =  item.data.current
    const dropdown = [
        item.isFolder && {
            key: 'create report', icon: DocumentChartBarIcon, label: "New report", onClick: () => {
                item.actions.addItem(false)
            }
        },
        item.isFolder && {
            key: 'create folder', icon: FolderIcon, label: "New folder", onClick: () => {
                item.actions.addItem(true)
            }
        },
        {
            key: 'rename', icon: PencilSquareIcon, label: "Rename", onClick: () => {
                item.actions.openRenameModal()
            }
        },
        {
            key: 'delete', icon: TrashIcon, label: "Delete", onClick: () => {
                item.actions.openDeleteModal()
            }
        }
    ].filter(Boolean)

    return (
        <li
            {...(context.itemContainerWithChildrenProps as any)}
            className={classNames(
                'rct-tree-item-li',
                item.isFolder && 'rct-tree-item-li-isFolder',
                context.isSelected && 'rct-tree-item-li-selected',
                context.isExpanded && 'rct-tree-item-li-expanded',
                context.isFocused && 'rct-tree-item-li-focused',
                context.isDraggingOver && 'rct-tree-item-li-dragging-over',
                context.isSearchMatching && 'rct-tree-item-li-search-match'
            )}
        >

            <div
                {...(context.itemContainerWithoutChildrenProps as any)}
                style={{paddingLeft: `${(depth) * 10}px`}}
                className={classNames(
                    'rct-tree-item-title-container',
                    item.isFolder && 'rct-tree-item-title-container-isFolder',
                    context.isSelected && 'rct-tree-item-title-container-selected',
                    context.isExpanded && 'rct-tree-item-title-container-expanded',
                    context.isFocused && 'rct-tree-item-title-container-focused',
                    context.isDraggingOver &&
                    'rct-tree-item-title-container-dragging-over',
                    context.isSearchMatching &&
                    'rct-tree-item-title-container-search-match',
                    current ?"bg-neutral-3": "hover:bg-neutral-2",

                )}
            >
                {arrow}
                <InteractiveComponent
                    type={InteractiveComponent}
                    to={to}
                    {...(context.interactiveElementProps as any)}
                    className={classNames(
                        'rct-tree-item-button flex',
                        item.isFolder && 'rct-tree-item-button-isFolder',
                        context.isSelected && 'rct-tree-item-button-selected',
                        context.isExpanded && 'rct-tree-item-button-expanded',
                        context.isFocused && 'rct-tree-item-button-focused',
                        context.isDraggingOver && 'rct-tree-item-button-dragging-over',
                        context.isSearchMatching && 'rct-tree-item-button-search-match'
                    )}
                >
                    {icon}
                    <div className="pl-1 flex-1 text-gray-600 text-sm font-semibold">{title}</div>
                    <IconDropdown
                        icon={EllipsisVerticalIcon}
                        items={dropdown}

                    />
                </InteractiveComponent>
            </div>
            {children}
        </li>
    );

}