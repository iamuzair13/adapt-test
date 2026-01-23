"use client";
import { Card, CardContent } from "@/components/ui/card";
import { AdminHeading } from "@/components/admin/admin-heading";
import {
  QuestionsProvider,
  QuestionsFilters,
  QuestionsList,
  QuestionsPagination,
} from "@/components/admin/questions";

export default function QuestionsPage() {
  return (
    <div className="flex flex-col gap-6">
      <AdminHeading
        title="Questions"
        desc="Manage the question bank for exams and practice tests."
      />

      <Card>
        <CardContent className="flex flex-col gap-4">
          <QuestionsProvider>
            <QuestionsFilters />
            <QuestionsPagination />
            <QuestionsList />
          </QuestionsProvider>
        </CardContent>
      </Card>
    </div>
  );
}
