'use client';

import { motion } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
}

export function AnimatedText({
  text,
  className = '',
  delay = 0,
  duration = 0.6,
}: AnimatedTextProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {text}
    </motion.div>
  );
}

interface StaggeredTextProps {
  words: string[];
  className?: string;
  staggerDelay?: number;
}

export function StaggeredText({
  words,
  className = '',
  staggerDelay = 0.05,
}: StaggeredTextProps) {
  return (
    <div className={className}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * staggerDelay, ease: 'easeOut' }}
          className="inline-block mr-1"
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}
