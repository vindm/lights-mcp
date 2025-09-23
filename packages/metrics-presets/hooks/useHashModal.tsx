import { useCallback, useEffect, useState } from 'react';

export const useHashModal = (hashValue: string) => {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.location.hash = hashValue;
    }
  }, [hashValue]);

  const close = useCallback(() => {
    if (typeof window !== 'undefined') {
      history.pushState(null, '', window.location.pathname + window.location.search);
      window.location.hash = '';
      setIsOpen(false);
    }
  }, []);

  useEffect(() => {
    setIsOpen(window.location.hash === `#${hashValue}`);

    const handleHashChange = () => {
      setIsOpen(window.location.hash === `#${hashValue}`);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [hashValue]);

  return { isOpen, open, close };
};
