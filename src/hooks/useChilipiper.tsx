import { useEffect } from 'react';
import environmentConfig from '../config/environmentConfig';

type ChiliPiperSubmissionOptions = {
  lead: Record<string, string>;
  trackSegmentWithUnleash: (event: string, options?: object) => void;
};

const CHILI_PIPER_CONFIG = {
  domain: 'superside',
  router: environmentConfig.isProduction ? 'superads_router' : 'test_router',
  options: {
    title: 'Thanks! What time works best for a quick call?',
    map: true
  }
};

export function useChiliPiper() {
  useEffect(() => {
    if (!window.ChiliPiper) {
      const script = document.createElement('script');

      script.type = 'text/javascript';
      script.src = 'https://js.chilipiper.com/marketing.js';
      script.async = true;
      document.body.appendChild(script);
    }

    function q(a: unknown) {
      return function () {
        // @ts-expect-error ChiliPiper is 3rd party tool, this hook is for handling it async
        // eslint-disable-next-line prefer-rest-params
        ChiliPiper[a].q = (ChiliPiper[a].q || []).concat([arguments]);
      };
    }
    window.ChiliPiper =
      window.ChiliPiper ||
      'submit scheduling showCalendar submit widget bookMeeting'.split(' ').reduce(function (a, b) {
        // @ts-expect-error Expecting error
        a[b] = q(b);

        return a;
      }, {});
  }, []);
}

export async function submitChiliPiperFormAndScheduleCall({
  lead,
  trackSegmentWithUnleash
}: ChiliPiperSubmissionOptions) {
  const eventId = `${new Date().getTime()}_${Math.random().toString().split('.')[1]}`;
  const routerName = CHILI_PIPER_CONFIG.router;

  return new Promise((resolve, reject) => {
    let submitSuccess = false;

    if (!window.ChiliPiper) {
      throw new Error(`ChiliPiper is not available`);
    }

    const payloadObject = {
      ...CHILI_PIPER_CONFIG.options,
      onSuccess: (e: unknown) => {
        submitSuccess = true;

        trackSegmentWithUnleash('schedule.success');

        window.removeEventListener('message', availabilityLoadedHandler, false);

        setTimeout(() => {
          resolve(e);
        }, 5000);
      },
      onError: (e: { message: string }) => {
        const eventName = e.message?.toLowerCase().replace(/\s/g, '-') || 'error';

        trackSegmentWithUnleash('schedule.error', { error: eventName });
        window.removeEventListener('message', availabilityLoadedHandler, false);

        reject(e);
      },
      onClose: (e: unknown) => {
        if (submitSuccess) {
          resolve(e);
        } else {
          trackSegmentWithUnleash('schedule.close');
          window.removeEventListener('message', availabilityLoadedHandler, false);

          reject(e);
        }
      },
      event: {
        eventId
      },
      lead
    };

    const availabilityLoadedHandler = (event: { data: { action: any } }) => {
      const action = event?.data?.action;

      if (action === 'SetIframeSize') {
        trackSegmentWithUnleash('schedule.start');
      }

      if (action === 'no-free-slots') {
        trackSegmentWithUnleash('schedule.noFreeSlots');

        window.ChiliPiper.submit(CHILI_PIPER_CONFIG.domain, routerName, {
          ...payloadObject,
          map: true,
          skipOwnershipLogic: true
        });
      }
    };

    window.addEventListener('message', availabilityLoadedHandler, false);

    window.ChiliPiper.submit(CHILI_PIPER_CONFIG.domain, routerName, payloadObject);
  });
}
