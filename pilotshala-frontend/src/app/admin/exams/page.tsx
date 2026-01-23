"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PermissionDropdownItem } from "@/components/ui/permission-dropdown-item";
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Eye,
  FileEdit,
  MoreHorizontal,
  Plus,
  Search,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AdminHeading } from "@/components/admin/admin-heading";

// Sample exam data
const exams = [
  {
    id: "e1",
    title: "Private Pilot License (PPL) - Navigation",
    category: "PPL",
    questions: 50,
    duration: 60,
    passRate: 75,
    attempts: 1245,
    avgScore: 82,
    status: "Active",
    createdAt: "2023-01-15T10:30:00",
    updatedAt: "2023-04-10T14:45:00",
  },
  {
    id: "e2",
    title: "Commercial Pilot License (CPL) - Air Law",
    category: "CPL",
    questions: 75,
    duration: 90,
    passRate: 80,
    attempts: 876,
    avgScore: 78,
    status: "Active",
    createdAt: "2023-02-20T09:15:00",
    updatedAt: "2023-03-05T11:20:00",
  },
  {
    id: "e3",
    title: "Airline Transport Pilot License (ATPL) - Performance",
    category: "ATPL",
    questions: 100,
    duration: 120,
    passRate: 85,
    attempts: 543,
    avgScore: 76,
    status: "Active",
    createdAt: "2023-03-10T13:40:00",
    updatedAt: "2023-04-22T13:40:00",
  },
  {
    id: "e4",
    title: "Instrument Rating (IR) - Meteorology",
    category: "IR",
    questions: 60,
    duration: 75,
    passRate: 70,
    attempts: 987,
    avgScore: 73,
    status: "Active",
    createdAt: "2023-01-28T16:20:00",
    updatedAt: "2023-04-15T10:10:00",
  },
  {
    id: "e5",
    title: "Flight Instructor (FI) - Teaching Techniques",
    category: "FI",
    questions: 80,
    duration: 100,
    passRate: 90,
    attempts: 321,
    avgScore: 85,
    status: "Draft",
    createdAt: "2023-04-05T11:30:00",
    updatedAt: "2023-05-01T09:45:00",
  },
  {
    id: "e6",
    title: "PPL - Aircraft General Knowledge",
    category: "PPL",
    questions: 45,
    duration: 60,
    passRate: 75,
    attempts: 1532,
    avgScore: 80,
    status: "Active",
    createdAt: "2023-02-12T14:15:00",
    updatedAt: "2023-03-20T14:15:00",
  },
  {
    id: "e7",
    title: "ATPL - Radio Navigation",
    category: "ATPL",
    questions: 90,
    duration: 120,
    passRate: 85,
    attempts: 432,
    avgScore: 72,
    status: "Inactive",
    createdAt: "2023-03-18T08:50:00",
    updatedAt: "2023-04-12T15:30:00",
  },
  {
    id: "e8",
    title: "CPL - Operational Procedures",
    category: "CPL",
    questions: 70,
    duration: 90,
    passRate: 80,
    attempts: 765,
    avgScore: 79,
    status: "Active",
    createdAt: "2023-01-25T10:20:00",
    updatedAt: "2023-03-18T12:40:00",
  },
];

export default function ExamsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Filter exams based on search query
  const filteredExams = exams.filter(
    (exam) =>
      exam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exam.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  //   const formatDate = (dateString: string) => {
  //     return new Date(dateString).toLocaleDateString("en-US", {
  //       year: "numeric",
  //       month: "short",
  //       day: "numeric",
  //     });
  //   };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-green-100 text-green-800";
      case "inactive":
        return "bg-gray-100 text-gray-800";
      case "draft":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <AdminHeading
        title="Exams"
        desc="Manage exams and practice tests for pilots."
      />

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Exam Management</CardTitle>
          <CardDescription>
            Create, edit, and manage exams for different pilot certifications.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-between">
              <div className="flex w-full sm:w-auto items-center gap-2">
                <div className="relative w-full sm:w-[300px]">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search exams..."
                    className="w-full pl-8"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="icon">
                  <SlidersHorizontal className="h-4 w-4" />
                  <span className="sr-only">Filter</span>
                </Button>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="h-9">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
                <Button size="sm" className="h-9 bg-blue-600 hover:bg-blue-700">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Exam
                </Button>
              </div>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[300px]">Exam Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Questions</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Pass Rate</TableHead>
                    <TableHead>Performance</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredExams.map((exam) => (
                    <TableRow key={exam.id}>
                      <TableCell className="font-medium">
                        <div className="truncate max-w-[300px]">
                          {exam.title}
                        </div>
                      </TableCell>
                      <TableCell>{exam.category}</TableCell>
                      <TableCell>{exam.questions}</TableCell>
                      <TableCell>{exam.duration} min</TableCell>
                      <TableCell>{exam.passRate}%</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress
                            value={exam.avgScore}
                            className="h-2 w-[60px]"
                          />
                          <span className="text-sm">{exam.avgScore}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={getStatusColor(exam.status)}
                        >
                          {exam.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Actions</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <PermissionDropdownItem permission="view" section="general">
                              <Eye className="mr-2 h-4 w-4" />
                              View details
                            </PermissionDropdownItem>
                            <PermissionDropdownItem permission="edit" section="general">
                              <FileEdit className="mr-2 h-4 w-4" />
                              Edit exam
                            </PermissionDropdownItem>
                            <PermissionDropdownItem permission="create" section="general">
                              <Copy className="mr-2 h-4 w-4" />
                              Duplicate
                            </PermissionDropdownItem>
                            <DropdownMenuSeparator />
                            <PermissionDropdownItem permission="delete" section="general" className="text-red-600">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete exam
                            </PermissionDropdownItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Showing <strong>{filteredExams.length}</strong> of{" "}
                <strong>{exams.length}</strong> exams
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" disabled>
                  <ChevronLeft className="h-4 w-4" />
                  <span className="sr-only">Previous page</span>
                </Button>
                <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                  1
                </Button>
                <Button variant="outline" size="icon" disabled>
                  <ChevronRight className="h-4 w-4" />
                  <span className="sr-only">Next page</span>
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
