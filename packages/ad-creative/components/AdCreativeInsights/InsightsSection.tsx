import { ChevronDownIcon } from '@heroicons/react/20/solid';
import { AnimatePresence, MotionProps, motion } from 'framer-motion';
import React, { memo } from 'react';
import { Skeleton, classNames } from '#/packages/ui';

export const InsightsSection = memo((props) => {
  const {
    id,
    title,
    loading = false,
    icon: Icon,
    actions,
    expanded,
    setExpanded,
    children,
    counter,
    ...rest
  } = props;

  return (
    <div className={'flex flex-col'}>
      {title ? (
        <header
          className={classNames(
            'group relative z-10 sticky top-0 pt-3 bg-white flex flex-1 w-full flex-wrap items-center justify-between gap-x-2',
            setExpanded ? 'cursor-pointer' : '',
            expanded ? 'pb-2' : 'pb-3'
          )}
          onClick={setExpanded ? () => setExpanded((prev) => (prev === id ? null : id)) : null}
        >
          <Skeleton active={loading || title === 'PLACEHOLDER'}>
            <div className={'flex flex-1 gap-2 items-center justify-between'}>
              <div className={'flex flex-1 gap-2 items-center'}>
                {Icon && <Icon className={'w-4 h-4 text-gray-500'} />}
                <h3
                  className={classNames(
                    'font-medium text-sm',
                    expanded ? 'text-gray-800' : 'text-gray-600 group-hover:text-gray-900'
                  )}
                >
                  {title}
                </h3>
              </div>
              {setExpanded ? (
                <ChevronDownIcon
                  className={classNames(
                    'w-4 h-4 transition-all ease-in text-gray-400',
                    expanded ? 'text-gray-700 -rotate-180' : 'group-hover:text-gray-700'
                  )}
                />
              ) : null}
            </div>
          </Skeleton>
          {actions ? <div className={'flex items-center'}>{actions}</div> : null}
        </header>
      ) : null}
      <AnimatePresence initial={false}>
        {!setExpanded || expanded ? (
          <motion.section
            key={id}
            layout
            className={'overflow-hidden'}
            animate='open'
            exit='collapsed'
            variants={{
              open: { opacity: 1, height: 'auto', padding: '0px 0 20px' },
              collapsed: { opacity: 0, height: 0, padding: 0 }
            }}
            transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
            {...(rest as MotionProps)}
          >
            {children}
          </motion.section>
        ) : null}
      </AnimatePresence>
    </div>
  );
});
