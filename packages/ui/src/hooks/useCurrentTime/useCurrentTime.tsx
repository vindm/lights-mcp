'use client';
import { useEffect, useState } from 'react';

export const useCurrentTime = (props?: {
  time?: string | number | Date;
  now?: string | number | Date;
  live?: boolean;
}) => {
  const { time, now = Date.now(), live = !time } = props || {};

  const [currentTime, setCurrentTime] = useState(time ? new Date(time).getTime() : now);

  useEffect(() => {
    if (!live) {
      return;
    }

    const tick = () => setCurrentTime(Date.now());
    const timerId = setInterval(tick, 1000);

    return () => clearInterval(timerId);
  }, [live]);

  return currentTime;
};
