import React, { memo, useEffect, useRef, useState } from 'react';

function getCommonPrefixLength(a, b) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}

export const AnimatedTyping = memo(
  ({ text, speed = 35, className = '', delay = 0, Component = 'span' }) => {
    const [displayedText, setDisplayedText] = useState('');
    const animationRef = useRef(null);
    const timeoutRef = useRef(null);

    useEffect(() => {
      clearTimeout(timeoutRef.current);
      clearInterval(animationRef.current);

      timeoutRef.current = setTimeout(() => {
        const current = displayedText;
        const target = text;
        const common = getCommonPrefixLength(current, target);

        const steps = [];

        // Remove characters from current to common prefix
        let j = current.length;
        while (j > common) {
          const step = Math.floor(Math.random() * 5) + 2;
          const nextChunk = target.slice(0, Math.max(j - step, 0));
          steps.push(nextChunk);
          j -= step;
        }

        // Add characters from common prefix to target (2–6 at a time)
        let i = common;
        while (i < target.length) {
          const step = Math.floor(Math.random() * 5) + 2;
          const nextChunk = target.slice(0, Math.min(i + step, target.length));
          steps.push(nextChunk);
          i += step;
        }

        let stepIndex = 0;

        animationRef.current = setInterval(() => {
          setDisplayedText(steps[stepIndex]);
          stepIndex++;
          if (stepIndex >= steps.length) {
            clearInterval(animationRef.current);
          }
        }, speed);
      }, delay);

      return () => {
        clearTimeout(timeoutRef.current);
        clearInterval(animationRef.current);
      };
    }, [text, delay]);

    return <Component className={className}>{displayedText}</Component>;
  }
);
