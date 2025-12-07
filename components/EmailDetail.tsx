import React, { useState, useEffect } from 'react';
import { Email, Sentiment } from '../types';
import { analyzeEmailWithGemini } from '../services/geminiService';
import { ArrowLeft, Sparkles, Send, RefreshCw, ThumbsUp, ThumbsDown, AlertCircle, Check, Loader2 } from 'lucide-react';

interface EmailDetailProps {
  email: Email;
  onBack: () => void;
  onUpdateEmail: (email: Email) => void;
  onSendReply: (id: string) => void;
}

const EmailDetail: React.FC<EmailDetailProps> = ({ email, onBack, onUpdateEmail, onSendReply }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [editedReply, setEditedReply] = useState(email.draftReply || '');

  useEffect(() => {
    setEditedReply(email.draftReply || '');
  }, [email.draftReply]);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      // Pass default config or empty since we don't have UI controls in this view
      const analysis = await analyzeEmailWithGemini(email.body, email.sender);
      const updatedEmail: Email = {
        ...email,
        status: 'processed',
        analysis,
        draftReply: analysis.suggestedReply
      };
      onUpdateEmail(updatedEmail);
    } catch (e) {
      console.error("Failed to analyze", e);
    } finally {
      setIsAnalyzing(false);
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
    <div className="h-[calc(100vh-2rem)] flex flex-col md:flex-row gap-6 animate-fade-in">
      {/* Left: Email Content */}
      <div className="flex-1 bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center space-x-4">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-lg font-bold text-gray-900 truncate max-w-md">{email.subject}</h2>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span className="font-medium text-gray-700">{email.sender}</span>
              <span>&lt;{email.senderEmail}&gt;</span>
            </div>
          </div>
        </div>
        
        <div className="flex-1 p-6 overflow-y-auto whitespace-pre-wrap text-gray-700 leading-relaxed">
          {email.body}
        </div>
        
        <div className="p-4 bg-gray-50 border-t border-gray-100 text-xs text-gray-400">
          Received: {new Date(email.timestamp).toLocaleString()}
        </div>
      </div>

      {/* Right: AI Workspace */}
      <div className="w-full md:w-[450px] bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-indigo-50 to-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            <span className="font-bold text-gray-800">AI Assistant</span>
          </div>
          {email.status === 'processed' && (
            <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full font-medium">
               {(email.analysis?.confidence || 0.95) * 100}% Confidence
            </span>
          )}
        </div>

        <div className="flex-1 p-6 overflow-y-auto">
          {email.status === 'unprocessed' || email.status === 'analyzing' ? (
            <div className="h-full flex flex-col items-center justify-center space-y-4 text-center">
              <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center">
                 <Sparkles className="w-8 h-8 text-indigo-500" />
              </div>
              <p className="text-gray-500 max-w-xs">
                Process this email to detect sentiment, intent, and generate a draft response.
              </p>
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl font-medium shadow-md shadow-indigo-200 transition-all flex items-center space-x-2"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate Analysis</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Analysis Cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className={`p-3 rounded-xl border ${getSentimentColor(email.analysis?.sentiment)}`}>
                  <p className="text-xs opacity-70 uppercase tracking-wide font-bold">Sentiment</p>
                  <p className="font-bold text-lg">{email.analysis?.sentiment}</p>
                </div>
                <div className="p-3 rounded-xl border border-blue-100 bg-blue-50 text-blue-800">
                  <p className="text-xs opacity-70 uppercase tracking-wide font-bold">Urgency</p>
                  <div className="flex items-center space-x-1">
                    <p className="font-bold text-lg">{email.analysis?.urgencyScore}/10</p>
                    {email.analysis?.urgencyScore && email.analysis.urgencyScore > 7 && (
                        <AlertCircle className="w-4 h-4 text-orange-500" />
                    )}
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-bold mb-1">Intent</p>
                <p className="text-gray-800 font-medium">{email.analysis?.intent}</p>
              </div>

               <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-bold mb-1">Summary</p>
                <p className="text-gray-700 text-sm">{email.analysis?.summary}</p>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <div className="flex items-center justify-between mb-2">
                   <p className="text-sm font-bold text-gray-800">Suggested Response</p>
                   <div className="flex space-x-1">
                      <button onClick={handleAnalyze} className="p-1 hover:bg-gray-100 rounded text-gray-500" title="Regenerate">
                         <RefreshCw className="w-4 h-4" />
                      </button>
                   </div>
                </div>
                <textarea 
                  value={editedReply}
                  onChange={(e) => setEditedReply(e.target.value)}
                  className="w-full h-48 p-3 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none"
                />
              </div>
            </div>
          )}
        </div>

        {email.status !== 'unprocessed' && (
          <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
             <div className="flex space-x-2">
                 <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-400 hover:text-green-600 transition-colors">
                    <ThumbsUp className="w-4 h-4" />
                 </button>
                  <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-400 hover:text-red-600 transition-colors">
                    <ThumbsDown className="w-4 h-4" />
                 </button>
             </div>
             <button 
               onClick={() => onSendReply(email.id)}
               className={`flex items-center space-x-2 px-6 py-2 rounded-xl font-medium text-white transition-all shadow-md ${
                   email.status === 'replied' ? 'bg-green-600 cursor-default' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200'
               }`}
               disabled={email.status === 'replied'}
             >
                {email.status === 'replied' ? (
                    <>
                        <Check className="w-4 h-4" />
                        <span>Sent</span>
                    </>
                ) : (
                    <>
                        <Send className="w-4 h-4" />
                        <span>Approve & Send</span>
                    </>
                )}
             </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmailDetail;