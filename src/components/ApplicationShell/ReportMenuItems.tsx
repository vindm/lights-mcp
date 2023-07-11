import {UiIcon} from "./MenuItem.tsx";
import './rct.css'
import _ from "lodash";
import {init} from 'emoji-mart'
import {
    DocumentChartBarIcon,
    FolderIcon,
    PencilSquareIcon, PlusIcon,
    TrashIcon
} from "@heroicons/react/24/outline";
import {useMutation} from "@tanstack/react-query";
import {useWorkspace} from "../../context/session/hooks/useWorkspace.tsx";
import {NavLink, useNavigate} from "react-router-dom";
import {ComponentType, useMemo, useState} from "react";
import {EllipsisVerticalIcon} from "@heroicons/react/20/solid";
import {
    Disposable,
    Tree,
    TreeItemIndex,
    UncontrolledTreeEnvironment
} from "react-complex-tree";
import {classNames} from "../../utils/classNames.tsx";
import {createContentItemApi, updateContentItemChildrenApi, useGetContentItems} from "../../api/contentItem.tsx";
import {IconDropdown} from "./IconDropdown.tsx";
import {ContentItemUpdateModal} from "../ContentItemUpdateModal.tsx";
import data from "@emoji-mart/data";
import {EventEmitter} from "react-complex-tree/lib/esnext/EventEmitter";
import {ContentItemDeleteModal} from "../ContentItemDeleteModal.tsx";
import {ContentItem} from "../../types/ContentItem.tsx";
init({data})


type GetIconContentItem = {
    icon?: {
        [key: string]: any
    },
    isFolder?: boolean
}
function getIcon(contentItem: GetIconContentItem) {
    if (contentItem.icon) {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        return <em-emoji {...contentItem.icon} />
    }
    if (contentItem.isFolder) {
        return <UiIcon icon={FolderIcon} current={false}/>
    } else {
        return <UiIcon icon={DocumentChartBarIcon} current={false}/>
    }
}


interface ContentItemTreeItem{
    index: string,
    canMove: boolean,
    canRename: boolean,
    isFolder: boolean,
    isRoot: boolean,
    children: TreeItemIndex[],
    data: {
        icon: any,
        name: string,
    }
    actions: {
        [prop: string]: (...args: any[])=>any
    }
}


export default function ReportMenuItems() {

    const workspace = useWorkspace()[0];
    const navigate = useNavigate()
    const [openRenameModal, setOpenRenameModal] = useState<null|any>(null);
    const [openDeleteModal, setOpenDeleteModal] = useState<null|any>(null);

    const updateChildren = useMutation({
        mutationKey: ['updateContentChildChildren'],
        mutationFn: (contentChild: any) => {
            return updateContentItemChildrenApi(contentChild.index, contentChild.children)
        },
    })

    const {data: contentItems = [], isLoading } = useGetContentItems(workspace!.id!)


    function toTreeItem(item: ContentItem): ContentItemTreeItem {
        const val = {
            index: item.id,
            canMove: true,
            canRename: true,
            isFolder: item.isFolder,
            isRoot: item.isRoot,
            children: item.children,
            data: {
                icon: item.icon,
                name: item.name || "Untitled",
            }
        }
        return {
            ...val,
            actions: {
                addItem: (isFolder: boolean)=> createContentItem.mutate({isFolder, parentId: val.index}),
                openRenameModal: ()=>setOpenRenameModal(val),
                openDeleteModal: ()=>setOpenDeleteModal(val)
            }
        }
    }

    const dataProvider = useMemo(() => {
        const data = contentItems.map(it => {
            return toTreeItem(it)
        }).reduce((result, current) => {
            return {...result, [current.index]: current}
        }, {})

        const dataProvider = new TreeDataProvider(
            data,
            (item, data)=>({...item, ...data})
        )
        const listener = async (changedItemIds: (string | number)[]) => {
            const changedItems = Promise.all(
                changedItemIds.map(
                    dataProvider.getTreeItem.bind(dataProvider)
                ).map(it => it.then(item => updateChildren.mutate(item)))
            )
            return changedItems;
        }
        dataProvider.onDidChangeTreeData(listener)
        return dataProvider;
    }, [contentItems]);

    const createContentItem = useMutation({
        mutationFn: (data: {isFolder: boolean, parentId: string}) => createContentItemApi({...data, workspaceId: workspace?.id}),
        onSuccess: (item) => {
            dataProvider.onAddItem(item.parentId, toTreeItem(item))
            if(!item.isFolder) {
                navigate("/report/" + item.id)
            }
        }
    })

    const rootId = contentItems.filter(it => it.isRoot).map(it => it.id)[0]

    const createOptions = [{
        label: "New report",
        key: "nr",
        onClick: () => createContentItem.mutate({isFolder: false, parentId: rootId})
    }, {
        label: "New folder",
        key: "nf",
        onClick: () => createContentItem.mutate({isFolder: true, parentId: rootId})
    }]



    if (isLoading ) {
        return <div>Loading...</div>;
    }

    return (
        <>
            {openRenameModal && <ContentItemUpdateModal
                item={openRenameModal}
                onClose={()=>setOpenRenameModal(null)}
                onSubmit={(item: ContentItemTreeItem, data: any)=>{
                    dataProvider.onSetProps(item, data)
                }}
            />}
            {openDeleteModal && <ContentItemDeleteModal
                item={openDeleteModal}
                onClose={()=>setOpenDeleteModal(null)}
                onSubmit={(item)=>{
                    const root = dataProvider.getRoot()
                    dataProvider.onChangeItemChildren(root.index, (root.children||[]).filter(it=>item.index != it))
                }}
            />}
            <div className="flex p-1">
                <div
                    className="flex-1 text-sm font-semibold leading-6 text-gray-400 mt-2">Reports
                </div>
                <IconDropdown icon={PlusIcon}
                              items={createOptions}
                              className="flex-0 text-sm text-gray-400 hover:text-indigo-600"
                />
            </div>
            <UncontrolledTreeEnvironment
                key={workspace?.id}
                dataProvider={dataProvider}
                getItemTitle={item => item.data.name}
                viewState={{}}
                canDragAndDrop={true}
                canDropOnFolder={true}
                canReorderItems={true}
                renderItem={RenderContentItem}
            >
                <Tree treeId="tree-1" rootItem={rootId} treeLabel="Tree Example"/>
            </UncontrolledTreeEnvironment>
        </>
    );
}

