
import React, { useState, useMemo } from 'react';
import { UnitPrefix } from '../../types';
import { normalizeValue } from '../../utils/math';
import StepInteraction from '../common/StepInteraction';
import Odometer from '../common/Odometer';

const Timer555: React.FC = () => {
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<'astable' | 'monostable'>('astable');
  const [r1, setR1] = useState(10);
  const [r1Prefix, setR1Prefix] = useState<UnitPrefix>('k');
  const [r2, setR2] = useState(10);
  const [r2Prefix, setR2Prefix] = useState<UnitPrefix>('k');
  const [c1, setC1] = useState(10);
  const [c1Prefix, setC1Prefix] = useState<UnitPrefix>('u');

  const calculations = useMemo(() => {
    const valR1 = normalizeValue(r1, r1Prefix);
    const valR2 = normalizeValue(r2, r2Prefix);
    const valC = normalizeValue(c1, c1Prefix);

    if (mode === 'astable') {
      const tHigh = 0.693 * (valR1 + valR2) * valC;
      const tLow = 0.693 * valR2 * valC;
      const period = tHigh + tLow;
      const frequency = 1 / (period || 1);
      const dutyCycle = (tHigh / (period || 1)) * 100;
      return { tHigh, tLow, period, frequency, dutyCycle };
    } else {
      const tHigh = 1.1 * valR1 * valC;
      return { tHigh, tLow: 0, period: tHigh, frequency: 0, dutyCycle: 100 };
    }
  }, [mode, r1, r1Prefix, r2, r2Prefix, c1, c1Prefix]);

  const nextStep = () => {
    let next = step + 1;
    while(steps[next]?.skip) next++;
    if (next < steps.length) setStep(next);
  };
  const prevStep = () => {
    let prev = step - 1;
    while(steps[prev]?.skip) prev--;
    if (prev >= 0) setStep(prev);
  };

  const steps = [
    { label: 'Topology', component: (
      <div className="flex flex-col items-center justify-center gap-8 sm:gap-12 min-h-[40vh] px-4 animate-in fade-in duration-700">
        <h2 className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-muted opacity-40">Select Topology</h2>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full max-w-xs sm:max-w-none">
          {['astable', 'monostable'].map(m => (
            <button
              key={m}
              onClick={() => { setMode(m as any); setStep(1); }}
              className={`px-8 sm:px-14 py-6 sm:py-10 rounded-3xl sm:rounded-[2.5rem] text-xl sm:text-3xl font-serif italic transition-all duration-500 border-2 ${
                mode === m 
                  ? 'bg-primary border-primary text-white scale-105 sm:scale-110 shadow-2xl shadow-primary/20' 
                  : 'bg-white border-gray-100 text-muted hover:border-primary/20 hover:text-dark'
              }`}
            >
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>
      </div>
    )},
    { label: 'Resistor (R1)', component: <StepInteraction label="Configure R1" value={r1} prefix={r1Prefix} onChangeValue={setR1} onChangePrefix={setR1Prefix} unit="Ω" max={100} step={0.1} nextLabel={mode === 'astable' ? 'Set R2 Resistance' : 'Set Capacitor'} onNext={nextStep} /> },
    { label: 'Resistor (R2)', component: <StepInteraction label="Configure R2" value={r2} prefix={r2Prefix} onChangeValue={setR2} onChangePrefix={setR2Prefix} unit="Ω" max={100} step={0.1} nextLabel="Set Capacitor" onNext={nextStep} />, skip: mode === 'monostable' },
    { label: 'Capacitor (C1)', component: <StepInteraction label="Configure Capacitor" value={c1} prefix={c1Prefix} onChangeValue={setC1} onChangePrefix={setC1Prefix} unit="F" max={100} step={0.1} nextLabel="View Results" onNext={nextStep} /> },
    { label: 'Final Analysis', component: (
      <div className="flex flex-col items-center gap-12 sm:gap-24 w-full py-8 sm:py-12 px-6 sm:px-0 max-w-5xl animate-in fade-in zoom-in-95 duration-1000 overflow-y-auto no-scrollbar max-h-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-20 sm:gap-x-40 gap-y-12 sm:gap-y-20 w-full">
           <div className="flex flex-col items-center sm:items-start border-b border-gray-50 pb-6 sm:border-none sm:pb-0">
              <span className="text-muted text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-3 sm:mb-4 opacity-50">Timing High (T1)</span>
              <div className="text-6xl sm:text-8xl md:text-9xl font-serif text-dark leading-none">
                <Odometer value={calculations.tHigh} />
                <span className="text-xl sm:text-3xl font-sans ml-2 sm:ml-4 text-muted font-light lowercase">s</span>
              </div>
           </div>
           {mode === 'astable' && (
             <div className="flex flex-col items-center sm:items-start border-b border-gray-50 pb-6 sm:border-none sm:pb-0">
                <span className="text-muted text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-3 sm:mb-4 opacity-50">Timing Low (T2)</span>
                <div className="text-6xl sm:text-8xl md:text-9xl font-serif text-dark leading-none">
                  <Odometer value={calculations.tLow} />
                  <span className="text-xl sm:text-3xl font-sans ml-2 sm:ml-4 text-muted font-light lowercase">s</span>
                </div>
             </div>
           )}
           <div className="flex flex-col items-center sm:items-start border-b border-gray-50 pb-6 sm:border-none sm:pb-0">
              <span className="text-muted text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-3 sm:mb-4 opacity-50">Oscillation</span>
              <div className="text-6xl sm:text-8xl md:text-9xl font-serif text-dark leading-none">
                <Odometer value={calculations.frequency} />
                <span className="text-xl sm:text-3xl font-sans ml-2 sm:ml-4 text-muted font-light">Hz</span>
              </div>
           </div>
           <div className="flex flex-col items-center sm:items-start">
              <span className="text-muted text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-3 sm:mb-4 opacity-50">Duty Cycle</span>
              <div className="text-6xl sm:text-8xl md:text-9xl font-serif text-dark leading-none">
                <Odometer value={calculations.dutyCycle} format={(v) => v.toFixed(1)} />
                <span className="text-xl sm:text-3xl font-sans ml-2 sm:ml-4 text-muted font-light">%</span>
              </div>
           </div>
        </div>
        
        <div className="w-full h-16 sm:h-32 bg-gray-50/30 rounded-2xl sm:rounded-[3rem] flex items-center px-4 border border-gray-100/50 flex-shrink-0">
           <svg viewBox="0 0 1000 60" className="w-full h-full stroke-primary fill-none stroke-[3]" preserveAspectRatio="none">
              <path d={mode === 'astable' 
                  ? `M 0 50 L 0 10 L ${1000 * (calculations.dutyCycle/100)} 10 L ${1000 * (calculations.dutyCycle/100)} 50 L 1000 50`
                  : `M 0 50 L 0 10 L 750 10 L 750 50 L 1000 50`} />
           </svg>
        </div>
        
        <button onClick={() => setStep(0)} className="text-[10px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-primary/40 hover:text-primary transition-colors pb-8 sm:pb-0">
          Reset Simulation
        </button>
      </div>
    )}
  ];

  const currentStepData = steps[step];

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-1 flex flex-col justify-center overflow-hidden">
        {currentStepData.component}
      </div>
      
      <div className="flex justify-between items-center p-6 sm:p-12 bg-white flex-shrink-0">
        <button 
          onClick={prevStep} 
          disabled={step === 0}
          className={`text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] px-4 sm:px-8 py-2 sm:py-3 rounded-full transition-all border border-transparent ${step === 0 ? 'opacity-0 cursor-default' : 'text-muted hover:text-dark'}`}
        >
          ← Back
        </button>
        
        <div className="flex gap-2 sm:gap-4">
          {steps.map((s, idx) => !s.skip && (
            <div key={idx} className={`w-1 h-1 rounded-full transition-all duration-700 ${idx === step ? 'bg-primary scale-[2] sm:scale-[2.5]' : 'bg-gray-100'}`} />
          ))}
        </div>

        <div className="w-16 sm:w-24"></div> {/* Spacer for symmetry */}
      </div>
    </div>
  );
};

export default Timer555;
