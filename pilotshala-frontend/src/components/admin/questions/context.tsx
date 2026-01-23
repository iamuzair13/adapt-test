"use client";
import { Question } from "@/utils/types";
import React from "react";
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { getAllQuestionsApi } from "@/apis/question";

type QueryType = {
  questions: Question[];
  pages: number;
  total: number;
};

const AdminQuestionsContext = React.createContext<{
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  pageSize: number;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  selectedQuestion: string | null;
  setSelectedQuestion: React.Dispatch<React.SetStateAction<string | null>>;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  subject: string;
  setSubject: React.Dispatch<React.SetStateAction<string>>;
  book: string;
  setBook: React.Dispatch<React.SetStateAction<string>>;
  pages: number;
  query: UseQueryResult<QueryType, unknown>;
}>({
  page: 1,
  setPage: () => {},
  pageSize: 20,
  setPageSize: () => {},
  selectedQuestion: "",
  setSelectedQuestion: () => {},
  searchQuery: "",
  setSearchQuery: () => {},
  subject: "all",
  setSubject: () => {},
  book: "all",
  setBook: () => {},
  pages: 1,
  query: {} as UseQueryResult<QueryType, unknown>,
});

export const QuestionsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [selectedQuestion, setSelectedQuestion] = React.useState<string | null>(
    null
  );
  const [searchQuery, setSearchQuery] = React.useState("");
  const [subject, setSubject] = React.useState("all");
  const [book, setBook] = React.useState("all");
  const query = useQuery({
    queryKey: [
      "questions",
      {
        searchQuery,
        subject,
        book,
        page,
        pageSize,
      },
    ],
    queryFn: getAllQuestionsApi,
    refetchOnWindowFocus: false,
    retry: 0,
  });

  const pages = query?.data?.pages || 1;

  return (
    <AdminQuestionsContext.Provider
      value={{
        query,
        page,
        setPage,
        pageSize,
        setPageSize,
        selectedQuestion,
        setSelectedQuestion,
        searchQuery,
        setSearchQuery,
        subject,
        setSubject,
        book,
        setBook,
        pages,
      }}
    >
      {children}
    </AdminQuestionsContext.Provider>
  );
};

export const useAdminQuestions = () => {
  const context = React.useContext(AdminQuestionsContext);
  if (!context)
    throw new Error("useAdminQuestions must be used within an AdminQuestions");

  return context;
};
