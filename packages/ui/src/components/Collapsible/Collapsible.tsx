import { AnimatePresence, AnimatePresenceProps, MotionProps, motion } from 'framer-motion';
import React from 'react';

export type CollapsibleProps = React.ComponentProps<'div'> & {
  expanded?: boolean;
  id?: string;
  animatePresenceProps?: AnimatePresenceProps;
};

export const Collapsible: React.FC<CollapsibleProps> = ({
  id,
  children,
  expanded = Boolean(children),
  duration = 0.15,
  exitDuration = 0.25,
  animatePresenceProps,
  ...props
}) => (
  <AnimatePresence initial={false} {...animatePresenceProps}>
    {expanded ? (
      <motion.div
        key={id}
        layout
        animate={{ height: 'fit-content' }}
        initial={{ height: 0 }}
        exit={{ height: 0, transition: { duration: exitDuration } }}
        transition={{ duration: duration }}
        {...(props as MotionProps)}
      >
        {children}
      </motion.div>
    ) : null}
  </AnimatePresence>
);
