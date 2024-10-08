import { columnsBase } from '#/src/components/Collection/constants';

export const calcRatioByWidth = (width: number, pageWidth: number, gap: number) =>
  Math.round((width + gap / 2) / (pageWidth / columnsBase));
