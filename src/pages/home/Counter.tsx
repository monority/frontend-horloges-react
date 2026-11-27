import { useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { animate } from 'framer-motion/dom';

interface CounterProps {
  value: number;
  suffix?: string;
}

/** Animated count-up triggered when scrolled into view. */
export const Counter = ({ value, suffix = '' }: CounterProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (v: number) => Math.round(v).toLocaleString() + suffix);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      animate(motionVal, value, { duration: 1.8, ease: [0.25, 0.1, 0.25, 1] });
      observer.disconnect();
    }, { threshold: 0.5 });

    observer.observe(element);

    return () => observer.disconnect();
  }, [value, motionVal]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};
