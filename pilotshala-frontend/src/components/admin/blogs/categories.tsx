/* eslint-disable @typescript-eslint/no-explicit-any */
import { addBlogCategoryApi, deleteBlogCategoryApi } from "@/apis/blog";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { toastError } from "@/utils/toast";
import { useMutation } from "@tanstack/react-query";
import { PlusIcon } from "lucide-react";
import React from "react";
import { toast } from "sonner";

interface SelectImageProps {
  categories: any;
  open: boolean;
  onClose: () => void;
}

export const ManageCategories: React.FC<SelectImageProps> = ({
  open,
  onClose,
  categories,
}) => {
  const [newCategory, setNewCategory] = React.useState("");
  const [confirmDelete, setConfirmDelete] = React.useState<string | null>(null);

  const add = useMutation({
    mutationFn: addBlogCategoryApi,
    onSuccess: (data) => {
      console.log(data);
      categories.refetch();
    },
    onError: toastError,
  });

  const remove = useMutation({
    mutationFn: deleteBlogCategoryApi,
    onSuccess: (data) => {
      console.log(data);
      categories.refetch();
    },
    onError: toastError,
  });

  return (
    <Dialog open={open} onOpenChange={(v) => (!v ? onClose() : null)}>
      <DialogContent>
        <DialogTitle>Add or Remove Categories</DialogTitle>

        <div>
          {categories.isLoading ? (
            <div className="flex flex-col">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="animate-pulse bg-gray-200 h-10 rounded-md"
                ></div>
              ))}
            </div>
          ) : categories.isError ? (
            <div className="text-red-500">Error loading categories</div>
          ) : (
            <div className="flex flex-col gap-2">
              {categories.data?.map((category: any) => (
                <div
                  key={category._id}
                  className="flex flex-row justify-between items-center bg-gray-100 p-1 px-2 rounded"
                >
                  {category.name}
                  {confirmDelete !== category._id ? (
                    <Button
                      variant="ghost"
                      className="text-red-500 hover:text-red-700"
                      size="sm"
                      onClick={() => {
                        setConfirmDelete(category._id);
                      }}
                    >
                      Delete
                    </Button>
                  ) : (
                    <div className="flex flex-row gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setConfirmDelete(null);
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                          remove.mutate({ id: category._id });
                          setConfirmDelete(null);
                        }}
                      >
                        Confirm
                      </Button>
                    </div>
                  )}
                </div>
              ))}

              <div className="flex flex-row gap-2 mt-3">
                <Input
                  className="bg-white"
                  placeholder="New Category Name"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                />
                <Button
                  size="icon"
                  onClick={() => {
                    if (!newCategory.trim()) {
                      toast.error("Category name cannot be empty");
                      return;
                    }
                    add.mutate({ name: newCategory });
                    setNewCategory("");
                  }}
                >
                  <PlusIcon className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
