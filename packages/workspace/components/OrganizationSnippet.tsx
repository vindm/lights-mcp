import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import {
  ArrowRightStartOnRectangleIcon,
  ArrowsRightLeftIcon,
  Cog6ToothIcon,
  PlusIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
import {
  type ComponentType,
  type FC,
  type Key,
  SVGProps,
  useCallback,
  useMemo,
  useState
} from 'react';
import { useReadOrganization, useReadOrganizations } from '#/packages/api/organization';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import { Badge, Dropdown, DropdownMenu, Skeleton } from '#/packages/ui';
import { AvatarInitials } from '#/packages/ui/src/components/Avatar/AvatarInitials';
import { hashToId } from '#/packages/ui/src/utils/hashToId';
import { Workspace } from '#/packages/workspace/types/Workspace';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { useOrganizationActionsContext } from './OrganizationActionsProvider';

export const OrganizationSnippet: FC = () => {
  const {
    openCreateOrganizationModal,
    openLeaveOrganizationModal,
    openDeleteOrganizationModal,
    openOrganizationSettingsModal
  } = useOrganizationActionsContext();

  const { data: organization, isLoading: isLoadingOrganization } = useReadOrganization();
  const { data: organizationsList = [], isLoading: isLoadingOrganizationsList } =
    useReadOrganizations();

  const [open, setOpen] = useState(false);
  const [, setWorkspace] = useWorkspace();
  const items = useMemo(
    () => [
      ...(organizationsList.length > 1
        ? [
            {
              id: 'switch-organization',
              label: 'Switch organization',
              icon: <OrganizationActionIcon icon={ArrowsRightLeftIcon} />,
              buttonProps: {
                className: 'font-normal'
              },
              submenu: organizationsList.map((organization) => ({
                id: organization.id,
                label: (
                  <div className='flex items-center gap-1.5 max-w-full w-full truncate cursor-pointer'>
                    <span className='truncate'>{organization.name}</span>
                    <Badge
                      size={'sm'}
                      color={
                        organization.subscriptionType === SubscriptionType.PROFESSIONAL
                          ? undefined
                          : 'callout'
                      }
                      className={'py-0 px-0.5 tracking-wide !leading-tight mt-px cursor-pointer'}
                    >
                      {organization.subscriptionType === SubscriptionType.PROFESSIONAL
                        ? 'PRO'
                        : 'FREE'}
                    </Badge>
                  </div>
                ),
                icon: organization.logo ? (
                  <img
                    alt={organization.name}
                    src={organization.logo}
                    className='h-4 w-4 rounded-full'
                  />
                ) : (
                  <AvatarInitials
                    id={hashToId(organization.id)}
                    size={'sm'}
                    name={organization?.name}
                  />
                ),
                onClick: async () => {
                  try {
                    const workspaces = await httpClient.get<Workspace[]>(
                      `/organizations/${organization.id}/workspaces`
                    );

                    if (workspaces && workspaces.length > 0) {
                      setOpen(false);
                      setWorkspace(workspaces[0], {
                        redirectTo: '/',
                        belongsToUser: true
                      });
                    }
                  } catch (error) {
                    console.error('Failed to switch organization:', error);
                  }
                }
              }))
            }
          ]
        : []),
      {
        id: 'create-organization',
        label: 'Create new organization',
        icon: <OrganizationActionIcon icon={PlusIcon} />,
        buttonProps: {
          className: 'font-normal'
        }
      },
      {
        id: 'leave-organization',
        label: 'Leave organization',
        icon: <OrganizationActionIcon icon={ArrowRightStartOnRectangleIcon} />
      },
      {
        id: 'organization-settings',
        label: 'Organization settings',
        icon: <OrganizationActionIcon icon={Cog6ToothIcon} />
      },
      {
        id: 'delete-organization',
        label: (
          <span className='group-hover:text-red-600 transition-colors'>Delete organization</span>
        ),
        icon: (
          <OrganizationActionIcon
            icon={TrashIcon}
            className='h-4 w-4 text-gray-400 group-hover:text-red-600 transition-colors'
          />
        )
      }
    ],
    [organizationsList, setWorkspace]
  );

  const handleAction = useCallback(
    (key: Key | Key[]) => {
      Array.isArray(key) && (key = key[0]);

      if (key === 'create-organization') {
        setOpen(false);
        openCreateOrganizationModal?.();
      } else if (key === 'leave-organization') {
        setOpen(false);
        openLeaveOrganizationModal?.();
      } else if (key === 'delete-organization') {
        setOpen(false);
        openDeleteOrganizationModal?.();
      } else if (key === 'organization-settings') {
        setOpen(false);
        openOrganizationSettingsModal?.();
      }
    },
    [
      openCreateOrganizationModal,
      openLeaveOrganizationModal,
      openDeleteOrganizationModal,
      openOrganizationSettingsModal
    ]
  );

  const isLoading = isLoadingOrganization || isLoadingOrganizationsList;

  if (!organization && !isLoading) {
    return null;
  }

  return (
    <div className='flex flex-row items-center gap-2 px-2 pt-2.5 pb-1'>
      <Skeleton active={isLoading}>
        <AvatarInitials
          picture={organization?.logo}
          id={hashToId(organization?.id)}
          size={'xl'}
          name={organization?.name}
          className='rounded'
        />
      </Skeleton>

      <div className='flex flex-col truncate w-full'>
        <Skeleton active={isLoading}>
          <span className={'text-sm font-semibold truncate'}>
            {isLoading ? '..................' : organization?.name}
          </span>
        </Skeleton>
        <Skeleton active={isLoading} className='w-fit h-2 mt-0.5'>
          <span className={'text-xs text-gray-500'}>
            {isLoading
              ? '.............'
              : organization?.subscriptionType === SubscriptionType.PROFESSIONAL
                ? 'Professional'
                : 'Free'}
          </span>
        </Skeleton>
      </div>

      <Dropdown
        actions={[]}
        icon={EllipsisHorizontalIcon}
        color={'neutral'}
        weight={'ghost'}
        size={'xs'}
        buttonProps={{
          flex: true,
          noBorder: true,
          className: 'w-6 h-6 p-1'
        }}
        containerClassName='ml-auto'
        controlled
        open={open}
        onOpenChange={setOpen}
      >
        <DropdownMenu
          items={items}
          selectedKeys={[]}
          selectionMode='single'
          onAction={handleAction}
        />
      </Dropdown>
    </div>
  );
};

const OrganizationActionIcon: FC<{
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  className?: string;
}> = ({ icon: Icon, className = 'h-4 w-4 text-gray-400 group-hover:text-gray-500' }) => {
  return <Icon className={className} />;
};
