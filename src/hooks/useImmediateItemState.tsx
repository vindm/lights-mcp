import { useEffect, useState, useTransition } from 'react';

export const useImmediateItemState = <T extends any | undefined>(
  initialState: T,
  onChange: (state: T) => void
): [T, (state: T) => void] => {
  const [_, startTransition] = useTransition();

  const [selected, setSelected] = useState<T>(initialState);

  const handleChange = (state: T) => {
    setSelected(state);
    startTransition(() => onChange(state));
  };

  useEffect(() => setSelected(initialState), [initialState]);

  return [selected, handleChange];
};
