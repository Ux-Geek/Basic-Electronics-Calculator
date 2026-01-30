
import { UNIT_OPTIONS, UnitPrefix } from '../types';

export const normalizeValue = (value: number, prefix: UnitPrefix): number => {
  const option = UNIT_OPTIONS.find(opt => opt.value === prefix);
  return value * (option?.multiplier || 1);
};

export const formatWithPrefix = (value: number): string => {
  if (value === 0) return '0';
  const abs = Math.abs(value);
  if (abs >= 1e9) return (value / 1e9).toFixed(2) + ' G';
  if (abs >= 1e6) return (value / 1e6).toFixed(2) + ' M';
  if (abs >= 1e3) return (value / 1e3).toFixed(2) + ' k';
  if (abs >= 1) return value.toFixed(2);
  if (abs >= 1e-3) return (value * 1e3).toFixed(2) + ' m';
  if (abs >= 1e-6) return (value * 1e6).toFixed(2) + ' μ';
  if (abs >= 1e-9) return (value * 1e9).toFixed(2) + ' n';
  if (abs >= 1e-12) return (value * 1e12).toFixed(2) + ' p';
  return value.toExponential(2);
};
