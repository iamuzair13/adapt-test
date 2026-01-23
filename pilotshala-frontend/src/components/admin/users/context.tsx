/* eslint-disable @typescript-eslint/no-explicit-any */
import { getUsersAdminApi } from "@/apis/user";
import { User } from "@/utils/types";
import { useQuery, UseQueryResult, useQueryClient } from "@tanstack/react-query";
import React from "react";

type QueryType = {
  users: User[];
  pages: number;
  total: number;
};

const plansList = [
  { value: "none", label: "None" },
  { value: "basic", label: "Basic" },
  { value: "standard", label: "Standard" },
  { value: "premium", label: "Premium" },
];

const statusesList = [
  { value: "not_subscribed", label: "Not Subscribed" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive/Suspended" },
  { value: "expired", label: "Expired" },
];

const UserContext = React.createContext<{
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  pageSize: number;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  filters: any;
  setFilters: React.Dispatch<React.SetStateAction<any>>;
  plansList: typeof plansList;
  statusesList: typeof statusesList;
  pages: number;
  query: UseQueryResult<QueryType, unknown>;
  invalidateUsers: () => void;
  queryClient: any;
}>({
  page: 1,
  setPage: () => {},
  pageSize: 20,
  setPageSize: () => {},
  searchQuery: "",
  setSearchQuery: () => {},
  filters: [],
  setFilters: () => {},
  plansList,
  statusesList,
  pages: 1,
  query: {} as UseQueryResult<QueryType, unknown>,
  invalidateUsers: () => {},
  queryClient: null,
});

export const UsersProvider = ({ children }: { children: React.ReactNode }) => {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [filters, setFilters] = React.useState({
    plan: [],
    status: [],
  });

  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["admin-users"],
    queryFn: getUsersAdminApi,
    refetchOnWindowFocus: false,
    retry: 0,
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes
  });

  const pages = query?.data?.pages || 1;

  const invalidateUsers = React.useCallback(() => {
    try {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    } catch (error) {
      console.error("Error invalidating users query:", error);
    }
  }, [queryClient]);

  return (
    <UserContext.Provider
      value={{
        page,
        setPage,
        pageSize,
        setPageSize,
        searchQuery,
        setSearchQuery,
        filters,
        setFilters,
        plansList,
        statusesList,
        pages,
        query,
        invalidateUsers,
        queryClient,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useAdminUsers = () => {
  const context = React.useContext(UserContext);
  if (!context)
    throw new Error("useAdminUsers must be used within an AdminUsers");

  return context;
};
