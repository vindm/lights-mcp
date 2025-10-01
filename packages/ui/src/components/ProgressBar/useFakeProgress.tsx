import { useEffect, useRef, useState } from 'react';

export function useFakeProgress({
  stage,
  totalStages = 4,
  stageTime = 2000,
  realProgress = 0
}: {
  stage: number;
  totalStages?: number;
  stageTime?: number;
  realProgress?: number;
}) {
  const [fakeProgress, setFakeProgress] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const stageMin = totalStages ? ((stage - 1) / totalStages) * 100 : 0;
    const stageMax = totalStages ? (stage / totalStages) * 100 : 0;
    const cappedMax = Math.min(stageMin + (stageMax - stageMin) * 0.9, 100); // stay within 90% of stage range

    let progress = Math.max(fakeProgress, stageMin);

    clearInterval(intervalRef.current);

    if (realProgress > progress) {
      setFakeProgress(realProgress);
      return;
    }

    if (progress >= cappedMax) {
      progress = cappedMax;
      clearInterval(intervalRef.current);
    }

    if ((cappedMax - progress) / 10 < 0.1) {
      return;
    }

    intervalRef.current = setInterval(() => {
      progress += (cappedMax - progress) / 10;

      if (progress >= cappedMax) {
        progress = cappedMax;
        clearInterval(intervalRef.current);
      }
      setFakeProgress(progress);
    }, stageTime);

    return () => clearInterval(intervalRef.current);
  }, [stage, totalStages, stageTime, realProgress]);

  return Math.max(fakeProgress, realProgress ?? 0);
}
