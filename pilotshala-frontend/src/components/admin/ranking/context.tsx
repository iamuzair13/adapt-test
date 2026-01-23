import { getExamRankingsApi } from "@/apis/exam";
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import React from "react";

type QueryType = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ranking: any[];
  pages: number;
  total: number;
};

const RankingContext = React.createContext<{
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  pageSize: number;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  categoryFilter: string;
  setCategoryFilter: React.Dispatch<React.SetStateAction<string>>;
  pages: number;
  query: UseQueryResult<QueryType, unknown>;
}>({
  page: 1,
  setPage: () => {},
  pageSize: 20,
  setPageSize: () => {},
  searchQuery: "",
  setSearchQuery: () => {},
  categoryFilter: "all",
  setCategoryFilter: () => {},
  pages: 1,
  query: {} as UseQueryResult<QueryType, unknown>,
});

export const RankingProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [searchQuery, setSearchQuery] = React.useState("");

  const query = useQuery({
    queryKey: ["ranking"],
    queryFn: getExamRankingsApi,
    refetchOnWindowFocus: false,
    retry: 0,
  });

  const [categoryFilter, setCategoryFilter] = React.useState("all");

  const pages = query?.data?.pages || 1;

  return (
    <RankingContext.Provider
      value={{
        page,
        setPage,
        pageSize,
        setPageSize,
        searchQuery,
        setSearchQuery,
        categoryFilter,
        setCategoryFilter,
        pages,
        query,
      }}
    >
      {children}
    </RankingContext.Provider>
  );
};

export const useAdminRanking = () => {
  const context = React.useContext(RankingContext);
  if (!context)
    throw new Error("useAdminUsers must be used within an AdminUsers");

  return context;
};
