
import React, { useEffect, useState, useRef } from 'react';

interface OdometerProps {
  value: number;
  format?: (v: number) => string;
  className?: string;
  duration?: number;
}

const Odometer: React.FC<OdometerProps> = ({ value, format = (v) => v.toFixed(2), className = "", duration = 500 }) => {
  const [displayValue, setDisplayValue] = useState(value);
  const startValueRef = useRef(value);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    startValueRef.current = displayValue;
    startTimeRef.current = performance.now();
    
    let animationFrameId: number;
    
    const animate = (time: number) => {
      if (!startTimeRef.current) return;
      const progress = Math.min((time - startTimeRef.current) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      
      const nextValue = startValueRef.current + (value - startValueRef.current) * easedProgress;
      setDisplayValue(nextValue);
      
      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };
    
    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [value]);

  return <span className={className}>{format(displayValue)}</span>;
};

export default Odometer;
