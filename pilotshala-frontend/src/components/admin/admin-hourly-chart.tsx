"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { AnalyticsPeriod } from "./analytics-period-selector";
import dayjs from "dayjs";

interface TimeDataPoint {
  hour?: number; // For daily period
  day?: number; // For weekly/monthly periods (day of month)
  date?: string; // For weekly/monthly periods (full date)
  totalUsers: number;
  activeUsers: number;
  uniqueUsers: number;
  lastUpdated?: string | null;
}

interface AnalyticsData {
  period: AnalyticsPeriod;
  startDate: string;
  endDate?: string;
  timeData: TimeDataPoint[];
  summary: {
    totalActiveUsers: number;
    maxActiveUsers: number;
    avgActiveUsers: number;
    peakHour?: number; // For daily
    peakDay?: number; // For weekly/monthly
    peakDate?: string; // For weekly/monthly
  };
}

interface AdminHourlyChartProps {
  data?: AnalyticsData;
  isLoading?: boolean;
}

export function AdminHourlyChart({ data, isLoading }: AdminHourlyChartProps) {
  if (isLoading) {
    return (
      <div className="h-[350px] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-sm text-muted-foreground">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (!data || !data.timeData || data.timeData.length === 0) {
    return (
      <div className="h-[350px] flex items-center justify-center">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">No data available</p>
        </div>
      </div>
    );
  }

  // Transform data for the chart based on period
  const chartData = data.timeData.map((point) => {
    let label = "";
    if (data.period === "daily" && point.hour !== undefined) {
      label = `${point.hour}:00`;
    } else if (data.period === "weekly" && point.date) {
      label = dayjs(point.date).format("MMM DD");
    } else if (data.period === "monthly" && point.date) {
      label = dayjs(point.date).format("MMM DD");
    } else if (point.day !== undefined) {
      label = `Day ${point.day}`;
    }

    return {
      label,
      totalUsers: point.totalUsers,
      activeUsers: point.activeUsers,
      uniqueUsers: point.uniqueUsers,
    };
  });

  const getXAxisLabel = () => {
    switch (data.period) {
      case "daily":
        return "Hour";
      case "weekly":
        return "Day";
      case "monthly":
        return "Day";
      default:
        return "Time";
    }
  };

  const getDateRangeLabel = () => {
    if (data.period === "daily") {
      return dayjs(data.startDate).format("MMMM DD, YYYY");
    } else if (data.period === "weekly") {
      if (data.endDate) {
        return `${dayjs(data.startDate).format("MMM DD")} - ${dayjs(data.endDate).format("MMM DD, YYYY")}`;
      }
      const weekStart = dayjs(data.startDate).startOf("week");
      const weekEnd = dayjs(data.startDate).endOf("week");
      return `${weekStart.format("MMM DD")} - ${weekEnd.format("MMM DD, YYYY")}`;
    } else if (data.period === "monthly") {
      return dayjs(data.startDate).format("MMMM YYYY");
    }
    return dayjs(data.startDate).format("MMMM DD, YYYY");
  };

  return (
    <div className="space-y-4">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded-lg">
          <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">Total Active</p>
          <p className="text-lg font-bold text-blue-700 dark:text-blue-300">
            {data.summary.totalActiveUsers}
          </p>
        </div>
        <div className="bg-green-50 dark:bg-green-950/20 p-3 rounded-lg">
          <p className="text-xs text-green-600 dark:text-green-400 font-medium">Max Active</p>
          <p className="text-lg font-bold text-green-700 dark:text-green-300">
            {data.summary.maxActiveUsers}
          </p>
        </div>
        <div className="bg-purple-50 dark:bg-purple-950/20 p-3 rounded-lg">
          <p className="text-xs text-purple-600 dark:text-purple-400 font-medium">Avg Active</p>
          <p className="text-lg font-bold text-purple-700 dark:text-purple-300">
            {data.summary.avgActiveUsers.toFixed(1)}
          </p>
        </div>
        <div className="bg-orange-50 dark:bg-orange-950/20 p-3 rounded-lg">
          <p className="text-xs text-orange-600 dark:text-orange-400 font-medium">
            {data.period === "daily" ? "Peak Hour" : "Peak Day"}
          </p>
          <p className="text-lg font-bold text-orange-700 dark:text-orange-300">
            {data.period === "daily" 
              ? `${data.summary.peakHour}:00`
              : data.summary.peakDate 
                ? dayjs(data.summary.peakDate).format("MMM DD")
                : `Day ${data.summary.peakDay}`}
          </p>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={350}>
        <LineChart
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis 
            dataKey="label" 
            tickLine={false} 
            axisLine={false}
            tick={{ fontSize: 12 }}
            label={{ value: getXAxisLabel(), position: "insideBottom", offset: -5 }}
          />
          <YAxis 
            tickLine={false} 
            axisLine={false}
            tick={{ fontSize: 12 }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="totalUsers"
            stroke="#2563eb"
            strokeWidth={2}
            dot={{ fill: '#2563eb', strokeWidth: 2, r: 4 }}
            name="Total Users"
          />
          <Line
            type="monotone"
            dataKey="activeUsers"
            stroke="#16a34a"
            strokeWidth={2}
            dot={{ fill: '#16a34a', strokeWidth: 2, r: 4 }}
            name="Active Users"
          />
          <Line
            type="monotone"
            dataKey="uniqueUsers"
            stroke="#dc2626"
            strokeWidth={2}
            dot={{ fill: '#dc2626', strokeWidth: 2, r: 4 }}
            name="Unique Users"
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Date Display */}
      <div className="text-center text-sm text-muted-foreground">
        Analytics for {getDateRangeLabel()}
      </div>
    </div>
  );
} 