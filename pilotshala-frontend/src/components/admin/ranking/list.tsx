/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAdminRanking } from "./context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useQuery } from "@tanstack/react-query";
import { getUserSubjectDetailsApi } from "@/apis/exam";
import { Loader2 } from "lucide-react";

export const RankingList = () => {
  const { query } = useAdminRanking();
  const [selectedSubject, setSelectedSubject] = useState<{
    userId: string;
    subject: string;
    userName: string;
  } | null>(null);

  const subjectDetailsQuery = useQuery({
    queryKey: ["subject-details", selectedSubject?.userId, selectedSubject?.subject],
    queryFn: () =>
      getUserSubjectDetailsApi({
        userId: selectedSubject!.userId,
        subject: selectedSubject!.subject,
      }),
    enabled: !!selectedSubject,
    retry: 0,
  });

  return (
    <div>
      {query.isLoading ? (
        <div className="p-8">
          <p className="text-sm text-muted-foreground">Loading ranks...</p>
        </div>
      ) : query.error ? (
        <div className="p-8">
          <p className="text-sm text-muted-foreground">
            An error occurred while fetching ranks. Please try again.
          </p>
        </div>
      ) : query.data?.ranking.length === 0 ? (
        <div className="p-8">
          <p className="text-sm text-muted-foreground">
            No ranks found for the given criteria.
          </p>
        </div>
      ) : (
        // <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Rank</TableHead>
              <TableHead>Student</TableHead>
              <TableHead>Score</TableHead>
              <TableHead>Subjects</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {query.data?.ranking.map((user: any, index: number) => (
              <TableRow key={user.userId || user._id || index}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage
                        src={user.profilePicture || "/placeholder.svg"}
                        alt={user.name}
                      />
                      <AvatarFallback>
                        {user.name.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{user.name}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {user.subjects && user.subjects.length > 0 ? (
                      user.subjects.map((subject: string, idx: number) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="cursor-pointer hover:bg-secondary/80 transition-colors"
                          onClick={() =>
                            setSelectedSubject({
                              userId: user.userId || user._id,
                              subject,
                              userName: user.name,
                            })
                          }
                        >
                          {subject}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-sm text-muted-foreground">
                        No subjects
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell>{user.totalScore.toFixed(2)} %</TableCell>
               
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <Dialog
        open={!!selectedSubject}
        onOpenChange={(open) => !open && setSelectedSubject(null)}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Subject Details</DialogTitle>
            <DialogDescription>
              Performance details for {selectedSubject?.userName} in{" "}
              {selectedSubject?.subject}
            </DialogDescription>
          </DialogHeader>

          {subjectDetailsQuery.isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : subjectDetailsQuery.error ? (
            <div className="py-4">
              <p className="text-sm text-destructive">
                Failed to load subject details. Please try again.
              </p>
            </div>
          ) : subjectDetailsQuery.data ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2 p-4 border border-green-600 bg-green-50 dark:bg-green-950/20 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">
                    Marks Obtained
                  </p>
                  <p className="text-2xl font-semibold font-mono">
                    {subjectDetailsQuery.data.marks?.toFixed(2) || "0.00"}%
                  </p>
                </div>
                <div className="flex flex-col gap-2 p-4 border border-blue-600 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">
                    Total Questions
                  </p>
                  <p className="text-2xl font-semibold font-mono">
                    {subjectDetailsQuery.data.totalQuestions || 0}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2 p-4 border border-green-600 bg-green-50 dark:bg-green-950/20 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">
                    Correct Answers
                  </p>
                  <p className="text-2xl font-semibold font-mono text-green-600 dark:text-green-400">
                    {subjectDetailsQuery.data.correct || 0}
                  </p>
                </div>
                <div className="flex flex-col gap-2 p-4 border border-red-600 bg-red-50 dark:bg-red-950/20 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">
                    Incorrect Answers
                  </p>
                  <p className="text-2xl font-semibold font-mono text-red-600 dark:text-red-400">
                    {subjectDetailsQuery.data.incorrect || 0}
                  </p>
                </div>
              </div>

              {subjectDetailsQuery.data.unattempted !== undefined && (
                <div className="flex flex-col gap-2 p-4 border border-yellow-600 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">
                    Unattempted
                  </p>
                  <p className="text-2xl font-semibold font-mono text-yellow-600 dark:text-yellow-400">
                    {subjectDetailsQuery.data.unattempted || 0}
                  </p>
                </div>
              )}
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
};
