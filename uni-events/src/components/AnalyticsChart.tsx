'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface AnalyticsChartProps {
  data: {
    title: string;
    soldSeats: number;
    totalSeats: number;
  }[];
}

const AnalyticsChart = ({ data }: AnalyticsChartProps) => {
  return (
    <div className="h-full w-full min-h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="title" />
          <YAxis />
          <Tooltip 
            contentStyle={{ backgroundColor: '#fff', borderRadius: '8px' }}
            cursor={{ fill: 'transparent' }}
          />
          <Legend />
          
          {/* Bar for Total Capacity (Gray background bar) */}
          <Bar 
            dataKey="totalSeats" 
            name="Total Capacity" 
            fill="#e5e7eb" 
            radius={[4, 4, 0, 0]} 
          />
          
          {/* Bar for Sold Seats (Purple foreground bar) */}
          {/* We use a negative margin or just stack them if you prefer, 
              but side-by-side (default) is clearest for examiners */}
          <Bar 
            dataKey="soldSeats" 
            name="Tickets Sold" 
            fill="#4f46e5" 
            radius={[4, 4, 0, 0]} 
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AnalyticsChart;