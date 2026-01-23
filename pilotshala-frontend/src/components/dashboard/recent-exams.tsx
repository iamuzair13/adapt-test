import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import dayjs from "dayjs";
import { ArrowUpRight, Eye } from "lucide-react";
import Link from "next/link";

interface Props {
  data?: {
    _id: string;
    title: string;
    startTime: string;
    score: number;
  }[];
}

export const RecentExams: React.FC<Props> = ({ data }) => {
  return (
    <div className="space-y-4 flex flex-col justify-start flex-1">
      {data?.map((exam) => (
        <div key={exam._id} className="space-y-0">
          <div className="flex items-center justify-between">
            <div className="font-medium">{exam.title}</div>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <span>
              {dayjs(new Date(exam.startTime as string)).format(
                "DD-MM-YYYY, HH:mm"
              )}
            </span>
            <span className="mx-2">•</span>
            <span>Score: {exam.score}%</span>
          </div>
          <div className="flex items-center gap-2">
            <Progress value={exam.score} className="h-2 flex-1 *:bg-blue-600" />
            <Button variant="ghost" size="icon" asChild>
              <Link href={`/dashboard/exams/${exam._id}`}>
                <Eye className="h-4 w-4" />
                <span className="sr-only">View exam</span>
              </Link>
            </Button>
          </div>
        </div>
      ))}
      <div className="pt-2">
        <Button variant="outline" size="sm" className="w-full" asChild>
          <Link href="/dashboard/exams">
            View all exams
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
};
