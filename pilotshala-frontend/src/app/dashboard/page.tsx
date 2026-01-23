"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";
import { StudentProgressChart } from "@/components/dashboard/student-progress-chart";
import { RecentExams } from "@/components/dashboard/recent-exams";
import { useAuth } from "@/context/auth";
import { useQuery } from "@tanstack/react-query";
import { getExamsAnalyticsApi } from "@/apis/exam";
import { DashboardHeading } from "@/components/dashboard/dashboard-heading";
import { StudentSubjectsChart } from "@/components/dashboard/student-subjects-chart";

export default function DashboardPage() {
  const { user } = useAuth();

  const analytics = useQuery({
    queryKey: ["analytics"],
    queryFn: getExamsAnalyticsApi,
  });

  if (analytics.isLoading) {
    return <div>Loading...</div>;
  }
  return (
    <div className="flex flex-col gap-6">
      <DashboardHeading
        title="Dashboard"
        desc={`Welcome back, ${user.name}! Here's an overview of your progress.`}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Exams Completed
            </CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analytics.data?.completed}
            </div>
            {/* <p className="text-xs text-muted-foreground">+2 from last week</p> */}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(analytics.data?.averageScore)}%
            </div>
            {/* <p className="text-xs text-muted-foreground">+5% from last month</p> */}
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {analytics?.data?.recentExams?.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Recent Exams</CardTitle>
              <CardDescription>Your latest exam attempts</CardDescription>
            </CardHeader>
            <CardContent>
              <RecentExams data={analytics?.data?.recentExams} />
            </CardContent>
          </Card>
        )}
        {analytics?.data?.progress?.length > 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Your Progress</CardTitle>
              <CardDescription>
                Track your performance over time
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center flex-1">
              <StudentProgressChart data={analytics?.data?.progress} />
            </CardContent>
          </Card>
        )}
        {analytics?.data?.subjects?.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Subject wise progress</CardTitle>
              <CardDescription>
                Track your performance in each subject
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center flex-1">
              <StudentSubjectsChart data={analytics?.data?.subjects} />
            </CardContent>
          </Card>
        )}
      </div>

      <div className="hidden gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Exams</CardTitle>
            <CardDescription>Scheduled and recommended exams</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                    <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">PPL Navigation Exam</div>
                    <div className="text-sm text-muted-foreground">
                      Scheduled for May 15, 2023
                    </div>
                  </div>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  Prepare
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                    <GraduationCap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">PPL Air Law</div>
                    <div className="text-sm text-muted-foreground">
                      Recommended based on your progress
                    </div>
                  </div>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  Start
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                    <GraduationCap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">PPL Meteorology</div>
                    <div className="text-sm text-muted-foreground">
                      Recommended based on your progress
                    </div>
                  </div>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  Start
                </Button>
              </div>
            </div>
            <div className="mt-4 text-center">
              <Button variant="link" asChild>
                <Link href="/dashboard/exams">
                  View all exams <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Study Recommendations</CardTitle>
            <CardDescription>
              Personalized study materials based on your performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                    <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">
                      Aircraft General Knowledge
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Improve your understanding of aircraft systems
                    </div>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  Study
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                    <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Navigation Calculations</div>
                    <div className="text-sm text-muted-foreground">
                      Practice your navigation calculation skills
                    </div>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  Study
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                    <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Weather Patterns</div>
                    <div className="text-sm text-muted-foreground">
                      Strengthen your meteorology knowledge
                    </div>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  Study
                </Button>
              </div>
            </div>
            <div className="mt-4 text-center">
              <Button variant="link" asChild>
                <Link href="/dashboard/study-materials">
                  View all materials <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="hidden">
        <CardHeader>
          <CardTitle>Course Progress</CardTitle>
          <CardDescription>
            Track your progress through the PPL curriculum
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">Air Law</span>
                  <Badge
                    variant="outline"
                    className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200"
                  >
                    Completed
                  </Badge>
                </div>
                <span className="text-sm text-foreground">100%</span>
              </div>
              <Progress value={100} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">
                    Aircraft General Knowledge
                  </span>
                  <Badge
                    variant="outline"
                    className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
                  >
                    In Progress
                  </Badge>
                </div>
                <span className="text-sm text-foreground">75%</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">
                    Flight Performance and Planning
                  </span>
                  <Badge
                    variant="outline"
                    className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
                  >
                    In Progress
                  </Badge>
                </div>
                <span className="text-sm text-foreground">60%</span>
              </div>
              <Progress value={60} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">Human Performance</span>
                  <Badge
                    variant="outline"
                    className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
                  >
                    In Progress
                  </Badge>
                </div>
                <span className="text-sm text-foreground">45%</span>
              </div>
              <Progress value={45} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">Meteorology</span>
                  <Badge
                    variant="outline"
                    className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
                  >
                    Not Started
                  </Badge>
                </div>
                <span className="text-sm text-foreground">0%</span>
              </div>
              <Progress value={0} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">Navigation</span>
                  <Badge
                    variant="outline"
                    className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
                  >
                    Not Started
                  </Badge>
                </div>
                <span className="text-sm text-foreground">0%</span>
              </div>
              <Progress value={0} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
