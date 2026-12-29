'use client';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { latency, expenses } from '@/lib/demo';

const tip = { background: '#191c20', border: '1px solid #24272d', borderRadius: 6,
  fontSize: 12, color: '#e6e8eb' };
const tick = { fill: '#646c76', fontSize: 11 };
const grid = '#1d2025';

export function LatencyChart() {
  return (
    <div className="h-[240px]">
      <ResponsiveContainer>
        <AreaChart data={latency} margin={{ top: 4, right: 4, bottom: 0, left: -12 }}>
          <CartesianGrid stroke={grid} vertical={false} />
          <XAxis dataKey="t" tick={tick} axisLine={false} tickLine={false} minTickGap={40} />
          <YAxis tick={tick} axisLine={false} tickLine={false} unit="ms" />
          <Tooltip contentStyle={tip} cursor={{ stroke: '#2e333b' }} />
          <Area dataKey="p99" stroke="#8a5a55" fill="transparent" strokeWidth={1} strokeDasharray="4 4" />
          <Area dataKey="p95" stroke="#8fb3d9" fill="#8fb3d914" strokeWidth={1.6} />
          <Area dataKey="p50" stroke="#5b6672" fill="transparent" strokeWidth={1.2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CostChart() {
  const d = expenses.slice(0, 5);
  const colors = ['#7d99b8', '#5b7a5e', '#8a7a4a', '#5b6672', '#4a5568'];
  return (
    <div className="h-[220px]">
      <ResponsiveContainer>
        <PieChart>
          <Pie data={d} dataKey="amount" nameKey="provider" innerRadius={58} outerRadius={88}
            paddingAngle={1.5} stroke="#15171a" strokeWidth={2}>
            {d.map((_, i) => <Cell key={i} fill={colors[i]} />)}
          </Pie>
          <Tooltip contentStyle={tip} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function GrowthChart() {
  return (
    <div className="h-[220px]">
      <ResponsiveContainer>
        <BarChart data={latency.filter((_, i) => i % 2 === 0)}
          margin={{ top: 4, right: 4, bottom: 0, left: -12 }}>
          <CartesianGrid stroke={grid} vertical={false} />
          <XAxis dataKey="t" tick={tick} axisLine={false} tickLine={false} minTickGap={40} />
          <YAxis tick={tick} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tip} cursor={{ fill: '#ffffff08' }} />
          <Bar dataKey="req" fill="#3d5a78" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
