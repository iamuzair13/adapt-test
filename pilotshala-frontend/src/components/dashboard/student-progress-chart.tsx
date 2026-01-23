"use client";

import {
  LineChart,
  Line,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface Props {
  data?: {
    title: string;
    date: string;
    score: number;
  }[];
}

export const StudentProgressChart: React.FC<Props> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <LineChart
        data={data}
        margin={{
          top: 12,
          right: 10,
          left: 10,
          bottom: 0,
        }}
      >
        <CartesianGrid strokeDasharray="3 6" vertical={false} />
        {/* <XAxis dataKey="title" tickLine={false} axisLine={false} /> */}
        <YAxis
          tickLine={false}
          axisLine={false}
          domain={[0, 100]}
          width={30}
          fontSize="12px"
          tickFormatter={(value) => `${value}%`}
          // textAnchor="middle"
        />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey="score"
          name="Score (%)"
          stroke="#2563eb"
          strokeWidth={2}
          dot={{ r: 4 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};
