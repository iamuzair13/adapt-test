"use client";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SearchIcon } from "lucide-react";
import { useAdminQuestions } from "./context";
import { AddQuestion } from "./add";
import { UploadCsv } from "./upload-csv";
import { BOOKS_LIST } from "@/utils/constants";
import { useQuery } from "@tanstack/react-query";
import { getSubjectsApi } from "@/apis/question";

export const QuestionsFilters = () => {
  const {
    searchQuery,
    setSearchQuery,
    subject,
    setSubject,
    book,
    setBook,
    setPage,
  } = useAdminQuestions();

  const subjects = useQuery({
    queryKey: ["subjects"],
    queryFn: getSubjectsApi,
    retry: 0,
    refetchOnWindowFocus: false,
  });

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-between">
      <div className="flex w-full sm:w-auto items-center gap-2">
        <div className="relative w-full sm:w-[300px]">
          <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search questions..."
            className="w-full pl-8"
            value={searchQuery}
            onChange={(e) => {
              setPage(1);
              setSearchQuery(e.target.value);
            }}
          />
        </div>
        <Select value={subject} onValueChange={setSubject}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Subject" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Subjects</SelectItem>
            {subjects?.data?.map((subject: string, index: number) => (
              <SelectItem key={index} value={subject as string}>
                {subject as string}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={book} onValueChange={setBook}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Book" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Books</SelectItem>
            {BOOKS_LIST?.map((book, index) => (
              <SelectItem key={index} value={book as string}>
                {book as string}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex gap-2">
        <UploadCsv />
        <AddQuestion />
      </div>
    </div>
  );
};
