import { motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { AccountsIllustration } from '#/src/components/AdAccountList/AccountsIllustration';
import { MembersIllustration } from '#/src/components/members/MemebersIllustration';
import { NavButton } from '#/src/components/NavButton';

export const AdAccountEmptyList = () => {
  return (
    <div
      className={'grid gap-4 lg:gap-10 max-w-[1200px]'}
      style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}
    >
      <Wrapper
        primary
        Illustration={AccountsIllustration}
        title={"Let's get started!"}
        message={`Connect your first ad account to unlock insights into your ads data.
              Time to supercharge your ad game!`}
        ctaUrl={'/settings/datasources'}
        ctaLabel={'Connecting Ad Accounts'}
      />
      <Wrapper
        Illustration={MembersIllustration}
        title={'Unlock more together!'}
        message={`Add your team to help set up your ad accounts and build reports. Together, we can achieve more!"`}
        ctaUrl={'/settings/members'}
        ctaLabel={'Adding Team Members'}
      />
    </div>
  );
};

const Wrapper = ({ primary = false, Illustration, title, message, ctaUrl, ctaLabel, ...props }) => (
  <motion.div
    {...props}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ ease: 'easeIn', duration: 0.5, delay: primary ? 0 : 0.25 }}
    className={classNames(
      'relative w-full rounded',
      'group transition-all duration-300',
      'shadow-md',
      'flex flex-col flex-wrap items-center justify-center gap-8 sm:gap-14 p-8 sm:p-10',
      primary ? 'bg-primary-1 hover:bg-primary-2' : 'bg-neutral-1 hover:bg-neutral-2',
      props.className
    )}
  >
    <div className={'flex justify-center items-center'}>
      <Illustration
        height={250}
        className={'transition-all duration-300 group-hover:scale-[1.1]'}
      />
    </div>
    <div className={'flex flex-1 flex-col space-y-8 items-center text-left'}>
      <div className={'flex flex-col gap-2 flex-1 justify-center items-center max-w-[500px]'}>
        <h1 className={'text-gray-750 text-lg font-semibold text-center'}>{title}</h1>
        <p className={'text-gray-750 text-md font-medium text-center'}>{message}</p>
      </div>
      <NavButton
        size={'xl'}
        color={'secondary'}
        weight={primary ? 'solid' : 'outline'}
        to={ctaUrl}
        prefetch
        clickArea
      >
        {ctaLabel}
      </NavButton>
    </div>
  </motion.div>
);
