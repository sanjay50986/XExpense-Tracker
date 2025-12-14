import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const PieChartCom = ({ data }) => {

  const processData = (expenses) => {
    if (!expenses) return [];
    const categories = ['food', 'entertainment', 'travel'];

    return categories.map(cat => {
      const value = expenses
        .filter(e => e.category === cat)
        .reduce((acc, curr) => acc + Number(curr.price), 0);
      return {
        name: cat.charAt(0).toUpperCase() + cat.slice(1),
        value: value
      };
    }).filter(item => item.value > 0);
  };

  const chartData = data && data.length > 0 ? processData(data) : [
    { name: "Food", value: 30 },
    { name: "Entertainment", value: 70 },
    { name: "Travel", value: 10 },
  ];

  const COLORS = ["#A020F0", "#FF8C32", "#F7E65A"];




  return (
    <div
      style={{

      }}
    >
      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            outerRadius={120}
            dataKey="value"
            label={({ value }) => `${value}%`}
            labelStyle={{
              fill: "#fff",
              fontSize: 18,
              fontWeight: "bold",
            }}
          >
            {chartData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Legend
            layout="horizontal"
            verticalAlign="bottom"
            align="center"
            wrapperStyle={{ color: "white", marginTop: 20 }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PieChartCom;
