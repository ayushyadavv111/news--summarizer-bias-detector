
import React, { useState, useCallback } from 'react';
import { SummaryTone, AnalysisResult } from './types';
import { analyzeArticle } from './services/geminiService';
import ToneSelector from './components/ToneSelector';
import ResultDisplay from './components/ResultDisplay';
import { SparklesIcon } from './components/Icon';

const App: React.FC = () => {
  const [articleText, setArticleText] = useState<string>('');
  const [selectedTone, setSelectedTone] = useState<SummaryTone>(SummaryTone.NEUTRAL);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyzeClick = useCallback(async () => {
    if (!articleText.trim()) {
      setError('Please paste an article to analyze.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeArticle(articleText, selectedTone);
      setAnalysisResult(result);
    } catch (e) {
      console.error(e);
      setError('An error occurred while analyzing the article. The content might be blocked or the API key may be invalid.');
    } finally {
      setIsLoading(false);
    }
  }, [articleText, selectedTone]);

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-200 antialiased">
      <main className="container mx-auto px-4 py-8 md:py-16">
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-2">
             <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center">
                <SparklesIcon className="w-8 h-8 text-indigo-400" />
             </div>
             <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                News Analyzer
             </h1>
          </div>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Paste any news article below to get an unbiased summary and a detailed bias analysis, powered by Gemini.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Input Section */}
          <div className="flex flex-col gap-6 p-6 bg-slate-800/50 rounded-2xl border border-slate-700">
            <h2 className="text-xl font-bold text-white">Article Content</h2>
            <textarea
              value={articleText}
              onChange={(e) => setArticleText(e.target.value)}
              placeholder="Paste the full text of a news article here..."
              className="w-full h-64 md:h-80 flex-grow resize-none p-4 bg-slate-900 border border-slate-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-shadow duration-200"
              disabled={isLoading}
            />
            
            <ToneSelector
              selectedTone={selectedTone}
              onToneChange={setSelectedTone}
              disabled={isLoading}
            />
            
            <button
              onClick={handleAnalyzeClick}
              disabled={isLoading || !articleText.trim()}
              className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-600 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
            >
              {isLoading ? 'Analyzing...' : 'Analyze Article'}
            </button>
          </div>

          {/* Output Section */}
          <div className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700 min-h-[300px]">
            <ResultDisplay
              isLoading={isLoading}
              error={error}
              result={analysisResult}
            />
          </div>
        </div>
        <footer className="text-center mt-12 text-slate-500 text-sm">
          <p>Built with React, Tailwind CSS, and the Google Gemini API.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
