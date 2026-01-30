
import React, { useState, useMemo } from 'react';
import { UnitPrefix } from '../../types';
import { normalizeValue } from '../../utils/math';
import StepInteraction from '../common/StepInteraction';
import Odometer from '../common/Odometer';

const LCCalc: React.FC = () => {
  const [step, setStep] = useState(0);
  const [l, setL] = useState(10);
  const [lPrefix, setLPrefix] = useState<UnitPrefix>('u');
  const [c, setC] = useState(10);
  const [cPrefix, setCPrefix] = useState<UnitPrefix>('n');

  const stats = useMemo(() => {
    const valL = normalizeValue(l, lPrefix);
    const valC = normalizeValue(c, cPrefix);
    const freq = 1 / (2 * Math.PI * Math.sqrt(valL * valC || 1e-12));
    const reactance = 2 * Math.PI * freq * valL;
    return { freq, reactance };
  }, [l, lPrefix, c, cPrefix]);

  const nextStep = () => {
    if (step < 2) setStep(step + 1);
  };
  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  };

  const steps = [
    { label: 'System Inductance', component: <StepInteraction label="Configure L" value={l} prefix={lPrefix} onChangeValue={setL} onChangePrefix={setLPrefix} unit="H" max={100} nextLabel="Set Capacitance" onNext={nextStep} /> },
    { label: 'System Capacitance', component: <StepInteraction label="Configure C" value={c} prefix={cPrefix} onChangeValue={setC} onChangePrefix={setCPrefix} unit="F" max={100} nextLabel="Analyze Resonance" onNext={nextStep} /> },
    { label: 'Resonant Analysis', component: (
      <div className="flex flex-col items-center gap-24 w-full py-12 animate-in fade-in zoom-in-95 duration-1000">
        <div className="flex flex-col items-center text-center px-8">
           <span className="text-muted text-[11px] font-black uppercase tracking-[0.4em] mb-10 opacity-50">Resonant Frequency (Fr)</span>
           <div className="text-9xl md:text-[12rem] font-serif text-dark leading-none tracking-tighter">
             <Odometer value={stats.freq > 1e6 ? stats.freq/1e6 : (stats.freq > 1e3 ? stats.freq/1e3 : stats.freq)} />
             <span className="text-4xl font-sans ml-6 italic font-light text-muted uppercase tracking-widest">
                {stats.freq > 1e6 ? 'MHz' : (stats.freq > 1e3 ? 'kHz' : 'Hz')}
             </span>
           </div>
        </div>
        
        <div className="bg-surface p-16 rounded-[5rem] border border-gray-100/50 flex flex-col items-center w-full max-w-md shadow-sm">
           <span className="text-muted text-[10px] font-black uppercase tracking-[0.3em] mb-6 opacity-50">Characteristic Impedance</span>
           <div className="text-6xl font-serif italic text-dark">
             <Odometer value={stats.reactance} />
             <span className="text-2xl font-sans ml-4 font-light text-muted">Ω</span>
           </div>
        </div>
        
        <div className="text-xs font-black uppercase tracking-[0.2em] text-muted/30 max-w-md text-center leading-relaxed px-10">
          Energy perfectly oscillates between magnetic & electric fields at this frequency.
        </div>

        <button onClick={() => setStep(0)} className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/40 hover:text-primary transition-colors">
          Retune LC Network
        </button>
      </div>
    )}
  ];

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-1 flex flex-col justify-center">{steps[step].component}</div>
      <div className="flex justify-between items-center p-12">
        <button onClick={prevStep} disabled={step === 0} className={`text-[10px] font-black uppercase tracking-[0.3em] ${step === 0 ? 'opacity-0' : 'text-muted hover:text-dark'}`}>← Back</button>
        <div className="flex gap-4">
          {steps.map((_, idx) => (
            <div key={idx} className={`w-1 h-1 rounded-full transition-all duration-700 ${idx === step ? 'bg-primary scale-[2.5]' : 'bg-gray-100'}`} />
          ))}
        </div>
        <div className="w-16"></div>
      </div>
    </div>
  );
};

export default LCCalc;
