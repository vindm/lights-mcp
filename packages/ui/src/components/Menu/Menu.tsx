'use client';
import React, { LegacyRef, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { Selection } from 'react-aria-components';
import { Menu as BaseMenu, MenuProps as BaseMenuProps } from 'react-aria-components';
import { UseMenuSearch } from './MenuSearch/useMenuSearch';
import { MenuSection, MenuSectionProps } from './MenuSection';
import { MenuSeparator, MenuSeparatorPlaceholder } from './MenuSeparator';
import { IMenuItem, IMenuItemsGroup, MenuItems, MenuKey, MenuSelectionMode } from './types';
import { buildMenuItemGroups } from './utils';
import { classNames } from '../../utils/classNames';

export interface MenuProps
  extends Pick<MenuSectionProps, 'withCheckMark' | 'MenuSectionHeaderComponent'> {
  size?: 'sm' | 'md' | 'lg';
  items?: MenuItems;
  groups?: IMenuItemsGroup[];
  selectionMode?: MenuSelectionMode | 'group-multiple';
  collapseMode?: 'single' | 'multiple';
  selectedKeys?: MenuKey[] | Set<MenuKey>;
  disabledKeys?: MenuKey[] | Set<MenuKey>;
  hiddenKeys?: MenuKey[] | Set<MenuKey>;
  autoFocus?: boolean;
  className?: string;
  truncate?: number | ((group: IMenuItemsGroup) => number);
  emptyList?: React.ReactNode;
  children?: React.ReactNode;
  onAction?: (key: MenuKey | MenuKey[]) => void;
  onSelectionChange?: (keys: Selection) => void;
  sectionClassName?: string;
  dependencies?: BaseMenuProps<any>['dependencies'];
  MenuSectionComponent?: React.FC<MenuSectionProps>;
  'aria-label'?: string;
  sortFn?: UseMenuSearch<any>['sort'];
  onScroll?: (event: React.UIEvent<HTMLDivElement>) => void;
}

export const Menu: React.FC<MenuProps> = (props) => {
  const {
    size,
    items = [],
    truncate,
    groups: initialGroups,
    children,
    hiddenKeys,
    emptyList = 'No items',
    withCheckMark = false,
    sectionClassName,
    MenuSectionComponent = MenuSection,
    MenuSectionHeaderComponent,
    collapseMode = 'single',
    dependencies,
    sortFn,
    ...rest
  } = props;

  const groups: IMenuItemsGroup[] = useMemo(() => {
    const groups = initialGroups || buildMenuItemGroups(items);

    return groups.map((group) => {
      if (group === MenuSeparatorPlaceholder) {
        return group;
      }

      return {
        ...group,
        hidden:
          group.hidden ||
          group.items.every(
            (item) =>
              item !== MenuSeparatorPlaceholder &&
              Array.from(hiddenKeys || []).includes(item.id as MenuKey)
          ),
        minHeight:
          Math.min(
            group.items.filter(
              (item) =>
                hiddenKeys && !Array.from(hiddenKeys)?.includes((item as IMenuItem).id as MenuKey)
            ).length,
            3
          ) *
            32 +
          40
      };
    });
  }, [items, initialGroups, hiddenKeys]);

  const allHidden = groups.every(
    (group) => group === MenuSeparatorPlaceholder || group.hidden || group.static
  );
  const firstNonHiddenGroupIndex = groups.findIndex(
    (group) => group !== MenuSeparatorPlaceholder && !group.hidden
  );
  const lastNonHiddenGroupIndex = groups.findLastIndex(
    (group) => group !== MenuSeparatorPlaceholder && !group.hidden
  );

  const hasExpanded = groups.some((group) => group?.expanded);
  const hasSelection = groups.some((group) =>
    group?.items?.some((it) => Array.from(rest.selectedKeys || []).includes(it.id))
  );
  const [expanded, setExpanded] = useState<number[]>(() =>
    collapseMode === 'single'
      ? [
          hasExpanded || hasSelection
            ? groups.findIndex(
                (group, i) =>
                  group !== MenuSeparatorPlaceholder &&
                  (group.expanded ??
                    group.items.some((it) => Array.from(rest.selectedKeys || []).includes(it.id)))
              )
            : groups.findIndex((group, i) => group !== MenuSeparatorPlaceholder)
        ]
      : groups.map((group, i) =>
          group !== MenuSeparatorPlaceholder &&
          (group.expanded ??
            group.items.some((it) => Array.from(rest.selectedKeys || []).includes(it.id)))
            ? i
            : -1
        )
  );

  const ref = useRef<HTMLDivElement>();
  const expandedRef = useRef(-1);
  useLayoutEffect(() => {
    if (expanded !== null && expandedRef.current >= 0) {
      setTimeout(() => {
        if (expandedRef.current === 0) {
          return;
        }
        const top = new Array(expandedRef.current).fill('').reduce((acc, val, i) => {
          return acc + ref.current?.querySelector(`section:nth-child(${i + 1})`)?.clientHeight || 0;
        }, 36);

        expandedRef.current = -1;
        (ref.current?.parentNode as HTMLDivElement)?.scrollTo?.({
          top,
          left: 0
        });
      }, 10);
    }
  }, [expanded, ref.current]);

  const sectionScrollable = collapseMode === 'single' && groups.length < 7 ? 'flex flex-col' : '';

  return (
    <>
      {allHidden ? (
        typeof emptyList === 'string' ? (
          <div className={'px-4 py-2'}>
            <span className={'text-gray-500 text-sm'}>{emptyList}</span>
          </div>
        ) : (
          emptyList
        )
      ) : null}
      <BaseMenu
        ref={ref as LegacyRef<HTMLDivElement> | undefined}
        aria-label='menu'
        {...rest}
        className={classNames(rest.className, sectionScrollable ? 'flex flex-col' : '')}
        dependencies={dependencies}
        selectionMode={rest.selectionMode === 'group-multiple' ? 'multiple' : rest.selectionMode}
      >
        {children || (
          <>
            {groups.map((group, i) => {
              const sectionExpanded = Boolean(
                expanded.includes(i) || [...(hiddenKeys || [])].length
              );
              const setSectionExpanded = (index: number) => {
                expandedRef.current = index;
                setExpanded((prev) =>
                  collapseMode === 'single'
                    ? prev.includes(index)
                      ? prev.filter((p) => p !== index)
                      : [index]
                    : index > -1 && !prev.includes(index)
                      ? [...prev, index]
                      : prev.filter((p) => p !== index)
                );
              };

              const nextGroup = groups[i + 1];
              const nextWithSeparator = nextGroup
                ? nextGroup === MenuSeparatorPlaceholder ||
                  shouldGroupHasSeparator(nextGroup, i + 1) ||
                  nextGroup.className?.includes('border-t')
                : false;

              const sectionSelectedKeys = Array.from(rest.selectedKeys || [])?.filter((key) =>
                group.items.some((item) => item.id === key)
              );

              return group === MenuSeparatorPlaceholder ? (
                <MenuSeparator key={i} />
              ) : (
                <React.Fragment key={i}>
                  {shouldGroupHasSeparator(group, i) ? <MenuSeparator /> : null}
                  <MenuSectionComponent
                    size={size}
                    index={i}
                    first={i === firstNonHiddenGroupIndex}
                    last={i === lastNonHiddenGroupIndex}
                    truncate={
                      truncate
                        ? typeof truncate === 'function'
                          ? truncate(group)
                          : truncate
                        : null
                    }
                    nextWithSeparator={nextWithSeparator}
                    items={group.items}
                    header={group.header}
                    multiple={group.multiple}
                    collapsible={group.collapsible}
                    hiddenKeys={hiddenKeys}
                    selectedKeys={sectionSelectedKeys}
                    selectionMode={rest.selectionMode}
                    withCheckMark={withCheckMark}
                    MenuSectionHeaderComponent={MenuSectionHeaderComponent}
                    expanded={sectionExpanded}
                    scrollable={sectionScrollable}
                    setExpanded={setSectionExpanded}
                    className={classNames(
                      sectionClassName,
                      group.className,
                      i === firstNonHiddenGroupIndex
                        ? group.header
                          ? '[&>header]:pt-3'
                          : 'pt-2'
                        : '',
                      i === lastNonHiddenGroupIndex ? (group.collapsible ? 'pb-3' : 'pb-2') : ''
                    )}
                    sortFn={group.static ? undefined : sortFn}
                    minHeight={group.minHeight}
                  />
                </React.Fragment>
              );
            })}
          </>
        )}
      </BaseMenu>
    </>
  );
};

const shouldGroupHasSeparator = (group, i) =>
  i !== 0 && !group.header && !group.hidden && group.separator !== null;
