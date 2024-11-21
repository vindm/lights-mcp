import { MagnifyingGlassIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { Label, SearchField } from 'react-aria-components';
import { useMenuAutoFocusSearchField } from './useMenuAutoFocusSearchField';
import { TextInput, TextInputProps } from '../../TextInput';

export type MenuSearchFieldProps = TextInputProps;

export const MenuSearchField: React.FC<MenuSearchFieldProps> = (props) => {
  const { autoFocus, className, ...rest } = props;
  const { ref } = useMenuAutoFocusSearchField({ autoFocus });

  return (
    <SearchField className={className}>
      <Label className={'sr-only'}>Search</Label>
      <TextInput
        autoComplete={'none'}
        ref={ref}
        withClose
        placeholder={'Search...'}
        size={'xs'}
        color={'gray'}
        icon={MagnifyingGlassIcon}
        iconProps={{
          className: 'text-dark-950'
        }}
        {...rest}
      />
    </SearchField>
  );
};
