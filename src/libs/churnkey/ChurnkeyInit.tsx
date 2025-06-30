import Script from 'next/script';
import { config } from '#/src/config';

export default function ChurnkeyInit() {
  return (
    <Script
      key={'churnkey-script'}
      strategy='beforeInteractive'
      dangerouslySetInnerHTML={{
        __html: `
          !function(){
            if (!window.churnkey || !window.churnkey.created) {
              window.churnkey = { created: true };
              const a = document.createElement('script');
              a.src = 'https://assets.churnkey.co/js/app.js?appId=${config.churnkeyAppId}';
              a.async = true;
              const b = document.getElementsByTagName('script')[0];
              b.parentNode.insertBefore(a, b);
            }
          }();
            `
      }}
    />
  );
}
