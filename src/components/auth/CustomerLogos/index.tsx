import React, { useEffect } from 'react';
import { classNames } from '#/packages/ui';
import { useAnalytics } from '#/src/app/analytics';
import { BookingLogo } from '#/src/components/auth/CustomerLogos/Booking';
import { CoinbaseIcon } from '#/src/components/auth/CustomerLogos/Coinbase';
import { RedditLogo } from '#/src/components/auth/CustomerLogos/Reddit';
import { FigmaLogo } from '#/src/components/auth/CustomerLogos/Figma';
import { KelloggsLogo } from '#/src/components/auth/CustomerLogos/Kelloggs';
import { NovartisLogo } from '#/src/components/auth/CustomerLogos/Novartis';
import { WebflowLogo } from '#/src/components/auth/CustomerLogos/Webflow';
import { ZapierLogo } from '#/src/components/auth/CustomerLogos/Zapier';
import { EpicGamesLogo } from '#/src/components/auth/CustomerLogos/EpicGames';
import { GoogleLogo } from '#/src/components/auth/CustomerLogos/Google';
import { AmazonLogo } from '#/src/components/auth/CustomerLogos/Amazon';
import { MetaLogo } from '#/src/components/auth/CustomerLogos/Meta';
import { SalesforceLogo } from '#/src/components/auth/CustomerLogos/Salesforce';
import { ShopifyLogo } from '#/src/components/auth/CustomerLogos/Shopify';

const logos = [
  {
    title: 'Booking',
    icon: BookingLogo,
    width: 181.03,
    height: 29.99
  },
  {
    title: 'Coinbase',
    icon: CoinbaseIcon,
    width: 140,
    height: 25
  },
  {
    title: 'Reddit',
    icon: RedditLogo,
    width: 116.44,
    height: 40
  },
  {
    title: 'Figma',
    icon: FigmaLogo,
    width: 84.38,
    height: 30
  },
  {
    title: 'Kellogg`s',
    icon: KelloggsLogo,
    width: 94.5,
    height: 35
  },
  {
    title: 'Novartis',
    icon: NovartisLogo,
    width: 152.5,
    height: 25
  },
  {
    title: 'Webflow',
    icon: WebflowLogo,
    width: 120,
    height: 30
  },
  {
    title: 'Zapier',
    icon: ZapierLogo,
    width: 110.91,
    height: 29.99
  },
  {
    title: 'EpicGames',
    icon: EpicGamesLogo,
    width: 51.69,
    height: 59.98
  },
  {
    title: 'Google',
    icon: GoogleLogo,
    width: 112.34,
    height: 37.99
  },
  {
    title: 'Amazon',
    icon: AmazonLogo,
    width: 119.81,
    height: 31.99
  },
  {
    title: 'Meta',
    icon: MetaLogo,
    width: 124.08,
    height: 24.99
  },
  {
    title: 'Salesforce',
    icon: SalesforceLogo,
    width: 70,
    height: 49
  },
  {
    title: 'Shopify',
    icon: ShopifyLogo,
    width: 123.29,
    height: 34.99
  }
];

export const CustomerLogos: React.FC<{ opacity?: number }> = (props) => {
  const { opacity = 1 } = props;

  const { track } = useAnalytics();

  useEffect(() => {
    track('auth.customers-logo.show');
  }, []);

  return (
    <div>
      <div className={'w-full mb-10 text-center'}>
        <span className='tracking-widest text-gray-500 dark:text-white uppercase text-[length:14px] font-semibold'>
          Superside is the creative partner of the world's top brands
        </span>
      </div>
      <CustomerLogosGrid opacity={opacity} />
    </div>
  );
};

export const CustomerLogosGrid: React.FC<{ opacity?: number }> = (props) => {
  const { opacity = 1 } = props;

  return (
    <div
      className={classNames(
        'max-w-full flex flex-wrap items-center justify-center gap-x-4 lg:gap-x-6 sm:max-w-auto',
        `text-gray-600 dark:text-gray-100 transition-opacity`
      )}
      style={{ opacity }}
    >
      {logos.map((logo) => (
        <div
          key={logo.title}
          className={classNames(
            'flex flex-col items-center justify-center w-[130px] h-[78px]',
            'flex-[0_0_calc(50%-16px)] sm:flex-[0_0_calc(33.3333%-16px)] md:flex-[0_0_calc(25%-16px)] lg:flex-[0_0_calc(20%-24px)]',
            'mb-4 lg:mb-6'
          )}
        >
          <div
            style={{ width: logo.width, height: logo.height }}
            className={'scale-75 lg:scale-100'}
          >
            <logo.icon />
          </div>
        </div>
      ))}
    </div>
  );
};
