'use client';
import React, {useState} from 'react';
import {EllipsisHorizontalIcon, QueueListIcon, RocketLaunchIcon} from '@heroicons/react/20/solid';
import Link from 'next/link';
import {platformOptions} from '#/src/constants/PlatformOptions';
import {useGetAdAccounts, useGetAdAccountsImportStatus, useTriggerAdAccountsJob} from '#/src/api/workspace';
import {Alert} from '#/src/components/Alert';
import {Progressbar} from '#/src/components/Progressbar';
import {Button} from '#/src/components/Button';
import {Loader} from '#/src/components/Loader';
import {PageHeader} from '#/src/components/Page/PageHeader';
import DropdownButtonsMenu from "../../components/Dropdown/DropdownButtonsMenu";
import {Modal} from '#/src/components/Modal';
import {useFindPromotedPages} from "#/src/api/datamodel";

function Page() {
    const {data, isLoading, isSuccess} = useGetAdAccounts();

    if (isLoading) {
        return (
            <div className={'h-screen flex justify-center'}>
                <Loader/>
            </div>
        );
    }

    return (
        <div className={'h-screen'}>
            <PageHeader
                title={'Home'}
                subtitle={
                    'Welcome to Superads, simple and powerful ad analytics that helps everyone make better decisions.'
                }
            />
            {isLoading ? (
                <div className={'h-screen flex justify-center'}>
                    <Loader/>
                </div>
            ) : isSuccess && data.length > 0 ? (
                <ConnectedAccounts/>
            ) : (
                <ConnectAccount/>
            )}
        </div>
    );
}

const ConnectAccount = () => {
    return (
        <div className={'flex flex-col max-w-2xl gap-y-6'}>
            <span className='block text-gray-700 font-semibold'>Connected Ad Accounts</span>
            <div
                className={
                    'flex flex-col border border-neutral-2 p-4 rounded p-6 justify-center items-center'
                }
            >
                <QueueListIcon className={'w-16 h-16 text-neutral-3'}/>
                <h1 className={'my-6 text-gray-750'}>You haven't connected any Ad Accounts yet</h1>
                <Button component={Link} size={'lg'} color={'primary'} href={'/settings/datasources'}>
                    Manage your Ad Accounts
                </Button>
            </div>
        </div>
    );
};

const ConnectedAccounts = () => {
    const workAdAccountImportQuery = useGetAdAccountsImportStatus();
    const [pageModal, setPageModal] = useState<string | undefined>()

    console.log(pageModal)

    return (
        <div className={'flex flex-col max-w-3xl gap-y-8'}>
            {pageModal && <PromotedPagesModal accountId={pageModal} onClose={() => setPageModal(undefined)}/>}
            <Alert symbol={RocketLaunchIcon}>
                It can take up to 48 hours for the initial import of Facebook & Instagram data, but once
                they are loaded in you will be able to perform queries in less than a second powered by our
                data platform
            </Alert>

            <div className={'flex flex-col gap-y-4'}>
                <div className={'mt-3 flex justify-between'}>
                    <span className='block text-gray-700 font-semibold'>Connected Ad Accounts</span>
                    <Button component={Link} href={'/settings/datasources'} color={'secondary'}>
                        Manage your Ad Accounts
                    </Button>
                </div>
                <div>
                    {workAdAccountImportQuery.isLoading && (
                        <div>
                            <Loader/>
                        </div>
                    )}
                    {workAdAccountImportQuery.data?.map((adAccount) => (
                        <AdAccountItem adAccount={adAccount} setPageModal={setPageModal}/>
                    ))}

                </div>
            </div>
        </div>
    );
};

export default Page;

function AdAccountItem(props) {
    const {adAccount, setPageModal} = props;
    const triggerJob = useTriggerAdAccountsJob()
    const platform = platformOptions.find((it) => it.value == adAccount.type);
    const percentage = Math.ceil(adAccount.importResult.percentage * 100);

    const dropdown = [
        {
            key: 'page',
            label: 'See connected Facebook pages',
            onClick: () => {
                setPageModal(adAccount.id)
            }
        },
        {
            key: 'sync',
            label: 'Sync now',
            disabled: triggerJob.isSuccess || triggerJob.isLoading,
            onClick: () => {
                triggerJob.mutateAsync(adAccount)
            }
        },
    ]

    return (
        <div
            key={adAccount.id}
            className={'flex flex-col rounded border border-neutral-2 p-4'}
        >
            <div className='flex gap-2 items-center'>
                <div className='flex-1 flex gap-4 items-center'>
                    <img className='w-6 h-6' src={platform!.imgSrc}/>
                    <div className={'flex flex-col flex-1'}>
                        <span className={'text-sm font-medium'}>{adAccount.adsAccountName}</span>
                        <span className={'text-xs text-gray-500'}>{adAccount.adsAccountId}</span>
                    </div>
                </div>
                <div className='w-72 flex gap-3 items-center'>
                    <div className='text-sm text-gray-550'>Imported {percentage}%</div>
                    <Progressbar className='flex-1' percentage={percentage}/>
                </div>
                <DropdownButtonsMenu
                    buttonProps={{
                        plain: true,
                        size: 'md',
                        width: '56',
                        className: 'relative z-10 text-gray-500'
                    }}
                    label={<EllipsisHorizontalIcon className={'h-4 w-4 flex-0'}/>}
                    items={dropdown}
                />
            </div>

        </div>

    );
}


function PromotedPagesModal(props) {
    const findPromotedPages = useFindPromotedPages(props.accountId);
    return <Modal show={true} onClose={props.onClose}>
        <h3>Connected Facebook pages</h3>
        {(findPromotedPages.isLoading && <div><Loader/></div>)}
        {(findPromotedPages.data || []).map(it => <div
            key={it.pageId}
            className={'flex flex-col rounded border border-neutral-2 p-4'}
        >
            <div className='flex gap-2 items-center'>
                <div className='flex-1 flex gap-4 items-center'>
                    <div className={'flex flex-col flex-1'}>
                        <a href={it.link} target="_blank" className={'text-sm font-medium'}>{it.pageName}</a>
                        <span className={'text-xs text-gray-500'}>{it.pageId}</span>
                    </div>
                </div>
            </div>
        </div>)}
    </Modal>
}
