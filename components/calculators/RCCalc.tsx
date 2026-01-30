
import React, { useState, useMemo } from 'react';
import { UnitPrefix } from '../../types';
import { normalizeValue } from '../../utils/math';
import StepInteraction from '../common/StepInteraction';
import Odometer from '../common/Odometer';

const RCCalc: React.FC = () => {
  const [step, setStep] = useState(0);
  const [type, setType] = useState<'RC' | 'RL'>('RC');
  const [r, setR] = useState(1);
  const [rPrefix, setRPrefix] = useState<UnitPrefix>('k');
  const [cl, setCL] = useState(10);
  const [clPrefix, setCLPrefix] = useState<UnitPrefix>('u');

  const stats = useMemo(() => {
    const valR = normalizeValue(r, rPrefix);
    const valCL = normalizeValue(cl, clPrefix);
    const tau = type === 'RC' ? valR * valCL : valCL / (valR || 0.001);
    const time90 = 2.303 * tau;
    return { tau, time90 };
  }, [type, r, rPrefix, cl, clPrefix]);

  const nextStep = () => {
    if (step < steps.length - 1) setStep(step + 1);
  };
  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  };

  const steps = [
    { label: 'Circuit Topology', component: (
      <div className="flex flex-col items-center justify-center gap-12 min-h-[50vh] animate-in fade-in duration-700">
        <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-muted opacity-40">Network Selection</h2>
        <div className="flex gap-6">
          {['RC', 'RL'].map(t => (
            <button
              key={t}
              onClick={() => { setType(t as any); setStep(1); }}
              className={`px-16 py-10 rounded-[2.5rem] text-3xl font-serif italic transition-all duration-500 border-2 ${
                type === t ? 'bg-primary border-primary text-white scale-110 shadow-2xl shadow-primary/20' : 'bg-white border-gray-100 text-muted'
              }`}
            >
              {t} Circuit
            </button>
          ))}
        </div>
      </div>
    )},
    { label: 'Resistance (R)', component: <StepInteraction label="Configure Resistor" value={r} prefix={rPrefix} onChangeValue={setR} onChangePrefix={setRPrefix} unit="Ω" max={100} nextLabel={type === 'RC' ? 'Set Capacitor' : 'Set Inductor'} onNext={nextStep} /> },
    { label: type === 'RC' ? 'Capacitance (C)' : 'Inductance (L)', component: <StepInteraction label={type === 'RC' ? 'Configure Capacitor' : 'Configure Inductor'} value={cl} prefix={clPrefix} onChangeValue={setCL} onChangePrefix={setCLPrefix} unit={type === 'RC' ? 'F' : 'H'} max={100} nextLabel="Calculate Response" onNext={nextStep} /> },
    { label: 'Calculated Results', component: (
      <div className="flex flex-col items-center gap-20 w-full py-12 animate-in fade-in zoom-in-95 duration-1000">
        <div className="flex flex-col items-center text-center px-8">
           <span className="text-muted text-[11px] font-black uppercase tracking-[0.4em] mb-6 opacity-50">Time Constant (τ)</span>
           <div className="text-9xl md:text-[12rem] font-serif text-dark leading-none tracking-tighter">
             <Odometer value={stats.tau} />
             <span className="text-4xl font-sans ml-6 italic font-light text-muted">sec</span>
           </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-3xl px-8">
          <div className="bg-surface p-12 rounded-[4rem] text-center border border-gray-100/50 shadow-sm shadow-black/[0.02]">
            <span className="text-muted text-[10px] font-black uppercase tracking-[0.3em] mb-3 block opacity-50">Settling (90%)</span>
            <div className="text-5xl font-serif italic text-dark"><Odometer value={stats.time90} />s</div>
          </div>
          <div className="bg-surface p-12 rounded-[4rem] text-center border border-gray-100/50 shadow-sm shadow-black/[0.02]">
            <span className="text-muted text-[10px] font-black uppercase tracking-[0.3em] mb-3 block opacity-50">Cutoff Frequency</span>
            <div className="text-5xl font-serif italic text-dark"><Odometer value={1/(2*Math.PI*stats.tau)} />Hz</div>
          </div>
        </div>

        <button onClick={() => setStep(0)} className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/40 hover:text-primary transition-colors">
          Reset Filter Config
        </button>
      </div>
    )}
  ];

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        {steps[step].component}
      </div>
      <div className="flex justify-between items-center p-12 border-t border-transparent">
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

export default RCCalc;