type GetTypeProps = {
  isRenaming: boolean;
  isFolder: boolean;
}
function getType(props: GetTypeProps): ComponentType<any>| 'div' {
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
function RenderContentItem(props: RenderContentItemProps) {
    const {item, depth, children, title, context, arrow} = props;
    const InteractiveComponent = getType({isRenaming: context.isRenaming, isFolder: item.isFolder})
    const icon = getIcon(item)
    const to = item.isFolder ? undefined : `/report/${item.index}`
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
                    'rct-tree-item-title-container-search-match'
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
                    <div className="pl-1 flex-1">{title}</div>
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

class TreeDataProvider implements TreeDataProvider {
    private data: { items: Record<TreeItemIndex, ContentItemTreeItem> }

    private onDidChangeTreeDataEmitter = new EventEmitter<TreeItemIndex[]>();

    private setItemProps?: (item: ContentItemTreeItem, props: any) => ContentItemTreeItem;

    constructor(
        items: Record<TreeItemIndex, ContentItemTreeItem>,
        setItemProps?: (item: ContentItemTreeItem, props: any) => ContentItemTreeItem
        // private implicitItemOrdering?: (itemA: TreeItem<T>, itemB: TreeItem<T>) => number,
    ) {
        this.data = { items };
        this.setItemProps = setItemProps;
    }

    public async getTreeItem(itemId: TreeItemIndex): Promise<ContentItemTreeItem> {
        return this.data.items[itemId];
    }

    public getRoot(): ContentItemTreeItem{
        return Object.keys(this.data.items)
            .map(k=>this.data.items[k])
            .find(it=>it.isRoot)!
    }

    public async onChangeItemChildren(
        itemId: TreeItemIndex,
        newChildren: TreeItemIndex[]
    ): Promise<void> {
        this.data.items[itemId].children = newChildren;
        await this.onDidChangeTreeDataEmitter.emit([itemId]);
    }

    public onDidChangeTreeData(
        listener: (changedItemIds: TreeItemIndex[]) => void
    ): Disposable {
        const handlerId = this.onDidChangeTreeDataEmitter.on(payload =>
            listener(payload)
        );
        return { dispose: () => this.onDidChangeTreeDataEmitter.off(handlerId) };
    }

    public async onSetProps(item: ContentItemTreeItem, props: any): Promise<void> {
        if (this.setItemProps) {
            this.data.items[item.index] = this.setItemProps(item, props);
            console.log("UPDATE", this.data.items)
            await this.onDidChangeTreeDataEmitter.emit([item.index]);
        }
    }

    public async onAddItem(parentItemId: TreeItemIndex, newItem: ContentItemTreeItem): Promise<void> {
        this.data.items[newItem.index] = newItem;
        this.data.items[parentItemId].children.push(newItem.index);
        await this.onDidChangeTreeDataEmitter.emit([parentItemId]);
    }
}