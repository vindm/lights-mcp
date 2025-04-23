import { PencilSquareIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import React from 'react';
import { Platform, PlatformDeclaration } from '#/packages/ads-account/constants/Platform';
import { ModelFieldGroupName } from '#/packages/model-field';
import {
  AvatarStack,
  Button,
  Icon,
  MenuSectionHeader,
  MenuSectionHeaderProps,
  classNames
} from '#/packages/ui';
import { AISparkIcon } from '#/packages/ui/src/icons/AISparkIcon';

export type BreakdownMenuSectionHeaderComponentProps = MenuSectionHeaderProps & {
  platform?: PlatformDeclaration;
  platforms: Map<Platform, PlatformDeclaration>;
  usedPlatforms: Platform[];
  onOpenChange?: (isOpen: boolean) => void;
};

export const BreakdownMenuSectionHeaderComponent: React.FC<
  BreakdownMenuSectionHeaderComponentProps
> = (props) => {
  const { platform, platforms, usedPlatforms, onOpenChange, ...menuSectionHeaderComponentProps } =
    props;
  const navigate = useRouter();

  const isMultiplePlatformsUsed = usedPlatforms?.length > 1;

  return menuSectionHeaderComponentProps.group === ModelFieldGroupName.CHANNEL_DIMENSION ? (
    <MenuSectionHeader
      {...menuSectionHeaderComponentProps}
      group={
        isMultiplePlatformsUsed ? (
          <div className={'flex items-center gap-x-2 sticky top-0'}>
            <AvatarStack
              size={'sm'}
              total={usedPlatforms?.length}
              limit={5}
              direction={'ltr'}
              defaultColor={'bg-white'}
              className={'mx-0.5'}
              avatarClassName={classNames(
                'outline-0 rounded-xs transition-all',
                usedPlatforms.length > 1 ? 'shadow-[0_0_1px_1px_white]' : 'shadow-none'
              )}
            >
              {usedPlatforms
                .slice(0, 5)
                .reverse()
                .map((id) => (
                  <Icon
                    key={id}
                    icon={platforms.get(id)?.element}
                    iconProps={{ className: 'w-3.5 h-3.5' }}
                  />
                ))}
            </AvatarStack>
            <span>Channel breakdowns</span>
          </div>
        ) : (
          <div className={'flex items-center gap-x-2 sticky top-0'}>
            <Icon icon={platform?.element} iconProps={{ className: 'w-3.5 h-3.5 mx-0.5' }} />
            <span>Channel breakdowns</span>
          </div>
        )
      }
    />
  ) : menuSectionHeaderComponentProps.group === ModelFieldGroupName.CUSTOM_DIMENSION ? (
    <MenuSectionHeader
      {...menuSectionHeaderComponentProps}
      group={'Custom breakdowns'}
      actionsPre={
        <Button
          size={'xs'}
          color={'white'}
          weight={'ghost'}
          className={'p-1 text-gray-500 hover:text-gray-800 relative z-10'}
          iconProps={{ className: '' }}
          tip={{
            content: 'Edit custom breakdowns',
            positionStrategy: 'fixed',
            place: 'bottom'
          }}
          justify={'between'}
          onClick={() => {
            navigate.push('/settings/custom-dimensions?from=popup');
            onOpenChange?.(false);
          }}
          icon={PencilSquareIcon}
          disableExtraIconPadding
        />
      }
    />
  ) : menuSectionHeaderComponentProps.group === ModelFieldGroupName.AI_DIMENSION ? (
    <MenuSectionHeader
      {...menuSectionHeaderComponentProps}
      group={
        <div className='flex items-center gap-x-2'>
          <span>Creative breakdowns</span>
          <div className='text-gray-500 text-[11px] bg-neutral-200 rounded-full py-0 px-2 flex items-center gap-x-1 justify-center'>
            <AISparkIcon className='w-3 h-3 inline' /> AI
          </div>
        </div>
      }
    />
  ) : (
    <MenuSectionHeader
      {...menuSectionHeaderComponentProps}
      group={`${menuSectionHeaderComponentProps.group} dimensions`}
    />
  );
};
