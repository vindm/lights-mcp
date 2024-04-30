'use client';
import { useEffect, useState } from 'react';

export const useComponentInitialized = () => {
  const [inited, setInited] = useState(false);
  useEffect(() => setInited(true), []);

  return inited;
};
