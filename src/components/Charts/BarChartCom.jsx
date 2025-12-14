import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const BarChartCom = ({ data }) => {
  // Default data for preview if not provided
  const chartData = data || [
    { name: 'Entertainment', value: 800 },
    { name: 'Food', value: 500 },
    { name: 'Travel', value: 300 },
  ];

  return (
    <div style={{ width: '100%', height: 250 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          layout="vertical"
          data={chartData}
          margin={{ top: -20, right: 30, left: 20, bottom: 5 }}
        >
          <XAxis type="number" hide />
          <YAxis
            dataKey="name"
            type="category"
            tickLine={false}
            axisLine={false}
            width={100}
          />
          <Bar
            dataKey="value"
            fill="#8784d2"
            barSize={20}
            radius={[0, 10, 10, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChartCom;