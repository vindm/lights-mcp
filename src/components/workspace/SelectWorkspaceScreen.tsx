'use client';
import AuthenticationLayout from '../auth/AuthenticationLayout';
import {useWorkspace} from '../../context/session/hooks/useWorkspace';
import {useGetWorkspaces} from '#/src/api/workspace';
import CreateWorkspaceScreen from './CreateWorkspaceScreen';
import React, {useEffect, useMemo} from 'react';
import Loader from '#/src/components/Loader';
import AvatarInitials from "#/src/components/AvatarInitials";
import Button from '../Button';
import {ListBox, ListBoxItem} from "react-aria-components";

export default function SelectWorkspaceScreen() {
    const {data, isLoading, isSuccess} = useGetWorkspaces();
    const [workspace, setWorkspace] = useWorkspace();

    useEffect(() => {
        if (data?.length === 1 && !workspace) {
            setWorkspace(data[0]);
        }
    }, [workspace, data]);

    const menuItems = useMemo(
        () => [
            ...(data?.map((it) => ({
                id: it.id,
                label: it.name,
                icon: it.logo ? (
                    <img src={it.logo} className='h-5 w-5'/>
                ) : (
                    <AvatarInitials name={it?.name} className='bg-gray-400'/>
                ),
                onClick: () => setWorkspace(it)
            })) || []),
        ].filter(Boolean),
        [data]
    );

    if (isSuccess && data?.length === 0) {
        return <CreateWorkspaceScreen/>;
    }

    if (isLoading || data?.length === 1) {
        return (
            <AuthenticationLayout header='Select your workspace'>
                <div className="flex items-center justify-center h-48">
                    <Loader/>
                </div>
            </AuthenticationLayout>
        );
    }


    function onSelectChange(selection: Set<string>) {
        if (selection.size > 0) {
            console.log(selection, selection.values())
            const item = data!.find(it => selection.values().next().value == it.id)
            if (item)
                setWorkspace(item)
        }
    }


    return (
        <AuthenticationLayout header='Select your workspace'>
            <ListBox role='list'
                     className='ml-1 w-full flex gap-1 flex-col bg-white rounded shadow-lg ring-1 ring-black ring-opacity-5 entering:animate-in entering:fade-in entering:zoom-in-95 exiting:animate-out exiting:fade-out exiting:zoom-out-95 fill-mode-forwards'
                     selectionMode="single"
                     onSelectionChange={onSelectChange}

            >
                {menuItems.map((item, index) => (
                    <Button
                        component={ListBoxItem}
                        id={item.id}
                        key={item.id}
                        color='neutral'
                        className={'w-full block px-2 py-2 text-sm flex gap-x-3 rounded'}
                    >
                        {typeof item.icon === 'function' ? <item.icon className='h-4 w-4'/> : item.icon}
                        {item.label}
                    </Button>
                ))}
            </ListBox>
        </AuthenticationLayout>
    );
}
