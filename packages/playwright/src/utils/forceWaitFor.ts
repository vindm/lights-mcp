import { config } from './config';

export const forceWaitFor = async (
  callback: () => Promise<boolean>,
  { delay = 500, timeout = config.defaultActionTimeout }
) => {
  const now = Date.now();
  return new Promise((resolve, reject) => {
    const interval = setInterval(async () => {
      const reached = await callback();
      if (reached) {
        clearInterval(interval);
        resolve('success');
      }
      if (Date.now() - now > timeout && !reached) {
        clearInterval(interval);
        reject(`Wait for failed due to exceeding timeout ${timeout / 1000} seconds`);
      }
    }, delay);
  });
};
