import React from 'react';
import { Email, Sentiment } from '../types';
import { Search, RefreshCw, ChevronRight, Mail, AlertCircle } from 'lucide-react';

interface EmailListProps {
  emails: Email[];
  onSelectEmail: (email: Email) => void;
  onRefresh: () => void;
}

const EmailList: React.FC<EmailListProps> = ({ emails, onSelectEmail, onRefresh }) => {
  const getSentimentBadge = (sentiment?: Sentiment) => {
    switch (sentiment) {
      case Sentiment.Positive:
        return <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium">Positive</span>;
      case Sentiment.Negative:
        return <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded-full font-medium">Negative</span>;
      case Sentiment.Angry:
        return <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full font-bold">Angry</span>;
      case Sentiment.Urgent:
         return <span className="bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded-full font-medium">Urgent</span>;
      case Sentiment.Neutral:
         return <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full font-medium">Neutral</span>;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 h-[calc(100vh-8rem)] flex flex-col animate-fade-in">
      <div className="p-4 border-b border-gray-100 flex items-center justify-between">
        <h2 className="font-bold text-gray-800 text-lg">Inbox</h2>
        <div className="flex items-center space-x-2">
            <button 
                onClick={onRefresh}
                className="p-2 hover:bg-gray-50 rounded-lg text-gray-500 transition-colors"
                title="Simulate Fetching Emails"
            >
                <RefreshCw className="w-4 h-4" />
            </button>
        </div>
      </div>

      <div className="p-4 border-b border-gray-100">
        <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input 
                type="text" 
                placeholder="Search emails..." 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
            />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {emails.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-400">
             <Mail className="w-12 h-12 mb-2 opacity-20" />
             <p>No emails found</p>
          </div>
        ) : (
          emails.map((email) => (
            <div 
              key={email.id}
              onClick={() => onSelectEmail(email)}
              className={`p-4 border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors group ${!email.isRead ? 'bg-indigo-50/30' : ''}`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center space-x-2">
                   <h3 className={`text-sm ${!email.isRead ? 'font-bold text-gray-900' : 'font-medium text-gray-700'}`}>
                     {email.sender}
                   </h3>
                   {getSentimentBadge(email.analysis?.sentiment)}
                   {email.status === 'replied' && (
                       <span className="text-xs text-gray-400 flex items-center">
                           <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></span>Replied
                       </span>
                   )}
                </div>
                <span className="text-xs text-gray-400 whitespace-nowrap">
                  {new Date(email.timestamp).toLocaleDateString()}
                </span>
              </div>
              
              <div className="flex justify-between items-end">
                <div className="flex-1 pr-4">
                    <p className={`text-sm mb-1 ${!email.isRead ? 'font-bold text-gray-800' : 'text-gray-600'}`}>
                        {email.subject}
                    </p>
                    <p className="text-xs text-gray-500 line-clamp-1">
                        {email.body}
                    </p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-indigo-400 transition-colors" />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EmailList;
