// src/components/dashboard/StatsChart.jsx
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const retardData = [
  { name: '09/29', val1: 400, val2: 240 }, { name: '09/30', val1: 650, val2: 300 },
  { name: '02/10', val1: 780, val2: 500 }, { name: '01/05', val1: 680, val2: 450 },
  { name: '05/05', val1: 1000, val2: 600 }, { name: '10/06', val1: 750, val2: 480 },
  { name: '02/10', val1: 850, val2: 550 }, { name: '09/12', val1: 780, val2: 510 },
];

const absenceData = [
  { name: '09', val1: 40, val2: 28 }, { name: '09/13', val1: 60, val2: 35 },
  { name: '08/13', val1: 90, val2: 55 }, { name: '09/13', val1: 70, val2: 40 },
  { name: '03/10', val1: 80, val2: 42 }, { name: '09/21', val1: 65, val2: 38 },
  { name: '09/17', val1: 95, val2: 50 },
];

export default function StatsChart({ title, type }) {
  const data = type === 'retard' ? retardData : absenceData;

  return (
    <div className="chart-container">
      <h3>{title}</h3>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorVal1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#c1b2fa" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#c1b2fa" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorVal2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ffd8a8" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#ffd8a8" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="name" axisLine={false} tickLine={false} dy={10} />
          <YAxis axisLine={false} tickLine={false} dx={-10}/>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <Tooltip />
          <Area type="monotone" dataKey="val1" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorVal1)" strokeWidth={2} />
          <Area type="monotone" dataKey="val2" stroke="#f97316" fillOpacity={1} fill="url(#colorVal2)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}