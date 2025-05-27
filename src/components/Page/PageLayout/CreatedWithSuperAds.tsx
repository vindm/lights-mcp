'use client';
import React, { useEffect, useState } from 'react';
import { PUBLIC_CONTENT_SOURCE } from '#/packages/content-item/utils/utm';
import { classNames } from '#/packages/ui';
import { Logo } from '#/src/components/Page/Logo/Logo';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

export const CreatedWithSuperAds = ({ showIfScroll = false, ...props }) => {
  const [workspace] = useWorkspace();
  const [isLogoDisplayed, setIsLogoDisplayed] = useState(!showIfScroll);

  useEffect(() => {
    if (showIfScroll) {
      const checkScroll = () => {
        requestAnimationFrame(() => {
          setTimeout(() => {
            const hasVerticalScroll = document.documentElement.scrollHeight > window.innerHeight;
            setIsLogoDisplayed(hasVerticalScroll);
          }, 100);
        });
      };

      if (document.readyState === 'complete') {
        checkScroll();
      } else {
        window.addEventListener('load', checkScroll);
      }

      return () => {
        window.removeEventListener('load', checkScroll);
      };
    }
  }, []);

  if (showIfScroll && !isLogoDisplayed) {
    return null;
  }

  return (
    <div
      className={classNames(
        'group relative flex flex-col text-center justify-center items-center mb-6',
        props.className
      )}
    >
      <span
        className={'text-[9px] tracking-widest text-black/40 font-medium -mb-1.5 -mr-1 uppercase'}
      >
        Created with
      </span>
      <Logo
        width={32}
        withBeta={false}
        disableBy
        linkProps={{
          target: workspace ? '_self' : '_blank',
          href: workspace ? `/` : ` https://superads.ai?utm_from=${PUBLIC_CONTENT_SOURCE}`,
          className:
            'after:absolute after:inset-0 opacity-40 group-hover:opacity-100 transition-all '
        }}
      />
    </div>
  );
};
