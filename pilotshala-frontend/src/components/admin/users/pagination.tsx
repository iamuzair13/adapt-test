import {
  Pagination as PaginationUI,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from "@/components/ui/pagination";
import { useAdminUsers } from "./context";
import { Button } from "@/components/ui/button";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SelectItem } from "@radix-ui/react-select";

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
      <PaginationUI className="flex justify-start">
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
      </PaginationUI>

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
