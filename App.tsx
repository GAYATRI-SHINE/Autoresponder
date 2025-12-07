import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ManualAnalysis from './components/ManualAnalysis';
import LandingPage from './components/LandingPage';
import { Email, DashboardStats, Sentiment, ActivityDataPoint, LogEntry } from './types';
import { getInitialEmails, generateMockEmail } from './services/mockData';
import { Menu } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const App: React.FC = () => {
  const [showLanding, setShowLanding] = useState(true);
  const [currentView, setCurrentView] = useState<'dashboard' | 'playground'>('playground');
  const [emails, setEmails] = useState<Email[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Real-time simulation state
  const [activityData, setActivityData] = useState<ActivityDataPoint[]>([
    { name: 'Mon', emails: 12 },
    { name: 'Tue', emails: 19 },
    { name: 'Wed', emails: 15 },
    { name: 'Thu', emails: 22 },
    { name: 'Today', emails: 8 }
  ]);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  useEffect(() => {
    // Load initial mock data
    setEmails(getInitialEmails());
  }, []);

  // Real-time Data Simulation Effect
  useEffect(() => {
    // Only run simulation if we are in the app dashboard view and not on landing page
    if (showLanding || currentView !== 'dashboard') return;

    const interval = setInterval(() => {
      // 40% chance to simulate a new event per tick
      if (Math.random() > 0.6) {
        
        const newEmail = generateMockEmail();
        
        // Simulate instant analysis for the dashboard visual
        const sentiments = [Sentiment.Positive, Sentiment.Negative, Sentiment.Neutral, Sentiment.Urgent, Sentiment.Angry];
        const randomSentiment = sentiments[Math.floor(Math.random() * sentiments.length)];
        
        newEmail.status = 'processed';
        newEmail.analysis = {
            sentiment: randomSentiment,
            intent: 'Simulated Intent',
            urgencyScore: Math.floor(Math.random() * 10) + 1,
            summary: 'Auto-processed via stream',
            suggestedReply: '...',
            confidence: 0.85 + (Math.random() * 0.14)
        };

        // 1. Add Email
        setEmails(prev => [newEmail, ...prev]);

        // 2. Update Activity Chart (Increment "Today")
        setActivityData(prev => {
            const newData = [...prev];
            const todayIndex = newData.findIndex(d => d.name === 'Today');
            if (todayIndex !== -1) {
                newData[todayIndex] = { ...newData[todayIndex], emails: newData[todayIndex].emails + 1 };
            }
            return newData;
        });

        // 3. Add Log
        const logMsg = `New email from ${newEmail.sender} - Detected: ${randomSentiment}`;
        const newLog: LogEntry = {
            id: uuidv4(),
            message: logMsg,
            timestamp: new Date().toLocaleTimeString(),
            type: randomSentiment === Sentiment.Negative || randomSentiment === Sentiment.Angry ? 'warning' : 'success'
        };
        setLogs(prev => [newLog, ...prev].slice(0, 5)); // Keep last 5 logs
      }
    }, 2500); // Run every 2.5 seconds

    return () => clearInterval(interval);
  }, [currentView, showLanding]);

  const calculateStats = (): DashboardStats => {
    const total = emails.length;
    const sentimentCounts = emails.reduce((acc, curr) => {
      const s = curr.analysis?.sentiment || 'Neutral';
      acc[s] = (acc[s] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Ensure we have data for the pie chart even if empty
    const keys = Object.keys(sentimentCounts);
    let sentimentBreakdown = [];
    
    if (keys.length > 0) {
        sentimentBreakdown = keys.map(key => ({
            name: key,
            value: sentimentCounts[key],
            color: getColorForSentiment(key as Sentiment)
        }));
    } else {
         sentimentBreakdown = [
            { name: 'Waiting...', value: 1, color: '#E5E7EB' }
         ];
    }

    return {
      totalEmails: total,
      sentimentBreakdown,
      avgResponseTime: "0.8s", // Mock fast AI speed
      accuracy: 94,
      activityData,
      recentLogs: logs
    };
  };

  const getColorForSentiment = (s: Sentiment): string => {
    switch(s) {
      case Sentiment.Positive: return '#10B981';
      case Sentiment.Neutral: return '#9CA3AF';
      case Sentiment.Negative: return '#EF4444';
      case Sentiment.Angry: return '#DC2626';
      case Sentiment.Urgent: return '#F97316';
      case Sentiment.Confused: return '#FBBF24';
      default: return '#E5E7EB';
    }
  };

  if (showLanding) {
    return <LandingPage onGetStarted={() => setShowLanding(false)} />;
  }

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        setCurrentView={(view) => setCurrentView(view)}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      
      <div className="flex-1 flex flex-col h-full relative">
        {/* Mobile Header */}
        <div className="md:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between flex-shrink-0 z-10">
           <h1 className="text-lg font-bold text-indigo-700">AutoRespondr</h1>
           <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-gray-600">
             <Menu className="w-6 h-6" />
           </button>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden p-4 md:p-6 relative">
           {currentView === 'dashboard' && (
             <div className="h-full overflow-y-auto pr-2 pb-20">
               <Dashboard stats={calculateStats()} />
             </div>
           )}
           
           {currentView === 'playground' && (
             <ManualAnalysis />
           )}
        </main>
      </div>
    </div>
  );
};

export default App;