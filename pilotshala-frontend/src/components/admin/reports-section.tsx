"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { AdminMetricCard } from "@/components/admin/admin-metric-card";
import { CircleDollarSign, Download, Users, TrendingUp, UserPlus, RotateCcw, FileText, Calendar } from "lucide-react";
import { analyzePayments, Payment } from "@/lib/payments";
import { format as formatDate } from "date-fns";

interface ReportsSectionProps {
  payments: Payment[];
}

export function ReportsSection({ payments }: ReportsSectionProps) {
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();

  const handleDateChange = (start: Date | undefined, end: Date | undefined) => {
    setStartDate(start);
    setEndDate(end);
  };

  const analysis = analyzePayments(payments, startDate, endDate);
  const allTimeAnalysis = analyzePayments(payments);

  const handleDownloadReport = (format: 'json' | 'csv' = 'json') => {
    if (!analysis) return;

    const reportData = {
      reportPeriod: startDate && endDate 
        ? `${formatDate(startDate, "MMM dd, yyyy")} - ${formatDate(endDate, "MMM dd, yyyy")}`
        : "All Time",
      generatedAt: formatDate(new Date(), "MMM dd, yyyy HH:mm"),
      metrics: {
        totalRevenue: analysis.totalRevenue,
        totalPayments: analysis.totalPayments,
        successfulPayments: analysis.successfulPayments,
        totalActiveUsers: analysis.totalActiveUsers,
        newUsers: analysis.newUsers,
        repeatUsers: analysis.repeatUsers,
      },
      monthlyBreakdown: {
        revenue: analysis.monthlyRevenue,
        newUsers: analysis.monthlyNewUsers,
        repeatUsers: analysis.monthlyRepeatUsers,
      }
    };

    if (format === 'json') {
    const blob = new Blob([JSON.stringify(reportData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
      a.download = `payment-report-${formatDate(new Date(), "yyyy-MM-dd")}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else {
      // CSV format
      const csvHeaders = [
        'Metric', 'Value', 'Period'
      ];
      
      const csvRows = [
        ['Total Revenue', `₹${analysis.totalRevenue.toLocaleString()}`, startDate && endDate ? 'Selected Period' : 'All Time'],
        ['Total Payments', analysis.totalPayments.toString(), startDate && endDate ? 'Selected Period' : 'All Time'],
        ['Successful Payments', analysis.successfulPayments.toString(), startDate && endDate ? 'Selected Period' : 'All Time'],
        ['Total Active Users', analysis.totalActiveUsers.toString(), 'Till Date'],
        ['New Users', analysis.newUsers.toString(), startDate && endDate ? 'Selected Period' : 'All Time'],
        ['Repeat Users', analysis.repeatUsers.toString(), startDate && endDate ? 'Selected Period' : 'All Time'],
        ['', '', ''], // Empty row
        ['Month', 'Revenue', 'New Users', 'Repeat Users']
      ];

      // Add monthly breakdown
      Object.entries(analysis.monthlyRevenue)
        .sort(([a], [b]) => a.localeCompare(b))
        .forEach(([month, revenue]) => {
          csvRows.push([
            month,
            `₹${revenue.toLocaleString()}`,
            (analysis.monthlyNewUsers[month] || 0).toString(),
            (analysis.monthlyRepeatUsers[month] || 0).toString()
          ]);
        });

      const csvContent = [csvHeaders, ...csvRows]
        .map(row => row.map(field => `"${field}"`).join(','))
        .join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `payment-report-${formatDate(new Date(), "yyyy-MM-dd")}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="space-y-6">
      {/* Date Range Picker */}
      <Card>
        <CardHeader>
          <CardTitle>Filter by Date Range</CardTitle>
          <CardDescription>
            Select a custom date range to analyze payments and user metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1">
              <DateRangePicker
                startDate={startDate}
                endDate={endDate}
                onDateChange={handleDateChange}
                placeholder="Select date range for analysis"
              />
            </div>
            <div className="flex gap-2">
            <Button
                onClick={() => handleDownloadReport('json')}
              disabled={!analysis}
                variant="outline"
              className="flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
                JSON
              </Button>
              <Button
                onClick={() => handleDownloadReport('csv')}
                disabled={!analysis}
                className="flex items-center gap-2"
              >
                <FileText className="h-4 w-4" />
                CSV
            </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <AdminMetricCard
          title="Total Revenue"
          value={analysis?.totalRevenue ? `₹${analysis.totalRevenue.toLocaleString()}` : "₹0"}
          icon={<CircleDollarSign className="h-4 w-4 text-muted-foreground" />}
          description={startDate && endDate ? "In selected period" : "All time"}
        />

        <AdminMetricCard
          title="Total Payments"
          value={analysis?.totalPayments?.toString() || "0"}
          icon={<CircleDollarSign className="h-4 w-4 text-muted-foreground" />}
          description={startDate && endDate ? "In selected period" : "All time"}
        />

        <AdminMetricCard
          title="Successful Payments"
          value={analysis?.successfulPayments?.toString() || "0"}
          icon={<CircleDollarSign className="h-4 w-4 text-muted-foreground" />}
          description={startDate && endDate ? "In selected period" : "All time"}
        />

        <AdminMetricCard
          title="Total Active Users"
          value={allTimeAnalysis?.totalActiveUsers?.toString() || "0"}
          icon={<Users className="h-4 w-4 text-muted-foreground" />}
          description="Till date"
        />
      </div>

      {/* Monthly Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AdminMetricCard
          title="Monthly Revenue"
          value={startDate && endDate ? 
            (analysis?.totalRevenue ? `₹${analysis.totalRevenue.toLocaleString()}` : "₹0") :
            (() => {
              const currentMonth = new Date();
              const currentMonthKey = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}`;
              const currentMonthRevenue = analysis?.monthlyRevenue?.[currentMonthKey] || 0;
              return `₹${currentMonthRevenue.toLocaleString()}`;
            })()
          }
          icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
          description={startDate && endDate ? "In selected period" : "Current month"}
        />

        <AdminMetricCard
          title="New Users (Monthly)"
          value={startDate && endDate ? 
            (analysis?.newUsers?.toString() || "0") :
            (() => {
              const currentMonth = new Date();
              const currentMonthKey = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}`;
              const currentMonthNewUsers = analysis?.monthlyNewUsers?.[currentMonthKey] || 0;
              return currentMonthNewUsers.toString();
            })()
          }
          icon={<UserPlus className="h-4 w-4 text-muted-foreground" />}
          description={startDate && endDate ? "In selected period" : "Current month"}
        />

        <AdminMetricCard
          title="Repeat Users (Monthly)"
          value={startDate && endDate ? 
            (analysis?.repeatUsers?.toString() || "0") :
            (() => {
              const currentMonth = new Date();
              const currentMonthKey = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}`;
              const currentMonthRepeatUsers = analysis?.monthlyRepeatUsers?.[currentMonthKey] || 0;
              return currentMonthRepeatUsers.toString();
            })()
          }
          icon={<RotateCcw className="h-4 w-4 text-muted-foreground" />}
          description={startDate && endDate ? "In selected period" : "Current month"}
        />
      </div>

      {/* Monthly Breakdown */}
      {(analysis?.monthlyRevenue && Object.keys(analysis.monthlyRevenue).length > 0) && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Monthly Breakdown
            </CardTitle>
            <CardDescription>
              Detailed monthly metrics for the selected period
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(analysis.monthlyRevenue)
                .sort(([a], [b]) => b.localeCompare(a))
                .map(([month, revenue]) => (
                  <div key={month} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex-1">
                      <h4 className="font-medium text-lg">{month}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                        <div className="flex items-center gap-2">
                          <CircleDollarSign className="h-4 w-4 text-green-600" />
                          <span className="text-sm">
                            <span className="font-medium">Revenue:</span> ₹{revenue.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <UserPlus className="h-4 w-4 text-blue-600" />
                          <span className="text-sm">
                            <span className="font-medium">New Users:</span> {analysis.monthlyNewUsers[month] || 0}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <RotateCcw className="h-4 w-4 text-orange-600" />
                          <span className="text-sm">
                            <span className="font-medium">Repeat Users:</span> {analysis.monthlyRepeatUsers[month] || 0}
                          </span>
                        </div>
                    </div>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
