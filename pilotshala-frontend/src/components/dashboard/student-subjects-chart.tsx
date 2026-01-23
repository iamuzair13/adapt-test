"use client";

import {
  BarChart,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Bar,
  XAxis,
} from "recharts";

interface Props {
  data?: {
    subject: string;
    score: number;
  }[];
}

export const StudentSubjectsChart: React.FC<Props> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart
        data={data}
        margin={{
          top: 12,
          right: 10,
          left: 10,
          bottom: 0,
        }}
      >
        <CartesianGrid strokeDasharray="3 6" vertical={false} />
        <XAxis dataKey="subject" tickLine={false} fontSize="12px" />
        <YAxis
          tickLine={false}
          axisLine={false}
          domain={[0, 100]}
          width={30}
          fontSize="12px"
          tickFormatter={(value) => `${value}%`}
        />
        <Tooltip />
        {/* <Legend /> */}
        <Bar dataKey="score" name="Score (%)" strokeWidth={2} />
      </BarChart>
    </ResponsiveContainer>
  );
};
