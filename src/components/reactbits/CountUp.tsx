import React, { useEffect, useState, useRef } from 'react';

interface CountUpProps {
  to: number;
  from?: number;
  direction?: 'up' | 'down';
  delay?: number;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

const CountUp: React.FC<CountUpProps> = ({
  to,
  from = 0,
  delay = 0,
  duration = 1.6,
  className = '',
  prefix = '',
  suffix = '',
  decimals = 0
}) => {
  const [value, setValue] = useState(from);
  const startTimeRef = useRef<number | null>(null);
  const reqRef = useRef<number | null>(null);

  useEffect(() => {
    let timeoutId: any;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progress = Math.min((timestamp - startTimeRef.current) / (duration * 1000), 1);
      
      // Easing: easeOutExpo
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = from + (to - from) * ease;
      setValue(current);

      if (progress < 1) {
        reqRef.current = requestAnimationFrame(animate);
      }
    };

    timeoutId = setTimeout(() => {
      startTimeRef.current = null;
      reqRef.current = requestAnimationFrame(animate);
    }, delay * 1000);

    return () => {
      clearTimeout(timeoutId);
      if (reqRef.current) cancelAnimationFrame(reqRef.current);
    };
  }, [to, from, delay, duration]);

  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();

  return (
    <span className={className}>
      {prefix}{formatted}{suffix}
    </span>
  );
};

export default CountUp;
