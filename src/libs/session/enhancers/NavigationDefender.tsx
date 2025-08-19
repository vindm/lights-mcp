'use client';

import { useRouter } from 'next/navigation';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Button, ButtonProps, Modal } from '#/packages/ui'; // Assuming Button is also needed from #/packages/ui

// Does not work in modern browsers
const UNSAVED_CHANGES_MESSAGE = 'You have unsaved changes. Leave anyway?';

interface NavigationBlockerContextType {
  isBlocked: boolean;
  setIsBlocked: (isBlocked: boolean) => void;
  promptForNavigation: (
    targetPath: string | null,
    {
      description,
      buttonText,
      onConfirm,
      buttonProps
    }: {
      description?: string;
      buttonText?: string;
      onConfirm?: () => void;
      buttonProps?: ButtonProps;
    }
  ) => void;
}

export const NavigationDefenderContext = createContext<NavigationBlockerContextType>({
  isBlocked: false,
  setIsBlocked: () => {
    // eslint-disable-next-line no-console
    console.log('setIsBlocked called on initial context');
  },
  promptForNavigation: () => {
    // eslint-disable-next-line no-console
    console.log('promptForNavigation called on initial context');
  }
});

export function NavigationDefenderProvider({ children }: { children: React.ReactNode }) {
  const [isBlocked, setIsBlocked] = useState(false);
  const isBlockedRef = useRef(isBlocked);
  const router = useRouter();
  const [modalInfo, setModalInfo] = useState<{
    show: boolean;
    path: string | null;
    description?: string;
    buttonText?: string;
    onConfirm?: () => void;
    buttonProps?: ButtonProps;
  }>({
    show: false,
    path: null,
    description: undefined,
    buttonText: undefined,
    onConfirm: undefined,
    buttonProps: undefined
  });

  useEffect(() => {
    const beforeUnloadHandler = (e: BeforeUnloadEvent) => {
      if (isBlockedRef.current) {
        e.preventDefault();
        e.returnValue = UNSAVED_CHANGES_MESSAGE;
        return UNSAVED_CHANGES_MESSAGE;
      }
    };

    window.addEventListener('beforeunload', beforeUnloadHandler);

    return () => {
      window.removeEventListener('beforeunload', beforeUnloadHandler);
    };
  }, []);

  useEffect(() => {
    isBlockedRef.current = isBlocked;
  }, [isBlocked]);

  const promptForNavigation = (
    targetPath: string | null,
    {
      description,
      buttonText,
      onConfirm,
      buttonProps
    }: {
      description?: string;
      buttonText?: string;
      onConfirm?: () => void;
      buttonProps?: ButtonProps;
    }
  ) => {
    // No need to check isBlocked here, as the caller (NavButton) should already have.
    // If it's called, we assume a confirmation is needed.
    setModalInfo({ show: true, path: targetPath, description, buttonText, onConfirm, buttonProps });
  };

  const handleModalConfirm = () => {
    if (modalInfo.path) {
      setIsBlocked(false); // Allow navigation by resetting the block first
      router.push(modalInfo.path);
    }
    setModalInfo({ show: false, path: null }); // Hide modal
  };

  const handleModalCancel = () => {
    setModalInfo({ show: false, path: null }); // Hide modal
  };

  return (
    <NavigationDefenderContext.Provider value={{ isBlocked, setIsBlocked, promptForNavigation }}>
      {children}
      {modalInfo?.show && (
        <Modal show={modalInfo?.show} onClose={handleModalCancel} title='Unsaved changes' size='sm'>
          <p className='text-sm'>
            {modalInfo?.description ||
              `You have unsaved changes in your report. If you leave now, those changes will be lost.
            Are you sure you want to continue?`}
          </p>

          <div className='flex justify-end mt-8 gap-2'>
            <Button
              size='md'
              color='neutral'
              weight='ghost'
              type='button'
              data-testid='unsaved-changes-cancel-button'
              onClick={() => {
                handleModalCancel();
              }}
            >
              Cancel
            </Button>

            <Button
              size='md'
              color={modalInfo?.buttonProps?.color || 'destructive'}
              flex={true}
              data-testid='unsaved-changes-leave-page-button'
              justify={'center'}
              type='submit'
              onClick={() => {
                modalInfo?.onConfirm?.();
                handleModalConfirm();
              }}
            >
              {modalInfo?.buttonText || 'Discard changes'}
            </Button>
          </div>
        </Modal>
      )}
    </NavigationDefenderContext.Provider>
  );
}

export function useNavigationDefender() {
  return useContext(NavigationDefenderContext);
}
