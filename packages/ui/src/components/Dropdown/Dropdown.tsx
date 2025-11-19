'use client';
import React, { forwardRef, useRef } from 'react';
import type { PopoverProps } from 'react-aria-components';
import { DialogTrigger, MenuTrigger, Popover } from 'react-aria-components';
import { mergeRefs } from 'react-merge-refs';
import { ButtonProps } from '#/packages/ui';
import { useOpenState } from '#/packages/ui/src/hooks/useOpenState';
import { DropdownButton, DropdownButtonProps } from './DropdownButton';
import { classNames } from '../../utils/classNames';
import { ConditionalWrapper } from '../ConditionalWrapper';
import { Actions } from './ActionButton';
import { useActions } from './useActions';

export type DropdownProps = Pick<
  DropdownButtonProps,
  | 'size'
  | 'color'
  | 'weight'
  | 'wFull'
  | 'icon'
  | 'iconProps'
  | 'ToggleIcon'
  | 'isLoading'
  | 'isStatic'
  | 'tip'
> &
  Pick<PopoverProps, 'triggerRef' | 'offset' | 'crossOffset' | 'placement'> &
  Pick<DropdownButtonProps, 'dragConfig' | 'actions'> & {
    label?: React.ReactNode;
    type?: 'dialog' | 'menu';
    className?: string;
    open?: boolean;
    disabled?: boolean;
    controlled?: boolean;
    withChevron?: boolean;
    width?: string;
    height?: string;
    useButtonWidth?: boolean;
    Button?: React.ReactNode | React.FC<DropdownButtonProps>;
    popoverRef?: React.RefObject<HTMLElement>;
    buttonProps?: Partial<DropdownButtonProps>;
    buttonClassName?: DropdownButtonProps['className'];
    openButtonClassName?: DropdownButtonProps['className'];
    containerClassName?: HTMLDivElement['className'];
    children: React.ReactNode;
    onOpenChange?: (isOpen: boolean) => void;
    'data-userflow-id'?: string;
    resetTestId?: string;
    onReset?: () => void;
    onEdit?: () => void;
    resetProps?: Partial<ButtonProps>;
    editProps?: Partial<ButtonProps>;
  };

export const Dropdown = forwardRef((props: DropdownProps, ref) => {
  const {
    className,
    type = 'dialog',
    size,
    color,
    weight,
    icon,
    iconProps,
    wFull,
    open = false,
    tip,
    disabled,
    isLoading,
    isStatic,
    placement = 'bottom start',
    offset,
    crossOffset,
    label,
    withChevron,
    width,
    height,
    useButtonWidth,
    Button: DropButton = DropdownButton,
    ToggleIcon,
    buttonProps: triggerButtonProps,
    buttonClassName,
    openButtonClassName,
    containerClassName,
    triggerRef,
    popoverRef,
    children,
    onOpenChange,
    controlled,
    onReset,
    onEdit,
    resetProps,
    editProps,
    actions: initialActions,
    dragConfig
  } = props;

  // If the dropdown trigger is draggable, MenuTrigger/DialogTrigger will intercept the click
  // events, breaking drag behavior. To avoid this, we don’t wrap draggable triggers with
  // MenuTrigger/DialogTrigger. Instead, we replicate their behavior manually.
  // See other uses of this flag for details on the replicated logic.
  const shouldUseNativeTriggerComponent = typeof dragConfig === 'undefined';

  const TriggerComponent = type === 'menu' ? MenuTrigger : DialogTrigger;

  const localTriggerRef = useRef<HTMLButtonElement>(null);
  const triggerButtonRef = triggerRef || localTriggerRef;
  const popoverTriggerRef = shouldUseNativeTriggerComponent ? triggerRef : triggerButtonRef;

  const { isOpen, handleOpenChange, setIsOpen } = useOpenState({ open, controlled, onOpenChange });

  const { actions, contentClassName, toggleIconProps } = useActions({
    actions: initialActions,
    withToggle: !disabled && !isStatic && withChevron,
    toggleIconVisible: isOpen || triggerButtonProps?.isActive,
    toggleIconProps: triggerButtonProps?.toggleIconProps,
    onEdit,
    onReset,
    editProps,
    resetProps
  });

  const handleTriggerButtonClick = () => {
    if (shouldUseNativeTriggerComponent) {
      return;
    }

    setIsOpen(true);
  };

  return (
    <div
      className={classNames(
        'w-fit relative',
        isStatic || disabled ? '' : 'group/dropdown',
        containerClassName
      )}
    >
      <ConditionalWrapper
        shouldWrap={shouldUseNativeTriggerComponent}
        wrapper={(children) => (
          <TriggerComponent isOpen={isOpen && !disabled} onOpenChange={handleOpenChange}>
            {children}
          </TriggerComponent>
        )}
      >
        <>
          {/* @ts-expect-error  JSX element type 'Button' does not have any construct or call signatures. */}
          <DropButton
            ref={mergeRefs([triggerButtonRef, ref])}
            size={size}
            color={color}
            weight={weight}
            wFull={wFull}
            isOpen={isOpen}
            isStatic={isStatic}
            isLoading={isLoading}
            isDisabled={disabled}
            withChevron={withChevron}
            disableExtraIconPadding
            tip={isOpen ? undefined : tip}
            icon={icon}
            iconProps={iconProps}
            ToggleIcon={ToggleIcon}
            {...triggerButtonProps}
            toggleIconProps={toggleIconProps}
            contentClassName={contentClassName}
            className={classNames(
              triggerButtonProps?.className,
              buttonClassName,
              isOpen ? openButtonClassName : ''
            )}
            onClick={handleTriggerButtonClick}
            dragConfig={dragConfig}
            actions={actions}
          >
            {label}
          </DropButton>
          <Popover
            ref={popoverRef}
            triggerRef={popoverTriggerRef}
            placement={placement}
            offset={offset}
            isOpen={isOpen && !disabled}
            onOpenChange={handleOpenChange}
            crossOffset={crossOffset}
            style={{
              width,
              height,
              minWidth: useButtonWidth ? triggerButtonRef.current?.clientWidth : 'auto'
            }}
            className={classNames(
              className,
              'flex flex-col overflow-y-auto bg-white rounded shadow-lg border border-black/10 max-w-[calc(100vw-2rem)]',
              'entering:animate-in entering:fade-in entering:zoom-in-95 exiting:animate-out exiting:fade-out exiting:zoom-out-95 fill-mode-forwards'
            )}
            data-userflow-id={props['data-userflow-id']}
          >
            {children}
            <button
              type='button'
              data-userflow-id={'dropdown-close'}
              onClick={() => handleOpenChange(false)}
              className='hidden'
            />
          </Popover>
          {isStatic || disabled || !actions?.length ? null : (
            <Actions
              actions={actions}
              isParentActive={isOpen || triggerButtonProps?.isActive}
              withChevron={withChevron}
            />
          )}
        </>
      </ConditionalWrapper>
    </div>
  );
});
