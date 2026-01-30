
import React from 'react';
import { UnitPrefix, UNIT_OPTIONS } from '../../types';

interface StepInteractionProps {
  label: string;
  value: number;
  prefix: UnitPrefix;
  onChangeValue: (v: number) => void;
  onChangePrefix: (p: UnitPrefix) => void;
  min?: number;
  max?: number;
  step?: number;
  unit: string;
  nextLabel?: string;
  onNext?: () => void;
}

const StepInteraction: React.FC<StepInteractionProps> = ({
  label, value, prefix, onChangeValue, onChangePrefix, min = 1, max = 1000, step = 1, unit, nextLabel, onNext
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] sm:min-h-[60vh] w-full max-w-4xl mx-auto px-4 sm:px-6 text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
      <h3 className="text-muted text-[10px] sm:text-xs font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-8 sm:mb-16 opacity-40">
        {label}
      </h3>
      
      <div className="flex flex-col items-center gap-10 sm:gap-16 w-full">
        <div className="flex items-baseline justify-center relative w-full">
          <input
            type="number"
            value={value}
            onChange={(e) => onChangeValue(parseFloat(e.target.value) || 0)}
            className="text-7xl sm:text-9xl md:text-[14rem] font-serif text-dark bg-transparent border-none text-center focus:outline-none w-full max-w-3xl appearance-none selection:bg-primary/10 leading-none"
            autoFocus
          />
          <div className="flex flex-col gap-0 items-start absolute left-[85%] sm:left-full ml-1 sm:ml-4 bottom-2 sm:bottom-10">
             <select
                value={prefix}
                onChange={(e) => onChangePrefix(e.target.value as UnitPrefix)}
                className="text-2xl sm:text-4xl md:text-5xl font-serif italic text-primary bg-transparent cursor-pointer focus:outline-none appearance-none hover:opacity-80 transition-opacity"
              >
                {UNIT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.value || '—'}</option>
                ))}
              </select>
              <span className="text-[9px] sm:text-xs font-black uppercase tracking-[0.1em] sm:tracking-[0.2em] text-muted">
                {unit}
              </span>
          </div>
        </div>

        <div className="w-full max-w-xs sm:max-w-md flex flex-col gap-10 sm:gap-12 items-center">
          <div className="w-full flex flex-col gap-4">
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              value={value}
              onChange={(e) => onChangeValue(parseFloat(e.target.value))}
              className="w-full h-1.5"
            />
            <div className="flex justify-between w-full px-1">
              <span className="text-[8px] sm:text-[9px] font-black text-muted/30 uppercase tracking-widest">{min}</span>
              <span className="text-[8px] sm:text-[9px] font-black text-muted/30 uppercase tracking-widest">{max}</span>
            </div>
          </div>

          {onNext && nextLabel && (
            <button
              onClick={onNext}
              className="bg-primary text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full flex items-center gap-3 transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-primary/20 group w-full sm:w-auto justify-center"
            >
              <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] sm:tracking-[0.25em]">
                {nextLabel}
              </span>
              <svg 
                width="14" 
                height="14" 
                viewBox="0 0 24 24" 
                fill="none" 
                className="stroke-white group-hover:translate-x-1 transition-transform duration-300" 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default StepInteraction;
