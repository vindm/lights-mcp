'use client';
import React, { RefObject, useRef } from 'react';

export function useScrollSync(refs: RefObject<HTMLElement>[]) {
  return refs.map((ref) => {
    return (e: React.UIEvent<HTMLElement>) => {
      refs
        .filter((otherRef) => otherRef.current !== ref.current)
        .forEach((otherRef) => {
          if (otherRef.current) {
            otherRef.current.scrollLeft = (e.target as HTMLElement).scrollLeft;
          }
        });
    };
  });
}
