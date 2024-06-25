'use client';
import { useContext } from 'react';
import { PageMainSizeContext } from '#/src/components/Page/PageLayout/PageMain';

export const usePageMainSize = () => useContext(PageMainSizeContext);
