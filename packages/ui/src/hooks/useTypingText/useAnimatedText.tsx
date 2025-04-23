import { useEffect, useRef, useState } from 'react';

type UseAnimatedNameProps = {
  value: string;
  transition?: boolean;
};

export const useAnimatedText = ({ value: newText, transition = true }: UseAnimatedNameProps) => {
  const [animatedText, setAnimatedText] = useState(newText);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const prevTextRef = useRef<string | null>(animatedText);

  const clear = () => clearTimeout(typingTimeoutRef.current);

  const getCommonPrefixLength = (a: string, b: string) => {
    let i = 0;
    while (i < a.length && i < b.length && a[i] === b[i]) {
      i++;
    }
    return i;
  };

  const animate = (from: string, to: string) => {
    if (!transition) {
      setAnimatedText(to);
      return;
    }

    clear();

    const prefixLength = getCommonPrefixLength(from, to);
    const toDelete = from.slice(prefixLength);
    const toAdd = to.slice(prefixLength);

    let j = 0;

    const deleteStep = () => {
      if (j <= toDelete.length) {
        setAnimatedText(from.slice(0, from.length - j));
        j++;
        typingTimeoutRef.current = setTimeout(deleteStep, 30);
      } else {
        let i = 0;
        const typeStep = () => {
          if (i <= toAdd.length) {
            setAnimatedText(to.slice(0, prefixLength + i));
            i++;
            typingTimeoutRef.current = setTimeout(typeStep, 50);
          }
        };
        typeStep();
      }
    };

    deleteStep();
  };

  useEffect(() => {
    if (typeof newText === 'string' && prevTextRef.current !== newText) {
      animate(animatedText, newText);
      prevTextRef.current = newText;
    }
    return clear;
  }, [newText]);

  return {
    animatedText
  };
};
