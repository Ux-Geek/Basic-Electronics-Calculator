
import React from 'react';
import { UnitPrefix, UNIT_OPTIONS } from '../../types';

interface InputWithUnitProps {
  label: string;
  value: number;
  prefix: UnitPrefix;
  onChangeValue: (val: number) => void;
  onChangePrefix: (pre: UnitPrefix) => void;
  unit?: string;
}

const InputWithUnit: React.FC<InputWithUnitProps> = ({
  label,
  value,
  prefix,
  onChangeValue,
  onChangePrefix,
  unit = ''
}) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
      <div className="flex gap-1">
        <input
          type="number"
          value={value}
          onChange={(e) => onChangeValue(parseFloat(e.target.value) || 0)}
          className="flex-1 px-3 py-2 border rounded-lg bg-white dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-primary focus:outline-none transition-all"
        />
        <select
          value={prefix}
          onChange={(e) => onChangePrefix(e.target.value as UnitPrefix)}
          className="px-2 py-2 border rounded-lg bg-gray-50 dark:bg-slate-700 dark:border-slate-600 dark:text-white text-xs cursor-pointer focus:outline-none"
        >
          {UNIT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {unit && <span className="flex items-center text-sm font-semibold text-gray-500 w-6">{unit}</span>}
      </div>
    </div>
  );
};

export default InputWithUnit;
