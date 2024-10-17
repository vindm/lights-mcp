import 'react-contenteditable';
import { HTMLAttributes } from 'react';

declare module 'react-contenteditable' {
  interface Props extends HTMLAttributes<HTMLDivElement> {
    placeholder?: string;
  }
}
