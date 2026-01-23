/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useMutation } from "@tanstack/react-query";
import { addQuestionsApi } from "@/apis/question";
import { toast } from "sonner";
import { FaFileCsv } from "react-icons/fa6";
import Papa from "papaparse";
import { useAdminQuestions } from "./context";

export const UploadCsv = () => {
  const [show, setShow] = React.useState(false);
  const [questions, setQuestions] = React.useState<any[]>([]);
  const [file, setFile] = React.useState<File | null>(null);

  const [errors, setErrors] = React.useState<string[]>([]);

  const { query } = useAdminQuestions();

  const upload = useMutation({
    mutationFn: addQuestionsApi,
    onSuccess: (data) => {
      toast.success(`${data.length} Questions added successfully`);
      query.refetch();
      setShow(false);
      setQuestions([]);
      setErrors([]);
      setFile(null);
    },
  });

  const handleChangeFile = (e: any) => {
    const file = e.target.files?.[0];
    setQuestions([]);
    setErrors([]);
    setFile(file);
    if (file) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results: any) => {
          // convert keys to lowercase
          results.data = results.data.map((row: any) => {
            const newRow: any = {};
            for (const key in row) {
              newRow[key.trim().toLowerCase()] = row[key];
            }
            return newRow;
          });

          const errors: string[] = [];

          // check for validations:
          // 1. Check if all required headers are present
          const requiredHeaders = [
            "subject",
            "question",
            "choice1",
            "choice2",
            "correct",
          ];
          const missingHeaders = requiredHeaders.filter(
            (header) =>
              !results.meta.fields
                ?.map((a: any) => a.toLowerCase())
                .includes(header)
          );
          if (missingHeaders.length > 0)
            errors.push(`Missing headers: ${missingHeaders.join(", ")}`);

          // 2. Check if all rows have the question
          const missingQuestions = results.data
            .map((row: any, idx: number) =>
              !row.question || row.question.trim() === "" ? idx + 2 : null
            )
            .filter((idx: number | null) => idx !== null) as number[];
          if (missingQuestions.length > 0)
            errors.push(
              `Missing questions in rows: ${missingQuestions.join(", ")}`
            );

          // 3. Check if all rows have at least any 2 choices
          const missingChoices = results.data
            .map((row: any, idx: number) => {
              const choices = [
                row.choice1,
                row.choice2,
                row.choice3,
                row.choice4,
                row.choice5,
                row.choice6,
                row.choice7,
                row.choice8,
                row.choice9,
                row.choice10,
              ];
              return choices.filter((choice: string) => choice.trim() !== "")
                .length < 2
                ? idx + 2
                : null;
            })
            .filter((idx: number | null) => idx !== null) as number[];
          if (missingChoices.length > 0)
            errors.push(
              `Missing choices in rows: ${missingChoices.join(", ")}`
            );

          // 4. Check if all rows have a correct answer
          const missingAnswers = results.data
            .map((row: any, idx: number) =>
              !row.correct ||
              !["1", "2", "3", "4"].includes(row.correct.toString())
                ? idx + 2
                : null
            )
            .filter((idx: number | null) => idx !== null) as number[];
          if (missingAnswers.length > 0)
            errors.push(
              `Missing correct answers in rows: ${missingAnswers.join(", ")}`
            );
          if (errors.length === 0) {
            setQuestions(
              results.data.map((row: any) => ({
                question: row.question,
                choices: [
                  { choice: row.choice1, isCorrect: row.correct === "1" },
                  { choice: row.choice2, isCorrect: row.correct === "2" },
                  { choice: row.choice3, isCorrect: row.correct === "3" },
                  { choice: row.choice4, isCorrect: row.correct === "4" },
                ],
                subject: row.subject,
                book: row.book,
                topic: row.topic,
                explanation: row.explanation,
              }))
            );
          }
          setErrors(errors);
        },
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    upload.mutate({ formData: questions });
  };

  return (
    <Dialog
      open={show}
      onOpenChange={(v) => {
        if (!v) setShow(false);
        setQuestions([]);
        setErrors([]);
        setFile(null);
      }}
    >
      <Button onClick={() => setShow(true)} variant="outline">
        <FaFileCsv />
        Upload CSV
      </Button>

      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Upload a CSV file</DialogTitle>
          <DialogDescription>
            Add batch of questions to the question bank from a CSV file.
          </DialogDescription>
        </DialogHeader>

        <div className="p-2 rounded-md border">
          <span className="text-sm font-medium text-red-500">
            Note: The CSV file must follow this header format{" "}
          </span>
          <ul className="list-disc pl-4 text-muted-foreground text-xs font-mono mt-2 font-medium">
            <li>
              <span className="text-blue-600">Subject</span>,{" "}
              <span className="text-purple-600">Book</span>,{" "}
              <span className="text-cyan-600">Topic</span>,{" "}
              <span className="text-rose-600">Question</span>,{" "}
              <span className="text-orange-600">Choice1</span>,{" "}
              <span className="text-orange-600">Choice2</span>,{""}
              <span className="text-orange-600">....</span>,{" "}
              <span className="text-orange-600">Choice10</span>,{" "}
              <span className="text-green-600">Correct</span>,{" "}
              <span className="text-yellow-600">Explanation</span>
            </li>
            <li className="text-green-600">
              Correct choice must be a number (1,2,3,...10)
            </li>
          </ul>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              window.open("/sample-questions.csv", "_blank");
            }}
            className="mt-2 text-sm font-semibold cursor-pointer"
          >
            Download CSV Format
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-2 py-4">
          <Input
            id="file"
            type="file"
            accept=".csv"
            onChange={handleChangeFile}
            className="col-span-3"
          />
        </form>

        {file !== null && (
          <div className="p-2 rounded-md border text-xs font-mono">
            {errors.length > 0 ? (
              <div>
                <p className="mb-0.5 font-sans text-sm">
                  Please fix these errors before uploading the file:
                </p>
                {errors?.map((error: any, i) => (
                  <div key={i} className="text-red-600">
                    {error}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-green-600">
                Total Questions: {questions.length} <br />
                Total Subjects:{" "}
                {
                  Array.from(new Set(questions.map((a) => a.Subject))).length
                }{" "}
                <br />
                Total Books:{" "}
                {Array.from(new Set(questions.map((a) => a.Book))).length}{" "}
                <br />
                Total Topics:{" "}
                {Array.from(new Set(questions.map((a) => a.Topic))).length}{" "}
                <br />
              </div>
            )}
          </div>
        )}
        <DialogFooter>
          <Button
            disabled={
              upload.isPending || questions?.length === 0 || errors?.length > 0
            }
            onClick={handleSubmit}
          >
            Upload File
          </Button>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
