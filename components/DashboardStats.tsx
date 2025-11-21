import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', minutes: 40 },
  { name: 'Tue', minutes: 30 },
  { name: 'Wed', minutes: 65 },
  { name: 'Thu', minutes: 45 },
  { name: 'Fri', minutes: 80 },
  { name: 'Sat', minutes: 20 },
  { name: 'Sun', minutes: 55 },
];

const DashboardStats: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-sm font-medium text-gray-500">Minutes Saved</h3>
          <p className="text-2xl font-bold text-gray-800">1,240m</p>
        </div>
        <div className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">
          +12.5%
        </div>
      </div>
      <div className="flex-1 min-h-[120px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorMin" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Tooltip 
                contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                itemStyle={{ color: '#3b82f6' }}
            />
            <Area type="monotone" dataKey="minutes" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorMin)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DashboardStats;
