import React, { useState } from 'react';
import { analyzeEmailWithGemini } from '../services/geminiService';
import { EmailAnalysis, Sentiment, ResponseTone, ResponseLength } from '../types';
import { Sparkles, Loader2, Zap, AlertCircle, Copy, Check, Settings2, ChevronLeft, X, ArrowRight } from 'lucide-react';

const ManualAnalysis: React.FC = () => {
  const [senderName, setSenderName] = useState('');
  const [emailBody, setEmailBody] = useState('');
  
  // Response Configuration State
  const [tone, setTone] = useState<ResponseTone>('Professional');
  const [length, setLength] = useState<ResponseLength>('Standard');
  const [context, setContext] = useState('');

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<EmailAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const handleAnalyze = async () => {
    if (!emailBody.trim()) return;
    
    setIsAnalyzing(true);
    setIsPanelOpen(true); // Auto open panel
    setAnalysis(null);
    setError(null);
    
    try {
      const result = await analyzeEmailWithGemini(
        emailBody, 
        senderName || 'Unknown Sender',
        { tone, length, context }
      );
      setAnalysis(result);
    } catch (err: any) {
      console.error("Analysis failed", err);
      setError(err.message || "An unexpected error occurred during analysis.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const copyToClipboard = () => {
    if (analysis?.suggestedReply) {
      navigator.clipboard.writeText(analysis.suggestedReply);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getSentimentColor = (s?: Sentiment) => {
    switch(s) {
      case Sentiment.Positive: return 'bg-green-100 text-green-800 border-green-200';
      case Sentiment.Negative: return 'bg-red-100 text-red-800 border-red-200';
      case Sentiment.Angry: return 'bg-red-100 text-red-800 border-red-200 font-bold';
      case Sentiment.Urgent: return 'bg-orange-100 text-orange-800 border-orange-200';
      case Sentiment.Confused: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="h-full flex relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm animate-fade-in">
      
      {/* Main Content (Input Section) */}
      <div className="flex-1 flex flex-col min-w-0 bg-white relative z-0">
        <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center space-x-2 flex-shrink-0">
           <Zap className="w-5 h-5 text-indigo-600" />
           <h2 className="font-bold text-gray-800">Analysis Playground</h2>
        </div>
        
        <div className="p-6 flex-1 flex flex-col space-y-4 overflow-y-auto">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sender Name (Optional)</label>
            <input 
              type="text" 
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="e.g. John Smith"
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <div className="flex-1 flex flex-col">
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Content</label>
            <textarea 
              value={emailBody}
              onChange={(e) => setEmailBody(e.target.value)}
              placeholder="Paste the email content here..."
              className="flex-1 w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none transition-all min-h-[200px]"
            />
          </div>

          {/* Response Settings */}
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-4">
             <div className="flex items-center space-x-2 text-indigo-700 mb-2">
                <Settings2 className="w-4 h-4" />
                <span className="text-sm font-bold">Response Configuration</span>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Tone</label>
                  <select 
                    value={tone}
                    onChange={(e) => setTone(e.target.value as ResponseTone)}
                    className="w-full p-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    <option value="Professional">Professional</option>
                    <option value="Friendly">Friendly</option>
                    <option value="Empathetic">Empathetic</option>
                    <option value="Formal">Formal</option>
                    <option value="Direct">Direct</option>
                  </select>
               </div>
               <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Length</label>
                  <select 
                    value={length}
                    onChange={(e) => setLength(e.target.value as ResponseLength)}
                    className="w-full p-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    <option value="Standard">Standard</option>
                    <option value="Concise">Concise</option>
                    <option value="Detailed">Detailed</option>
                  </select>
               </div>
             </div>

             <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Additional Context / Instructions</label>
                <input 
                  type="text"
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  placeholder="e.g. Mention the 20% discount code, or decline politely..."
                  className="w-full p-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
             </div>
          </div>
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end flex-shrink-0">
           <button 
             onClick={handleAnalyze}
             disabled={isAnalyzing || !emailBody.trim()}
             className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold text-white transition-all shadow-md ${
               !emailBody.trim() ? 'bg-gray-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200'
             }`}
           >
             {isAnalyzing ? (
               <>
                 <Loader2 className="w-5 h-5 animate-spin" />
                 <span>Analyzing...</span>
               </>
             ) : (
               <>
                 <Sparkles className="w-5 h-5" />
                 <span>Analyze & Draft</span>
               </>
             )}
           </button>
        </div>

        {/* Floating Side Button Trigger */}
        {!isPanelOpen && (
           <button 
              onClick={() => setIsPanelOpen(true)}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.08)] p-1.5 rounded-l-xl z-10 hover:bg-gray-50 text-indigo-600 transition-all hover:pr-2 group"
              title="Open AI Insights"
           >
              <div className="flex flex-col items-center py-2 space-y-2">
                  <ChevronLeft className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span style={{ writingMode: 'vertical-rl' }} className="text-[10px] font-bold tracking-widest uppercase rotate-180 py-2">
                    Insights
                  </span>
              </div>
           </button>
        )}
      </div>

      {/* Side Panel (AI Insights) */}
      <div 
        className={`border-l border-gray-200 bg-white transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] flex flex-col relative z-20 shadow-xl
          ${isPanelOpen ? 'w-full md:w-[450px] opacity-100 translate-x-0' : 'w-0 opacity-0 translate-x-20 overflow-hidden'}
        `}
      >
         <div className="w-full md:w-[450px] flex flex-col h-full"> {/* Fixed inner width to prevent layout squashing */}
            <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-indigo-50 to-white flex items-center justify-between flex-shrink-0">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-indigo-600" />
                  <span className="font-bold text-gray-800">AI Insights</span>
                  {analysis && <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-medium">Ready</span>}
                </div>
                <button 
                  onClick={() => setIsPanelOpen(false)}
                  className="p-1 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-white">
                {!analysis && !isAnalyzing && !error ? (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400 text-center space-y-4">
                      <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
                        <ArrowRight className="w-6 h-6 opacity-20" />
                      </div>
                      <p className="text-sm max-w-[200px]">Analysis results will appear here after you click Analyze.</p>
                    </div>
                ) : isAnalyzing ? (
                   <div className="h-full flex flex-col items-center justify-center space-y-4">
                      <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
                      <p className="text-gray-500 font-medium animate-pulse">Consulting Gemini...</p>
                   </div>
                ) : error ? (
                   <div className="h-full flex flex-col items-center justify-center space-y-4 px-2 text-center">
                      <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center">
                          <AlertCircle className="w-8 h-8 text-red-500" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-800">Analysis Failed</h3>
                      <p className="text-sm text-gray-500 break-words max-w-full">{error}</p>
                      <button 
                          onClick={handleAnalyze}
                          className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-lg font-medium text-sm hover:bg-indigo-100 transition-colors"
                      >
                          Try Again
                      </button>
                   </div>
                ) : analysis ? (
                   <div className="space-y-6 animate-fade-in">
                     {/* Top Metrics */}
                     <div className="grid grid-cols-2 gap-4">
                        <div className={`p-4 rounded-xl border ${getSentimentColor(analysis.sentiment)}`}>
                            <p className="text-xs opacity-70 uppercase tracking-wide font-bold">Sentiment</p>
                            <p className="font-bold text-xl">{analysis.sentiment}</p>
                        </div>
                        <div className="p-4 rounded-xl border border-blue-100 bg-blue-50 text-blue-800">
                          <p className="text-xs opacity-70 uppercase tracking-wide font-bold">Urgency</p>
                          <div className="flex items-center space-x-2">
                            <p className="font-bold text-xl">{analysis.urgencyScore}/10</p>
                            {analysis.urgencyScore > 7 && <AlertCircle className="w-5 h-5 text-orange-500" />}
                          </div>
                        </div>
                     </div>

                     {/* Intent & Summary */}
                     <div className="space-y-3">
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                            <p className="text-xs text-gray-500 uppercase tracking-wide font-bold mb-1">Intent</p>
                            <p className="text-gray-800 font-medium text-lg">{analysis.intent}</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                            <p className="text-xs text-gray-500 uppercase tracking-wide font-bold mb-1">Summary</p>
                            <p className="text-gray-700">{analysis.summary}</p>
                        </div>
                     </div>

                     {/* Suggested Reply */}
                     <div className="border-t border-gray-100 pt-6">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-2">
                                 <h3 className="font-bold text-gray-800">Suggested Response</h3>
                            </div>
                            <button 
                              onClick={copyToClipboard}
                              className="flex items-center space-x-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors bg-indigo-50 px-2 py-1 rounded-lg"
                            >
                               {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                               <span>{copied ? 'Copied!' : 'Copy'}</span>
                            </button>
                        </div>
                        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-700 leading-relaxed whitespace-pre-wrap shadow-inner">
                            {analysis.suggestedReply}
                        </div>
                     </div>
                   </div>
                ) : null}
            </div>
         </div>
      </div>
    </div>
  );
};

export default ManualAnalysis;