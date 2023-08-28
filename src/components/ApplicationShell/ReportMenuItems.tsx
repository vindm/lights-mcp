import './rct.css'
import {init} from 'emoji-mart'
import {PlusIcon} from "@heroicons/react/24/outline";
import {useMutation} from "@tanstack/react-query";
import {useWorkspace} from "../../context/session/hooks/useWorkspace.tsx";
import {useLocation, useNavigate} from "react-router-dom";
import {useCallback, useEffect, useMemo, useState} from "react";
import {Disposable, Tree, TreeItemIndex, UncontrolledTreeEnvironment} from "react-complex-tree";
import {updateContentItemChildrenApi, useCreateContentItem, useGetContentItems} from "../../api/contentItem.tsx";
import {IconDropdown} from "./IconDropdown.tsx";
import {ContentItemUpdateModal} from "../ContentItemUpdateModal.tsx";
import data from "@emoji-mart/data";
import {EventEmitter} from "react-complex-tree/lib/esnext/EventEmitter";
import {ContentItemDeleteModal} from "../ContentItemDeleteModal.tsx";
import {ContentItem} from "../../types/ContentItem.tsx";
import {RenderContentItem} from "./RenderContentItem.tsx";
import {ContentItemTreeItem} from "../../types/ContentItemTreeItem.tsx";
import {useToTreeItem} from "../../hooks/useToTreeItem.tsx";
import {debug} from "vite-plugin-mkcert/dist/lib/logger";

init({data})


export default function ReportMenuItems() {

    const workspace = useWorkspace()[0];
    const navigate = useNavigate()
    const [openRenameModal, setOpenRenameModal] = useState<null | any>(null);
    const [openDeleteModal, setOpenDeleteModal] = useState<null | any>(null);

    const updateChildren = useMutation({
        mutationKey: ['updateContentChildChildren'],
        mutationFn: (contentChild: any) => {
            return updateContentItemChildrenApi(contentChild.index, contentChild.children)
        },
    })

    const {data: contentItems = [], isLoading, isSuccess} = useGetContentItems(workspace!.id!)
    const createContentItem = useCreateContentItem(
        (data) => {
            if (!data.isFolder) {
                navigate("/report/" + data.id)
            }
        }
    );

    const toTreeItem = useToTreeItem({
        createContentItem,
        setOpenDeleteModal,
        setOpenRenameModal
    })


    const mapToTree = useCallback((contentItems: ContentItem[]): Record<TreeItemIndex, ContentItemTreeItem> => {
        return contentItems.map(it => {
            return toTreeItem(it)
        }).reduce((result, current) => {
            return {...result, [current.index]: current}
        }, {})
    }, [toTreeItem])

    const dataProvider = useMemo(() => {
        if (!isSuccess) {
            return null
        }
        const data = mapToTree(contentItems)

        const dataProvider = new TreeDataProvider(
            data,
            (item, data) => ({...item, ...data})
        )
        const listener = async (changedItemIds: (string | number)[]) => {
            return Promise.all(
                changedItemIds.map(dataProvider.getTreeItem.bind(dataProvider)
                ).map(it => it.then(item => updateChildren.mutate(item)))
            )
        }
        dataProvider.onDidChangeTreeData(listener)
        return dataProvider;
    }, [isSuccess]);



    useEffect(() => {
        const prevTree = dataProvider?.getTree()
        const newTree = mapToTree(contentItems)
        if (!prevTree) {
            return
        }
        const changedIds = Object.keys(prevTree).map(k => {
            const prevItem = prevTree[k]!
            const currentItem = newTree[k]!
            if (prevItem?.hash !== currentItem?.hash && currentItem!= null) {
                return k
            } else {
                return null
            }
        }).filter(Boolean) as TreeItemIndex[]
        dataProvider?.manuallyUpdateItems(changedIds, newTree)
    }, [contentItems])

    const [prevPathname, setPrevPathname] = useState<string>("")
    const {pathname} = useLocation()
    useEffect(()=>{
        const prevId = prevPathname.startsWith("/report/")? prevPathname.split("/report/")[1] : null
        const currentId =  pathname.startsWith("/report/")? pathname.split("/report/")[1] : null
        if(prevId!=currentId) {
            const changedIds = [prevId, currentId].filter(Boolean) as string[]
            const newTree = mapToTree(contentItems)
            dataProvider?.manuallyUpdateItems(changedIds, newTree)
            setPrevPathname(pathname)
        }
    }, [pathname, contentItems])

    const rootId = contentItems.filter(it => it.isRoot).map(it => it.id)[0]
    useEffect(()=>{
        if(isSuccess && !rootId){
            createContentItem.mutateAsync({isRoot: true, isFolder: true })
        }
    }, [isSuccess, rootId])

    const createOptions = [{
        label: "New report",
        key: "nr",
        onClick: () => createContentItem.mutateAsync({isFolder: false, parentId: rootId})
    }, {
        label: "New folder",
        key: "nf",
        onClick: () => createContentItem.mutateAsync({isFolder: true, parentId: rootId})
    }]


    if (isLoading || rootId == null) {
        return <div></div>;
    }

    return (
        <>
            {openRenameModal && <ContentItemUpdateModal
                item={openRenameModal}
                onClose={() => setOpenRenameModal(null)}
            />}
            {openDeleteModal && <ContentItemDeleteModal
                item={openDeleteModal}
                onClose={() => setOpenDeleteModal(null)}
            />}
            <div className="flex p-1">
                <div
                    className="flex-1 text-sm font-semibold leading-6 text-gray-500 mt-2">Reports
                </div>
                <IconDropdown icon={PlusIcon}
                              items={createOptions}
                              className="flex-0 text-sm text-gray-400 hover:text-indigo-600"
                />
            </div>
            {dataProvider && <UncontrolledTreeEnvironment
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
            </UncontrolledTreeEnvironment>}
        </>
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
        this.data = {items};
        this.setItemProps = setItemProps;
    }

    public getTree(): Record<TreeItemIndex, ContentItemTreeItem> {
        return this.data.items
    }

    public async getTreeItem(itemId: TreeItemIndex): Promise<ContentItemTreeItem> {
        return this.data.items[itemId];
    }

    public getRoot(): ContentItemTreeItem {
        return Object.keys(this.data.items)
            .map(k => this.data.items[k])
            .find(it => it.isRoot)!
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
        return {dispose: () => this.onDidChangeTreeDataEmitter.off(handlerId)};
    }

    public async onSetProps(item: ContentItemTreeItem, props: any): Promise<void> {
        if (this.setItemProps) {
            this.data.items[item.index] = this.setItemProps(item, props);
            await this.onDidChangeTreeDataEmitter.emit([item.index]);
        }
    }

    public async onAddItem(parentItemId: TreeItemIndex, newItem: ContentItemTreeItem): Promise<void> {
        this.data.items[newItem.index] = newItem;
        this.data.items[parentItemId].children.push(newItem.index);
        await this.onDidChangeTreeDataEmitter.emit([parentItemId]);
    }

    public async manuallyUpdateItems(ids: TreeItemIndex[], newTree: Record<TreeItemIndex, ContentItemTreeItem>) {
        Object.assign(this.data.items ,newTree)
        await this.onDidChangeTreeDataEmitter.emit(ids)
    }
}