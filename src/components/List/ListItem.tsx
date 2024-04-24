'use client';
import { motion } from 'framer-motion';

export const ListItem = (props) => {
  const { index = 0, duration = 0.15, delay = index * (duration / 2) } = props;

  return (
    <motion.div
      // initial={{ opacity: 0 }}
      // animate={{ opacity: 1 }}
      // exit={{ opacity: 0 }}
      // transition={{ ease: 'easeIn', duration, delay }}
      {...props}
    />
  );
};
