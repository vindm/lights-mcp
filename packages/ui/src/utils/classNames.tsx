import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export const classNames = (...args: clsx.ClassValue[]): string => {
  return twMerge(clsx(...args));
};

export default classNames;
