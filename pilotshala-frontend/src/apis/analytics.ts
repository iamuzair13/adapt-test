import { api } from "./config";

export const getLiveStatsApi = async () => {
  const { data } = await api.get("/analytics/live");
  return data;
};

export const heartBeatApi = async ({ id }: { id: string }) => {
  const { data } = await api.get("/analytics/heartbeat?id=" + id);
  return data;
};

export const adminStatsApi = async () => {
  const { data } = await api.get("/analytics/admin");
  return data;
};

export const getHourlyAnalyticsApi = async (day: string) => {
  const { data } = await api.get(`analytics/actual-hourly-active-users?date=${day}`);
  return data;
};

export type AnalyticsPeriod = "daily" | "weekly" | "monthly";

export interface AnalyticsApiParams {
  period: AnalyticsPeriod;
  date: string; // ISO date string (YYYY-MM-DD)
}

export interface AnalyticsApiResponse {
  period: AnalyticsPeriod;
  startDate: string;
  endDate?: string;
  timeData: Array<{
    hour?: number;
    day?: number;
    date?: string;
    totalUsers: number;
    activeUsers: number;
    uniqueUsers: number;
    lastUpdated?: string | null;
  }>;
  summary: {
    totalActiveUsers: number;
    maxActiveUsers: number;
    avgActiveUsers: number;
    peakHour?: number;
    peakDay?: number;
    peakDate?: string;
  };
}

export const getAnalyticsApi = async ({ period, date }: AnalyticsApiParams): Promise<AnalyticsApiResponse> => {
  const { data } = await api.get(`analytics/active-users`, {
    params: {
      period,
      date,
    },
  });
  return data;
};