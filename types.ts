
export type UnitPrefix = 'p' | 'n' | 'u' | 'm' | '' | 'k' | 'M' | 'G';

export interface UnitOption {
  label: string;
  value: UnitPrefix;
  multiplier: number;
}

export enum CalculatorType {
  TIMER_555 = '555',
  RC_RL = 'RC_RL',
  ADC = 'ADC',
  LC_RESONANCE = 'LC'
}

export const UNIT_OPTIONS: UnitOption[] = [
  { label: 'pico (p)', value: 'p', multiplier: 1e-12 },
  { label: 'nano (n)', value: 'n', multiplier: 1e-9 },
  { label: 'micro (μ)', value: 'u', multiplier: 1e-6 },
  { label: 'milli (m)', value: 'm', multiplier: 1e-3 },
  { label: 'none', value: '', multiplier: 1 },
  { label: 'kilo (k)', value: 'k', multiplier: 1e3 },
  { label: 'mega (M)', value: 'M', multiplier: 1e6 },
  { label: 'giga (G)', value: 'G', multiplier: 1e9 },
];
