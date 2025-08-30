
import React from 'react';
import { AnalysisResult } from '../types';
import Loader from './Loader';
import { AlertTriangleIcon, CheckCircleIcon, ListIcon, SparklesIcon } from './Icon';

interface ResultDisplayProps {
  isLoading: boolean;
  error: string | null;
  result: AnalysisResult | null;
}

const BiasMeter: React.FC<{ score: number }> = ({ score }) => {
  const percentage = score * 10;
  let colorClass = 'bg-green-500';
  if (score > 3) colorClass = 'bg-yellow-500';
  if (score > 6) colorClass = 'bg-red-500';
  
  return (
    <div className="w-full bg-slate-700 rounded-full h-2.5">
      <div 
        className={`${colorClass} h-2.5 rounded-full transition-all duration-500 ease-out`} 
        style={{ width: `${percentage}%` }}>
      </div>
    </div>
  );
};

const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, error, result }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-slate-400">
        <Loader />
        <p className="mt-4 text-lg font-medium">Analyzing article...</p>
        <p className="text-sm">This may take a moment.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-red-400 bg-red-500/10 p-6 rounded-lg">
        <AlertTriangleIcon className="w-12 h-12 mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">Analysis Failed</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (result) {
    return (
      <div className="space-y-8 animate-fade-in">
        <div>
          <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
            <ListIcon className="w-6 h-6 text-indigo-400"/>
            Summary
          </h3>
          <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{result.summary}</p>
        </div>
        <div>
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <CheckCircleIcon className="w-6 h-6 text-indigo-400"/>
            Bias Analysis
          </h3>
          <div className="bg-slate-900/50 p-4 rounded-lg space-y-4">
            <div className="flex justify-between items-center text-sm font-medium">
               <span className="text-slate-300">Overall Tendency:</span>
               <span className="font-bold text-white px-3 py-1 bg-indigo-500/20 rounded-full">{result.biasAnalysis.overallTendency}</span>
            </div>
             <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-medium text-slate-300">
                    <span>Bias Score:</span>
                    <span>{result.biasAnalysis.confidenceScore} / 10</span>
                </div>
                <BiasMeter score={result.biasAnalysis.confidenceScore} />
            </div>
            <div>
                <h4 className="font-semibold text-slate-300 mb-2">Key Points:</h4>
                <ul className="space-y-2 list-disc list-inside text-slate-400">
                    {result.biasAnalysis.keyPoints.map((point, index) => (
                        <li key={index}>{point}</li>
                    ))}
                </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-slate-500">
      <SparklesIcon className="w-16 h-16 mb-4" />
      <h3 className="text-xl font-bold text-slate-300">Your analysis will appear here</h3>
      <p className="max-w-xs">
        Paste an article, choose a summary tone, and click "Analyze Article" to begin.
      </p>
    </div>
  );
};

export default ResultDisplay;
