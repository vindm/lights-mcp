import { Icon, MenuSectionHeader, MenuSectionHeaderProps } from '#/packages/ui';
import { SuperAdsIconSvg } from '#/packages/ui/src/icons/SuperAdsIcon';

export const MenuSectionHeaderWithSuperadsScores: React.FC<MenuSectionHeaderProps> = (props) => {
  const isSuperadsMetrics = props.group === 'Superads scores metrics';

  return (
    <MenuSectionHeader
      {...props}
      group={
        isSuperadsMetrics ? (
          <div className={'inline-flex items-center gap-x-2'}>
            <Icon
              icon={SuperAdsIconSvg}
              iconProps={{
                className: 'w-4 h-4 p-px shrink-0 bg-secondary-200 rounded-[3.5px]'
              }}
            />
            <span>{props.group?.toString().replace(' metrics', '')}</span>
          </div>
        ) : (
          props.group
        )
      }
    />
  );
};
