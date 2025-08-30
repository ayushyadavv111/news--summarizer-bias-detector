
import React from 'react';
import { SummaryTone } from '../types';

interface ToneSelectorProps {
  selectedTone: SummaryTone;
  onToneChange: (tone: SummaryTone) => void;
  disabled: boolean;
}

const TONE_OPTIONS = [
  { id: SummaryTone.NEUTRAL, label: 'Neutral Summary' },
  { id: SummaryTone.FACT_ONLY, label: 'Fact-Only' },
  { id: SummaryTone.TEN_YEAR_OLD, label: 'For a 10-Year-Old' },
];

const ToneSelector: React.FC<ToneSelectorProps> = ({ selectedTone, onToneChange, disabled }) => {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-3 text-white">Choose Summary Tone</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {TONE_OPTIONS.map((option) => (
          <button
            key={option.id}
            onClick={() => onToneChange(option.id)}
            disabled={disabled}
            className={`px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed
              ${
                selectedTone === option.id
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }
            `}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ToneSelector;
