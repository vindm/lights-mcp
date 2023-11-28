import { ExclamationCircleIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import React, { useEffect, useRef } from 'react';
import { TextInput, TextInputProps } from '#/src/components/TextInput/TextInput';
import { SearchField } from 'react-aria-components';

export const DropdownMenuSearchField: React.FC<TextInputProps> = (props) => {
  const { autoFocus, ...rest } = props;
  const { ref } = useDropdownMenuAutoFocusSearchField({ autoFocus });

  return (
    <SearchField className={'bg-white p-2 pb-2 sticky top-0 z-10'}>
      <TextInput
        autoComplete={'none'}
        ref={ref}
        withClose
        placeholder={'Search...'}
        size={'small'}
        color={'neutral'}
        icon={MagnifyingGlassIcon}
        {...rest}
      />
    </SearchField>
  );
};
export const useDropdownMenuAutoFocusSearchField = (props: {
  autoFocus?: boolean;
}): { ref: React.Ref<HTMLInputElement> } => {
  const { autoFocus } = props;

  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!autoFocus) {
      return;
    }

    const focus = () => ref.current?.focus();
    const timeout = setTimeout(focus, 100);

    return () => {
      clearTimeout(timeout);
    };
  }, [autoFocus, ref.current]);

  return {
    ref
  };
};
export const DropdownMenuSearchEmptyResult = () => (
  <div className={'flex gap-x-2 px-4 pt-2 pb-4 items-center text-sm text-gray-500'}>
    <ExclamationCircleIcon className={'w-4 h-4 text-gray-500'} />
    No results found
  </div>
);
