import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { DashboardStats } from '../types';
import { Users, Clock, CheckCircle, Radio, Activity } from 'lucide-react';

interface DashboardProps {
  stats: DashboardStats;
}

const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  // Safe default data if stats are empty
  const sentimentData = stats.sentimentBreakdown.length > 0 
    ? stats.sentimentBreakdown 
    : [
        { name: 'Neutral', value: 1, color: '#9CA3AF' }
      ];

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Live Overview</h2>
        <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-full border border-gray-200 shadow-sm">
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </div>
            <span className="text-sm font-medium text-gray-600">System Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Emails" 
          value={stats.totalEmails} 
          icon={<Users className="w-5 h-5 text-blue-600" />} 
          trend="Live" 
        />
        <StatCard 
          title="Avg Latency" 
          value={stats.avgResponseTime} 
          icon={<Clock className="w-5 h-5 text-orange-600" />} 
          trend="Stable" 
        />
        <StatCard 
          title="Model Confidence" 
          value={`${stats.accuracy}%`} 
          icon={<CheckCircle className="w-5 h-5 text-green-600" />} 
          trend="+0.2%" 
        />
         <StatCard 
          title="Traffic Vol" 
          value="High"
          icon={<Activity className="w-5 h-5 text-purple-600" />} 
          trend="Increasing" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sentiment Chart */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Sentiment Split</h3>
          <div className="h-64 w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Inbox Activity</h3>
           <div className="h-64 w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.activityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <Tooltip 
                    cursor={{fill: '#F3F4F6'}} 
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                />
                <Bar dataKey="emails" fill="#6366f1" radius={[6, 6, 0, 0]} animationDuration={1000} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Live Feed Log */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
         <div className="flex items-center space-x-2 mb-4">
            <Radio className="w-5 h-5 text-indigo-600 animate-pulse" />
            <h3 className="text-lg font-bold text-gray-800">Live Processing Feed</h3>
         </div>
         <div className="space-y-3">
            {stats.recentLogs.length === 0 ? (
                <p className="text-gray-400 text-sm italic">Waiting for incoming messages...</p>
            ) : (
                stats.recentLogs.map((log) => (
                    <div key={log.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100 animate-slide-in">
                        <div className="flex items-center space-x-3">
                            <div className={`w-2 h-2 rounded-full ${log.type === 'warning' ? 'bg-red-500' : 'bg-green-500'}`}></div>
                            <span className="text-sm text-gray-700 font-medium">{log.message}</span>
                        </div>
                        <span className="text-xs text-gray-400 font-mono">{log.timestamp}</span>
                    </div>
                ))
            )}
         </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, trend }: { title: string; value: string | number; icon: React.ReactNode; trend: string }) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <span className="text-gray-500 font-medium text-sm">{title}</span>
      <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
    </div>
    <div className="flex items-end space-x-2">
        <span className="text-2xl font-bold text-gray-900">{value}</span>
        <span className={`text-xs font-medium px-2 py-1 rounded-full bg-gray-100 text-gray-600`}>
            {trend}
        </span>
    </div>
  </div>
);

export default Dashboard;