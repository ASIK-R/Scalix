import React, { useEffect, useRef, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

type AnimatedCounterProps = {
  endValue: number;
  duration?: number;
  delay?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  endValue,
  duration = 2,
  delay = 0,
  prefix = "",
  suffix = "",
  className = "",
}) => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const motionValue = useSpring(0, { duration: duration * 1000 });
  const rounded = useTransform(motionValue, (latest) => Math.round(latest));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !inView) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [inView]);

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => {
        motionValue.set(endValue);
      }, delay * 1000);

      return () => clearTimeout(timer);
    }
  }, [inView, endValue, motionValue, delay]);

  return (
    <div ref={ref} className={className}>
      <motion.span>
        {prefix}
        <motion.span>{rounded}</motion.span>
        {suffix}
      </motion.span>
    </div>
  );
};

export default AnimatedCounter;
