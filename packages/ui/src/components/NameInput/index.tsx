import { debounce } from 'lodash';
import React, { ChangeEvent, forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import { mergeRefs } from 'react-merge-refs';
import { Button, ButtonProps, classNames } from '#/packages/ui';
import EditIcon from '../../icons/EditIcon';

export type NameInputProps = Partial<HTMLInputElement> & {
  autoFocus?: boolean;
  buttonProps?: Partial<ButtonProps>;
  containerClassName?: string;
  onChange?: (value: string) => void | Promise<any>;
};

export const NameInput = forwardRef<HTMLInputElement, NameInputProps>(
  (
    {
      value: initialValue,
      disabled,
      autoFocus,
      className,
      containerClassName,
      buttonProps,
      onChange,
      ...rest
    },
    ref
  ) => {
    const localRef = useRef<HTMLInputElement>(null);
    const inputRef = mergeRefs([ref, localRef]);

    const [value, setValue] = useState(initialValue);
    const [editing, setEditing] = useState(false);
    const [lastInitialValue, setLastInitialValue] = useState(initialValue);

    const debouncedUpdateName = useRef(
      debounce(async (newValue) => {
        await onChange?.(newValue);
      }, 500)
    ).current;

    const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
      setValue(e.target.value);
      setEditing(true);
    }, []);

    useEffect(() => {
      if (!editing && initialValue !== lastInitialValue) {
        setValue(initialValue || '');
        setLastInitialValue(initialValue);
      }
    }, [initialValue, editing, lastInitialValue]);

    useEffect(() => {
      if (editing) {
        debouncedUpdateName(value);
      }

      return () => {
        debouncedUpdateName.cancel();
      };
    }, [value, debouncedUpdateName]);

    useEffect(() => {
      if (autoFocus && !editing && initialValue === '') {
        localRef.current?.focus();
      }
    }, [autoFocus, initialValue, localRef]);

    return (
      <div className={classNames('relative flex items-center group/nameInput', containerClassName)}>
        <input
          className={classNames(
            'flex-1 w-full bg-transparent p-0 text-md font-medium leading-none tracking-tight text-gray-900 truncate !outline-none focus:ring-0 shadow-none border-0 !outline-[0]',
            className
          )}
          disabled={disabled}
          value={value}
          ref={inputRef}
          onChange={handleChange}
          autoComplete={'off'}
          // @ts-expect-error - autoFill is not a valid prop
          autofill={'off'}
          {...rest}
          style={
            { ...(rest.style || {}), outline: 'none', boxShadow: 'none' } as React.CSSProperties
          }
          onFocus={() => setEditing(true)}
          onBlur={() => {
            setEditing(false);
            if (value !== initialValue) {
              setLastInitialValue(initialValue);
            }
          }}
        />
        <div
          className={'absolute left-0 top-0 flex items-center cursor-text pointer-events-none'}
          onClick={() => localRef.current?.focus()}
        >
          <span
            className={classNames(
              'text-md font-medium leading-none tracking-tight text-gray-900 opacity-0  pointer-events-none',
              className,
              'm-0 whitespace-nowrap'
            )}
          >
            {value || rest.placeholder}
          </span>
          <Button
            size={'sm'}
            weight={'inline'}
            icon={EditIcon}
            {...buttonProps}
            className={classNames(
              'p-0 opacity-0 group-hover/nameInput:opacity-70 group-focus-within/nameInput:opacity-70 hover:!opacity-100 transition-all pointer-events-auto',
              'absolute -right-4 top-1/2 translate-x-full -translate-y-1/2',
              editing ? '!opacity-100' : '',
              buttonProps?.className
            )}
            isActive={editing}
            onClick={(e) => {
              buttonProps?.onClick?.(e);
              localRef.current?.focus();
            }}
            iconProps={{
              ...buttonProps?.iconProps,
              className: classNames('text-gray-500', buttonProps?.iconProps?.className)
            }}
          />
        </div>
      </div>
    );
  }
);
