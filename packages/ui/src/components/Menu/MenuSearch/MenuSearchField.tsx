import { MagnifyingGlassIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { Label, SearchField, SearchFieldProps } from 'react-aria-components';
import { classNames } from '#/packages/ui';
import { useMenuAutoFocusSearchField } from './useMenuAutoFocusSearchField';
import { TextInput, TextInputProps } from '../../TextInput';

export type MenuSearchFieldProps = SearchFieldProps & Pick<TextInputProps, 'placeholder'>;

export const MenuSearchField: React.FC<MenuSearchFieldProps> = (props) => {
  const { autoFocus, className, onChange, placeholder, ...rest } = props;
  const { ref } = useMenuAutoFocusSearchField({ autoFocus });

  return (
    <SearchField className={classNames(className, 'group/search')} onChange={onChange} {...rest}>
      <Label className={'sr-only'}>Search</Label>
      <TextInput
        autoComplete={'none'}
        ref={ref}
        withClose
        placeholder={placeholder || 'Search...'}
        size={'xs'}
        color={'gray'}
        icon={MagnifyingGlassIcon}
        iconProps={{
          className: 'text-gray-500 group-hover/search:text-gray-600'
        }}
      />
    </SearchField>
  );
};
