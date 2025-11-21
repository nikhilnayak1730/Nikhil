
import React from 'react';
import { GROWTH_DATA } from '../constants';
import { GrowthDataPoint } from '../types';

// Since we are using a CDN, we have to declare the Recharts global object.
declare const Recharts: any;
const { ResponsiveContainer, AreaChart, XAxis, YAxis, CartesianGrid, Tooltip, Area, Legend } = Recharts;

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800 p-4 border border-slate-700 rounded-lg shadow-lg">
        <p className="font-bold text-white">{`Year: ${label}`}</p>
        <p className="text-sky-400">{`Subscribers: ${(payload[0].value / 1_000_000).toLocaleString()}M`}</p>
      </div>
    );
  }
  return null;
};

const GrowthChart: React.FC = () => {
  return (
    <section id="growth" className="py-20 md:py-32 bg-slate-950/50">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Explosive Channel Growth
        </h3>
        <p className="max-w-3xl mx-auto text-slate-400 mb-12">
          From humble beginnings to becoming the most subscribed individual creator, his growth has been nothing short of meteoric.
        </p>
        <div className="w-full h-[300px] md:h-[500px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={GROWTH_DATA}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <defs>
                <linearGradient id="colorSubscribers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="year" stroke="#94a3b8" />
              <YAxis 
                stroke="#94a3b8" 
                tickFormatter={(value) => `${value / 1_000_000}M`}
                domain={[0, (dataMax: number) => dataMax * 1.1]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend verticalAlign="top" height={36} />
              <Area 
                type="monotone" 
                dataKey="subscribers" 
                stroke="#0ea5e9" 
                fillOpacity={1} 
                fill="url(#colorSubscribers)"
                name="Subscribers (in Millions)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default GrowthChart;
