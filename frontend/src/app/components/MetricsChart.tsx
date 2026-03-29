import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine
} from 'recharts';
import { GlassCard } from './GlassCard';

interface MetricsChartProps {
  title: string;
  data: any[];
  type?: 'line' | 'bar' | 'area';
  dataKeys: { key: string; color: string; name: string }[];
  height?: number;
  showThreshold?: boolean;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background/95 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-2xl ring-1 ring-white/20">
        <p className="text-sm font-semibold mb-2">{label}</p>
        <div className="space-y-1.5">
          {payload.map((item: any, index: number) => (
            <div key={index} className="flex items-center gap-3">
              <div 
                className="w-2.5 h-2.5 rounded-full" 
                style={{ backgroundColor: item.color }} 
              />
              <span className="text-xs text-muted-foreground mr-auto">{item.name}</span>
              <span className="text-xs font-mono font-bold">
                {typeof item.value === 'number' && item.value < 1 
                  ? (item.value * 100).toFixed(1) + '%' 
                  : item.value}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 pt-2 border-t border-white/5 flex items-center gap-2">
           <div className="w-1.5 h-1.5 rounded-full bg-[var(--status-success)] animate-pulse" />
           <span className="text-[10px] text-muted-foreground">Live data from FastAPI</span>
        </div>
      </div>
    );
  }
  return null;
};

export function MetricsChart({ 
  title, 
  data, 
  type = 'line', 
  dataKeys, 
  height = 300,
  showThreshold = false
}: MetricsChartProps) {
  const ChartComponent = type === 'bar' ? BarChart : type === 'area' ? AreaChart : LineChart;
  const DataComponent = type === 'bar' ? Bar : type === 'area' ? Area : Line;

  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold">{title}</h3>
        <div className="flex gap-2">
           <span className="w-2 h-2 rounded-full bg-[var(--ai-blue)]" />
           <span className="w-2 h-2 rounded-full bg-[var(--ai-purple)] opacity-50" />
        </div>
      </div>
      <div style={{ width: '100%', height }}>
        <ResponsiveContainer>
          <ChartComponent data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'currentColor', fontSize: 11, opacity: 0.5 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'currentColor', fontSize: 11, opacity: 0.5 }}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
            <Legend 
              verticalAlign="top" 
              align="right" 
              iconType="circle"
              wrapperStyle={{ paddingBottom: '20px', fontSize: '11px', opacity: 0.7 }}
            />
            {showThreshold && (
              <ReferenceLine y={0.90} label={{ position: 'right', value: 'SLA', fill: 'var(--status-error)', fontSize: 10 }} stroke="var(--status-error)" strokeDasharray="3 3" />
            )}
            {dataKeys.map((item) => (
              <React.Fragment key={item.key}>
                {type === 'line' && (
                  <Line
                    type="monotone"
                    dataKey={item.key}
                    name={item.name}
                    stroke={item.color}
                    strokeWidth={3}
                    dot={{ r: 4, strokeWidth: 0, fill: item.color }}
                    activeDot={{ r: 6, strokeWidth: 0, fill: item.color }}
                  />
                )}
                {type === 'bar' && (
                  <Bar
                    dataKey={item.key}
                    name={item.name}
                    fill={item.color}
                    radius={[6, 6, 0, 0]}
                  />
                )}
                {type === 'area' && (
                  <Area
                    type="monotone"
                    dataKey={item.key}
                    name={item.name}
                    stroke={item.color}
                    strokeWidth={2}
                    fill={`url(#color${item.key})`}
                    activeDot={{ r: 6, strokeWidth: 0, fill: item.color }}
                  />
                )}
              </React.Fragment>
            ))}
            {type === 'area' && (
              <defs>
                {dataKeys.map((item) => (
                  <linearGradient key={item.key} id={`color${item.key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={item.color} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={item.color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
            )}
          </ChartComponent>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
