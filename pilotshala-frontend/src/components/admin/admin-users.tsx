/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React from "react";
import { Button } from "../ui/button";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
  PlusIcon,
  SearchIcon,
  SlidersHorizontalIcon,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from "../ui/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

export type User = {
  _id: string;
  name: string;
  email: string;
  verified: boolean;
  isAdmin: boolean;
  profilePicture: string;
  updatedAt: string;
  createdAt: string;
  subscription: any;
};

const AdminUsersContext = React.createContext<{
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  pageSize: number;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  selectedUser: string | null;
  setSelectedUser: React.Dispatch<React.SetStateAction<string | null>>;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  categoryFilter: string;
  setCategoryFilter: React.Dispatch<React.SetStateAction<string>>;
  filteredUsers: User[];
  pages: number;
}>({
  page: 1,
  setPage: () => {},
  pageSize: 20,
  setPageSize: () => {},
  selectedUser: "",
  setSelectedUser: () => {},
  searchQuery: "",
  setSearchQuery: () => {},
  categoryFilter: "all",
  setCategoryFilter: () => {},
  filteredUsers: [],
  pages: 1,
});

export const AdminUsers = ({
  children,
  users,
}: {
  children: React.ReactNode;
  users: User[];
}) => {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [selectedUser, setSelectedUser] = React.useState<string | null>(null);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [categoryFilter, setCategoryFilter] = React.useState("all");
  const filteredUsers = users?.filter((user: User) => {
    const isInCategory =
      categoryFilter === "all" ||
      user.name?.toLowerCase() === categoryFilter.toLowerCase();
    const isInSearch =
      user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchQuery.toLowerCase());

    return isInCategory && isInSearch;
  });

  const pages = Math.ceil(filteredUsers.length / pageSize);

  return (
    <AdminUsersContext.Provider
      value={{
        page,
        setPage,
        pageSize,
        setPageSize,
        selectedUser,
        setSelectedUser,
        searchQuery,
        setSearchQuery,
        categoryFilter,
        setCategoryFilter,
        filteredUsers,
        pages,
      }}
    >
      {children}
    </AdminUsersContext.Provider>
  );
};

const useAdminUsers = () => {
  const context = React.useContext(AdminUsersContext);
  if (!context)
    throw new Error("useAdminUsers must be used within an AdminUsers");

  return context;
};

export const UsersList = () => {
  const { filteredUsers } = useAdminUsers();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatDateTime = (dateTimeString: string) => {
    const date = new Date(dateTimeString);
    return (
      date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }) +
      ", " +
      date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      })
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "inactive":
        return "bg-gray-100 text-gray-800";
      case "suspended":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Plan</TableHead>
            <TableHead>Joined</TableHead>
            <TableHead>Last Active</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredUsers?.map((user: User) => (
            <TableRow key={user._id}>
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
                    <div className="text-sm text-muted-foreground">
                      {user.email}
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={getStatusColor("active")}>
                  Active
                </Badge>
              </TableCell>
              <TableCell className="capitalize">
                {user.isAdmin ? "Admin" : "User"}
              </TableCell>
              <TableCell>
                {user.subscription?.status === "active"
                  ? user.subscription?.plan?.title
                  : "None"}
              </TableCell>
              <TableCell>{formatDate(user.createdAt)}</TableCell>
              <TableCell>{formatDateTime(Date())}</TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontalIcon className="h-4 w-4" />
                      <span className="sr-only">Actions</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>View details</DropdownMenuItem>
                    <DropdownMenuItem>Edit user</DropdownMenuItem>
                    <DropdownMenuItem>Change plan</DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      Suspend user
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export const UsersPagination = () => {
  const { page, setPage, pages, pageSize, setPageSize } = useAdminUsers();
  const siblingsCount = 1;

  const getPageNumbers = () => {
    const pageNumbers = [];

    // Always add first page
    pageNumbers.push(1);

    // Calculate range around current page
    const leftSibling = Math.max(2, page - siblingsCount);
    const rightSibling = Math.min(pages - 1, page + siblingsCount);

    // Add ellipsis after first page if needed
    if (leftSibling > 2) {
      pageNumbers.push("ellipsis-left");
    }

    // Add pages around current page
    for (let i = leftSibling; i <= rightSibling; i++) {
      if (i !== 1 && i !== pages) {
        pageNumbers.push(i);
      }
    }

    // Add ellipsis before last page if needed
    if (rightSibling < pages - 1) {
      pageNumbers.push("ellipsis-right");
    }

    // Always add last page if more than 1 page
    if (pages > 1) {
      pageNumbers.push(pages);
    }

    return pageNumbers;
  };

  return (
    <div className="flex flex-row items-center justify-between">
      <Pagination className="flex justify-start">
        <PaginationContent>
          <PaginationItem>
            <Button
              variant="outline"
              className="border"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </Button>
          </PaginationItem>

          {getPageNumbers().map((pageNumber, index) =>
            typeof pageNumber === "number" ? (
              <PaginationItem key={index}>
                <Button
                  variant="outline"
                  size="icon"
                  className={`border ${
                    page === pageNumber ? "border-black bg-muted" : ""
                  }`}
                  onClick={() => setPage(pageNumber)}
                >
                  {pageNumber}
                </Button>
              </PaginationItem>
            ) : (
              <PaginationItem key={pageNumber}>
                <PaginationEllipsis />
              </PaginationItem>
            )
          )}

          <PaginationItem>
            <Button
              variant="outline"
              className="border"
              disabled={page === pages}
              onClick={() => setPage(page + 1)}
            >
              <ChevronRightIcon className="h-4 w-4" />
            </Button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>

      <div className="flex flex-row items-center gap-2">
        <Select
          defaultValue={pageSize.toString()}
          onValueChange={(v) => {
            setPageSize(+v);
            setPage(1);
          }}
        >
          <SelectTrigger className="w-[80px]">
            <SelectValue placeholder="Users per page" />
          </SelectTrigger>
          <SelectContent align="end" className="w-[80px]">
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="20">20</SelectItem>
            <SelectItem value="50">50</SelectItem>
            <SelectItem value="100">100</SelectItem>
          </SelectContent>
        </Select>

        <p className="text-xs font-medium">
          Users
          <br /> per page
        </p>
      </div>
    </div>
  );
};

export const UsersFilters = () => {
  const { searchQuery, setSearchQuery } = useAdminUsers();

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-between">
      <div className="flex w-full sm:w-auto items-center gap-2">
        <div className="relative w-full sm:w-[300px]">
          <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search users..."
            className="w-full pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <Button variant="outline" size="icon">
          <SlidersHorizontalIcon className="h-4 w-4" />
          <span className="sr-only">More filters</span>
        </Button>
      </div>
      <div className="flex gap-2">
        <Button size="sm" className="h-9 bg-blue-600 hover:bg-blue-700">
          <PlusIcon className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>
    </div>
  );
};
