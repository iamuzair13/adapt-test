import { deleteBlogApi } from "@/apis/blog";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { toastError } from "@/utils/toast";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import { toast } from "sonner";

interface DeleteBlogProps {
  id?: string;
  onClose: () => void;
  onDelete: () => void;
}

export const DeleteBlog: React.FC<DeleteBlogProps> = ({
  id,
  onClose,
  onDelete,
}) => {
  const deleteBlog = useMutation({
    mutationFn: deleteBlogApi,
    onSuccess: () => {
      toast.success("Blog post deleted successfully");
      onDelete();
    },
    onError: toastError,
  });

  if (!id) return null;

  return (
    <Dialog open={!!id} onOpenChange={(v: boolean) => !v && onClose()}>
      <DialogContent>
        <DialogTitle>Delete Blog Post</DialogTitle>
        <div className="flex flex-col gap-4">
          <p>Are you sure you want to delete this blog post?</p>
          <div className="flex gap-4">
            <Button
              variant="destructive"
              onClick={() => {
                deleteBlog.mutate({ id });
              }}
            >
              Delete
            </Button>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
