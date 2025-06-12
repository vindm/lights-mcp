import { useCallback, useEffect, useState } from 'react';

export const useHashModal = (hashValue: string) => {
  const [isOpen, setIsOpen] = useState(window.location.hash === `#${hashValue}`);

  const open = useCallback(() => {
    window.location.hash = hashValue;
  }, [hashValue]);

  const close = useCallback(() => {
    history.pushState('', document.title, window.location.pathname + window.location.search);
    window.location.hash = '';
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setIsOpen(window.location.hash === `#${hashValue}`);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [hashValue]);

  return { isOpen, open, close };
};
