
import React, { useState, useMemo } from 'react';
import Odometer from '../common/Odometer';

const ADCCalc: React.FC = () => {
  const [step, setStep] = useState(0);
  const [bits, setBits] = useState(10);
  const [vRef, setVRef] = useState(5.0);

  const lsb = useMemo(() => vRef / Math.pow(2, bits), [bits, vRef]);

  const nextStep = () => {
    if (step < steps.length - 1) setStep(step + 1);
  };
  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  };

  const steps = [
    { label: 'Precision', component: (
       <div className="flex flex-col items-center justify-center gap-8 sm:gap-16 w-full max-w-4xl min-h-[40vh] px-4 text-center animate-in fade-in duration-700">
          <h2 className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.4em] text-muted opacity-40">Bit Resolution</h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-6 w-full max-w-xs sm:max-w-none">
            {[8, 10, 12, 14, 16, 24].map(b => (
              <button
                key={b}
                onClick={() => { setBits(b); setStep(1); }}
                className={`p-6 sm:p-10 rounded-2xl sm:rounded-[2.5rem] text-xl sm:text-3xl font-serif italic transition-all duration-500 border-2 ${
                  bits === b 
                    ? 'bg-primary border-primary text-white scale-105 sm:scale-110 shadow-2xl shadow-primary/30' 
                    : 'bg-white border-gray-100 text-muted hover:border-primary/20 hover:text-dark'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
          <p className="text-muted text-[9px] sm:text-xs font-black uppercase tracking-[0.2em] opacity-30 italic">Select quantization levels</p>
       </div>
    )},
    { label: 'Reference', component: (
      <div className="flex flex-col items-center justify-center min-h-[50vh] sm:min-h-[60vh] w-full max-w-4xl mx-auto px-6 text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
        <h3 className="text-muted text-[10px] sm:text-[11px] font-black uppercase tracking-[0.4em] mb-10 sm:mb-16 opacity-40">System Vref</h3>
        <div className="flex items-baseline justify-center gap-4 sm:gap-6 mb-12 sm:mb-20 w-full overflow-hidden">
          <span className="text-7xl sm:text-9xl md:text-[12rem] font-serif text-dark leading-none">{vRef.toFixed(1)}</span>
          <span className="text-3xl sm:text-5xl font-serif italic text-primary">V</span>
        </div>
        
        <div className="w-full max-w-xs sm:max-w-md flex flex-col gap-10 sm:gap-12 items-center">
          <div className="w-full">
            <input
              type="range"
              min="0.1"
              max="30"
              step="0.1"
              value={vRef}
              onChange={(e) => setVRef(parseFloat(e.target.value))}
              className="w-full h-1.5"
            />
          </div>
          <button
            onClick={nextStep}
            className="bg-primary text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full flex items-center gap-3 transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-primary/20 group w-full sm:w-auto justify-center"
          >
            <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em]">View Stats</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="stroke-white group-hover:translate-x-1 transition-transform duration-300" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    )},
    { label: 'Analysis', component: (
      <div className="flex flex-col items-center gap-12 sm:gap-24 w-full py-8 sm:py-12 px-6 sm:px-0 animate-in fade-in zoom-in-95 duration-1000 overflow-y-auto no-scrollbar max-h-full">
        <div className="flex flex-col items-center text-center px-4 w-full">
           <span className="text-muted text-[10px] sm:text-[11px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-6 sm:mb-8 opacity-50">Step Size (LSB)</span>
           <div className="text-7xl sm:text-9xl md:text-[12rem] font-serif text-dark leading-none tracking-tighter">
             <Odometer value={lsb * 1000} />
             <span className="text-2xl sm:text-4xl font-sans ml-3 sm:ml-6 italic font-light text-muted lowercase">mv</span>
           </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-12 w-full max-w-3xl px-4">
          <div className="bg-surface p-8 sm:p-14 rounded-3xl sm:rounded-[4rem] border border-gray-100/50 flex flex-col items-center shadow-sm">
             <span className="text-muted text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-3 sm:mb-4 opacity-50">Total Steps</span>
             <span className="text-4xl sm:text-6xl font-serif italic text-dark">{Math.pow(2, bits).toLocaleString()}</span>
          </div>
          <div className="bg-surface p-8 sm:p-14 rounded-3xl sm:rounded-[4rem] border border-gray-100/50 flex flex-col items-center shadow-sm">
             <span className="text-muted text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-3 sm:mb-4 opacity-50">± Margin</span>
             <span className="text-4xl sm:text-6xl font-serif italic text-dark">{(lsb*500).toFixed(2)}mV</span>
          </div>
        </div>

        <button onClick={() => setStep(0)} className="text-[10px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-primary/40 hover:text-primary transition-colors pb-8 sm:pb-0">
          Retune System
        </button>
      </div>
    )}
  ];

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-1 flex flex-col justify-center overflow-hidden">{steps[step].component}</div>
      <div className="flex justify-between items-center p-6 sm:p-12 flex-shrink-0">
        <button onClick={prevStep} disabled={step === 0} className={`text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] px-4 sm:px-8 py-2 sm:py-3 transition-all ${step === 0 ? 'opacity-0 cursor-default' : 'text-muted hover:text-dark'}`}>← Back</button>
        <div className="flex gap-2 sm:gap-4">
          {steps.map((_, idx) => (
            <div key={idx} className={`w-1 h-1 rounded-full transition-all duration-700 ${idx === step ? 'bg-primary scale-[2] sm:scale-[2.5]' : 'bg-gray-100'}`} />
          ))}
        </div>
        <div className="w-16 sm:w-24"></div>
      </div>
    </div>
  );
};

export default ADCCalc;
