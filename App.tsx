
import React, { useState } from 'react';
import { CalculatorType } from './types';
import Timer555 from './components/calculators/Timer555';
import RCCalc from './components/calculators/RCCalc';
import ADCCalc from './components/calculators/ADCCalc';
import LCCalc from './components/calculators/LCCalc';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CalculatorType>(CalculatorType.TIMER_555);

  const renderContent = () => {
    switch (activeTab) {
      case CalculatorType.TIMER_555: return <Timer555 />;
      case CalculatorType.RC_RL: return <RCCalc />;
      case CalculatorType.ADC: return <ADCCalc />;
      case CalculatorType.LC_RESONANCE: return <LCCalc />;
      default: return <Timer555 />;
    }
  };

  const menuItems = [
    { id: CalculatorType.TIMER_555, label: '555 Timer' },
    { id: CalculatorType.RC_RL, label: 'Filters' },
    { id: CalculatorType.ADC, label: 'ADC Bits' },
    { id: CalculatorType.LC_RESONANCE, label: 'LC Tank' },
  ];

  return (
    <div className="flex flex-col h-screen bg-white text-dark overflow-hidden">
      {/* Centered Minimal Header */}
      <header className="flex flex-col items-center pt-8 sm:pt-12 pb-6 sm:pb-8 px-4 sm:px-10 border-b border-gray-50 flex-shrink-0">
        <h1 className="text-xl sm:text-2xl font-serif italic text-dark tracking-tight mb-6 sm:mb-8">
          ElectroCalc <span className="text-primary font-sans text-[10px] font-black not-italic ml-1 uppercase tracking-widest">Pro</span>
        </h1>
        
        <nav className="flex gap-1 bg-gray-50/50 p-1 rounded-full overflow-x-auto no-scrollbar max-w-full w-auto">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`whitespace-nowrap px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-[9px] sm:text-[11px] font-black uppercase tracking-[0.1em] sm:tracking-[0.15em] transition-all duration-300 ${
                activeTab === item.id 
                  ? 'bg-white text-primary shadow-sm ring-1 ring-black/5' 
                  : 'text-muted hover:text-dark'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Spacious Interaction Area */}
      <main className="flex-1 flex flex-col items-center justify-center overflow-hidden w-full relative">
        <div className="w-full h-full flex flex-col items-center justify-center">
           {renderContent()}
        </div>
      </main>

      <footer className="py-4 sm:py-6 text-center text-[8px] sm:text-[10px] font-black text-muted/30 uppercase tracking-[0.2em] sm:tracking-[0.3em] flex-shrink-0">
        Toolbox &copy; 2025
      </footer>
    </div>
  );
};

export default App;
