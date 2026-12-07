import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Users, DollarSign, Activity, TrendingUp } from 'lucide-react';

// Simulated Sales Data
const leadData = [
  { name: 'Week 1', newLeads: 12, contacted: 8, closed: 2 },
  { name: 'Week 2', newLeads: 18, contacted: 14, closed: 4 },
  { name: 'Week 3', newLeads: 25, contacted: 20, closed: 6 },
  { name: 'Week 4', newLeads: 30, contacted: 25, closed: 9 },
];

const conversionData = [
    { name: 'Mon', rate: 20 },
    { name: 'Tue', rate: 35 },
    { name: 'Wed', rate: 25 },
    { name: 'Thu', rate: 45 },
    { name: 'Fri', rate: 55 },
    { name: 'Sat', rate: 30 },
    { name: 'Sun', rate: 25 },
];

const StatCard = ({ title, value, icon: Icon, color, subtext }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        {subtext && <p className="text-xs text-green-600 mt-1 flex items-center"><TrendingUp className="w-3 h-3 mr-1"/> {subtext}</p>}
      </div>
      <div className={`p-3 rounded-full ${color} bg-opacity-10`}>
        <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
      </div>
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col">
        <h1 className="text-2xl font-bold text-gray-900">Sales Command Center</h1>
        <p className="text-gray-500">Real-time overview of your automation funnel.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Leads" value="85" icon={Users} color="bg-blue-600" subtext="+12% this week" />
        <StatCard title="Pipeline Value" value="$12,450" icon={DollarSign} color="bg-green-600" subtext="Estimated" />
        <StatCard title="Conversion Rate" value="24%" icon={Activity} color="bg-purple-600" subtext="Target: 20%" />
        <StatCard title="Pending Follow-ups" value="12" icon={Users} color="bg-orange-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Funnel Performance */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-96">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Lead Pipeline Progress</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={leadData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorClosed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="newLeads" stroke="#3b82f6" fillOpacity={1} fill="url(#colorLeads)" name="New Leads" />
              <Area type="monotone" dataKey="closed" stroke="#10b981" fillOpacity={1} fill="url(#colorClosed)" name="Closed Deals" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Activity Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-96">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Daily Conversion Activity</h3>
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={conversionData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Bar dataKey="rate" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Conversion %" />
                </BarChart>
            </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
