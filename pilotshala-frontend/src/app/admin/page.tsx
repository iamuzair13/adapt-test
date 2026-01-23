"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {

  BookOpen,
  CheckCircle,
  Clock,
  DollarSign,
  FileQuestion,
  GraduationCap,
  Users,
} from "lucide-react";
import { AdminMetricCard } from "@/components/admin/admin-metric-card";
import { AdminChart } from "@/components/admin/admin-chart";
import { AdminHourlyChart } from "@/components/admin/admin-hourly-chart";
import { AdminRecentActivity } from "@/components/admin/admin-recent-activity";
import { AdminHeading } from "@/components/admin/admin-heading";
import { ScheduledBlogsWidget } from "@/components/admin/scheduled-blogs-widget";
import { useQuery } from "@tanstack/react-query";
import { adminStatsApi, getHourlyAnalyticsApi, getAnalyticsApi, type AnalyticsPeriod } from "@/apis/analytics";
import dayjs from "dayjs";
import { flattenPayments, analyzePayments } from "@/lib/payments";
import { useAuth } from "@/context/auth";
import { ReportsSection } from "@/components/admin/reports-section";
import { AnalyticsPeriodSelector } from "@/components/admin/analytics-period-selector";
import { useState } from "react";
interface HourlyApiResponse {
  date: string;
  hourlyActiveUsers: { hour: number; activeUserCount: number }[];
}

export default function AdminDashboardPage() {
  const {user}=useAuth()
  const [analyticsPeriod, setAnalyticsPeriod] = useState<AnalyticsPeriod>("daily");
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  
  const stats = useQuery({
    queryKey: ["admin-stats"],
    queryFn: adminStatsApi,
  });

  /* const hourlyAnalytics = useQuery({
     queryKey: ["hourly-analytics"],
     queryFn: getHourlyAnalyticsApi,
     refetchInterval: 30000, // Refetch every 30 seconds for live updates
   });*/
  const allPayments = flattenPayments(stats?.data?.payments?.allPayments);
  const analysis = analyzePayments(allPayments);
  console.log(analysis);
  
  // Format date for API
  const dateString = dayjs(selectedDate).format("YYYY-MM-DD");
  
  // Query for new analytics API with period support
  const analyticsData = useQuery({
    queryKey: ["analytics", analyticsPeriod, dateString],
    queryFn: () => getAnalyticsApi({ period: analyticsPeriod, date: dateString }),
    refetchInterval: analyticsPeriod === "daily" ? 30000 : undefined, // Only auto-refresh for daily
  });

  // Fallback to old API for backward compatibility (can be removed once backend is updated)
  const day = dayjs().format("YYYY-MM-DD");
  const liveStats = useQuery<HourlyApiResponse>({
    queryKey: ["live-stats-hourly", day],
    queryFn: () => getHourlyAnalyticsApi(day),
    refetchInterval: 30000,
    enabled: false, // Disabled by default, enable only if new API fails
  });
  return (
    <div className="flex flex-col gap-6">
      <AdminHeading
        title="Dashboard"
        desc="Overview of your platform's performance and activity."
      />

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
            <AdminMetricCard
              title="Total Users"
              value={stats?.data?.totalUsers || "0"}
              icon={<Users className="h-4 w-4 text-muted-foreground" />}
            />
            <AdminMetricCard
              title="Active Subscriptions"
              value={stats?.data?.subscribedUsers || "0"}
              icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
            />
            <AdminMetricCard
              title="Questions Created"
              value={stats?.data?.questions || "0"}
              icon={<FileQuestion className="h-4 w-4 text-muted-foreground" />}
            />
            <AdminMetricCard
              title="Exams Completed"
              value={stats?.data?.exams || "0"}
              icon={<GraduationCap className="h-4 w-4 text-muted-foreground" />}
            />
          </div>

          {/* Scheduled Blogs Widget */}
          <ScheduledBlogsWidget />

          <div className="hidden -grid gap-4 md:grid-cols-2 lg:grid-cols-7 ">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>User Growth</CardTitle>
                <CardDescription>
                  New user registrations over time
                </CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <AdminChart />
              </CardContent>
            </Card>
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Latest actions across the platform
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AdminRecentActivity />
              </CardContent>
            </Card>
          </div>
          <div className="hidden -grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Exam Pass Rate
                </CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">98.2%</div>
                <p className="text-xs text-muted-foreground">
                  +2.1% from last month
                </p>
                <div className="mt-4 h-[60px]">
                  {/* Placeholder for mini chart */}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Average Study Time
                </CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.5 hrs</div>
                <p className="text-xs text-muted-foreground">
                  Per user per week
                </p>
                <div className="mt-4 h-[60px]">
                  {/* Placeholder for mini chart */}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Content Engagement
                </CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">87.3%</div>
                <p className="text-xs text-muted-foreground">
                  Of users engage with study materials
                </p>
                <div className="mt-4 h-[60px]">
                  {/* Placeholder for mini chart */}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Users Analytics</CardTitle>
              <CardDescription>
                View active users analytics by day, week, or month
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <AnalyticsPeriodSelector
                period={analyticsPeriod}
                selectedDate={selectedDate}
                onPeriodChange={setAnalyticsPeriod}
                onDateChange={setSelectedDate}
              />
              
              {analyticsData.data ? (
                <AdminHourlyChart
                  data={analyticsData.data}
                  isLoading={analyticsData.isLoading}
                />
              ) : analyticsData.error ? (
                // Fallback to old API format if new API is not available
                <AdminHourlyChart
                  data={liveStats.data && liveStats.data.hourlyActiveUsers ? {
                    period: "daily" as AnalyticsPeriod,
                    startDate: liveStats.data.date,
                    timeData: liveStats.data.hourlyActiveUsers.map((h) => ({
                      hour: h.hour,
                      totalUsers: h.activeUserCount,
                      activeUsers: h.activeUserCount,
                      uniqueUsers: h.activeUserCount,
                      lastUpdated: null,
                    })),
                    summary: {
                      totalActiveUsers: liveStats.data.hourlyActiveUsers.reduce((sum, h) => sum + h.activeUserCount, 0),
                      maxActiveUsers: Math.max(...liveStats.data.hourlyActiveUsers.map((h) => h.activeUserCount)),
                      avgActiveUsers: (
                        liveStats.data.hourlyActiveUsers.reduce((sum, h) => sum + h.activeUserCount, 0) / liveStats.data.hourlyActiveUsers.length
                      ),
                      peakHour: liveStats.data.hourlyActiveUsers.reduce((max, h) => h.activeUserCount > max.activeUserCount ? h : max, { hour: 0, activeUserCount: 0 }).hour,
                    },
                  } : undefined}
                  isLoading={liveStats.isLoading || analyticsData.isLoading}
                />
              ) : (
                <AdminHourlyChart
                  isLoading={analyticsData.isLoading}
                />
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="reports" className="space-y-4">
          {user?.isAdmin ? (
            <ReportsSection payments={allPayments} />
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-32">
                <h1 className="text-lg font-medium text-muted-foreground">
                  Only Admin Can View Reports
                </h1>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

