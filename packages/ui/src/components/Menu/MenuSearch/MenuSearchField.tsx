import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { SearchField } from 'react-aria-components';
import { TextInput, TextInputProps } from '../../TextInput';
import { useMenuAutoFocusSearchField } from './useMenuAutoFocusSearchField';

export type MenuSearchFieldProps = TextInputProps;

export const MenuSearchField: React.FC<MenuSearchFieldProps> = (props) => {
  const { autoFocus, ...rest } = props;
  const { ref } = useMenuAutoFocusSearchField({ autoFocus });

  return (
    <SearchField className={'bg-white p-2 pb-2 sticky top-0 z-10'}>
      <TextInput
        autoComplete={'none'}
        ref={ref}
        withClose
        placeholder={'Search...'}
        size={'small'}
        color={'default'}
        icon={MagnifyingGlassIcon}
        {...rest}
      />
    </SearchField>
  );
};
