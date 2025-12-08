'use client';

import React, { useCallback, useMemo } from 'react';
import { useReadOrganizationWorkspaces } from '#/packages/api/organization';
import { Select, Skeleton, classNames, pluralize } from '#/packages/ui';
import type { SelectProps } from '#/packages/ui';

export type InviteWorkspaceSelectorProps = {
  value: string[];
  onChange: (workspaceIds: string[]) => void;
  disabled?: boolean;
  isError?: boolean;
  name?: string;
};

export const InviteWorkspaceSelector = ({
  value,
  onChange,
  disabled,
  isError
}: InviteWorkspaceSelectorProps) => {
  const { data: workspaces = [], isLoading: isReadOrganizationWorkspacesLoading } =
    useReadOrganizationWorkspaces({ params: {} });

  const options = useMemo(
    () =>
      workspaces.map((workspace) => ({
        id: workspace.id,
        value: workspace.id,
        label: workspace.name
      })),
    [workspaces]
  );

  const handleSelectionChange = useCallback<NonUndefined<SelectProps['onSelectionChange']>>(
    (keys) => {
      onChange(Array.from(keys) as string[]);
    },
    [onChange]
  );

  const handleSelectAll = useCallback(() => {
    const allWorkspaceIds = workspaces.map((w) => w.id);
    onChange(allWorkspaceIds);
  }, [workspaces, onChange]);

  const handleClearAll = useCallback(() => {
    onChange([]);
  }, [onChange]);

  const label = useMemo(() => {
    const count = value.length;
    if (count === 0) {
      return 'Select workspaces';
    } else if (count === 1 && options.length > 0) {
      return `${options[0].label}`;
    } else if (count === workspaces.length) {
      return 'All workspaces';
    }
    return `${count} ${pluralize(count, 'workspace')}`;
  }, [value.length, options, workspaces.length]);

  const allSelected = useMemo(() => {
    return value.length === workspaces.length && workspaces.length > 0;
  }, [value.length, workspaces.length]);

  const optionsFooter = useMemo(() => {
    const sharedClassName = 'text-xs px-2 py-1';
    return (
      <div className='border-t border-gray-200 px-2 py-2 flex justify-between'>
        <button
          type='button'
          onClick={handleSelectAll}
          className={classNames(
            sharedClassName,
            allSelected
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-primary hover:text-primary-dark'
          )}
          disabled={allSelected}
        >
          Select all
        </button>
        <button
          type='button'
          onClick={handleClearAll}
          className={classNames(
            sharedClassName,
            value.length === 0
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-gray-600 hover:text-gray-800'
          )}
          disabled={value.length === 0}
        >
          Clear all
        </button>
      </div>
    );
  }, [handleSelectAll, handleClearAll, allSelected, value.length]);

  return (
    <Skeleton active={isReadOrganizationWorkspacesLoading}>
      <div className='w-[10rem]'>
        {isReadOrganizationWorkspacesLoading ? (
          '.'
        ) : (
          <Select
            multiple
            withSearch
            value={value}
            options={options}
            // Using a function for `label` instead of a string to bypass `DropdownMenuLabel`.
            // When `label` is a string, `Select` uses `DropdownMenuLabel` which displays both
            // the prefix (our custom label like "2 workspaces") and the selected properties
            // (workspace names like "Superside +1 more"), resulting in "2 Workspaces Superside +1 more".
            // By using a function, we have full control and can show only the count.
            label={() => label}
            placeholder='Select workspaces'
            searchPlaceholder='Search workspaces...'
            onSelectionChange={handleSelectionChange}
            disabled={disabled}
            optionsFooter={optionsFooter}
            emptyList='No workspaces found'
            size='md'
            color='neutral'
            weight='outline'
            containerClassName='w-full'
            buttonProps={{
              noBorder: !isError,
              className: isError ? 'border-red-500 color-red-500' : ''
            }}
            wFull
          />
        )}
      </div>
    </Skeleton>
  );
};
