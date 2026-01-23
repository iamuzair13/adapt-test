/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { deleteImageApi, getImagesApi, uploadImageApi } from "@/apis/media";
import { AdminHeading } from "@/components/admin/admin-heading";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { toastError } from "@/utils/toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Plus, XIcon } from "lucide-react";
import React from "react";
import { toast } from "sonner";

const getSize = (bytes: number) => {
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  if (bytes === 0) return "0 Byte";
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
};

const MediaPage = () => {
  const [deleteImage, setDeleteImage] = React.useState<string | null>(null);
  const media = useQuery({
    queryKey: ["media"],
    queryFn: getImagesApi,
  });

  const upload = useMutation({
    mutationFn: uploadImageApi,
    onSuccess: (data) => {
      console.log(data);
      media.refetch();
    },
    onError: toastError,
  });

  const remove = useMutation({
    mutationFn: deleteImageApi,
    onSuccess: () => {
      setDeleteImage(null);
      media.refetch();
    },
    onError: toastError,
  });

  return (
    <div className="space-y-6">
      <AdminHeading
        title="Media Management"
        desc="Manage your media files, and create new content."
      />

      {deleteImage !== null && (
        <Dialog
          open={deleteImage !== null}
          onOpenChange={(v: boolean) => !v && setDeleteImage(null)}
        >
          <DialogContent>
            <div className="flex flex-col gap-4">
              <h2 className="text-lg font-semibold">Delete Image</h2>
              <p>Are you sure you want to delete this image?</p>
              <div className="flex gap-4">
                <Button
                  disabled={remove.isPending}
                  variant="destructive"
                  onClick={() => {
                    remove.mutate({ id: deleteImage });
                  }}
                >
                  Delete
                </Button>
                <Button variant="outline" onClick={() => setDeleteImage(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      <Card>
        <CardHeader>
          <div className="flex justify-between items-stretch">
            <div>
              <CardTitle>Media</CardTitle>
              <CardDescription>
                Upload and manage your media files.
              </CardDescription>
            </div>
            <Button className="relative">
              <Plus className="mr-2 h-4 w-4" />
              Upload Image
              <input
                type="file"
                accept="image/*"
                className="absolute inset-0 opacity-0 cursor-pointer z-10"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const formData = new FormData();
                  formData.append("image", file);
                  e.target.value = "";
                  //   upload.mutate({ formData });
                  toast.promise(upload.mutateAsync({ formData }), {
                    loading: "Uploading...",
                    success: "Image uploaded successfully",
                    error: (error) => {
                      return `Error: ${error.message}`;
                    },
                  });
                }}
              />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {media.isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {Array.from({ length: 10 }).map((_, index) => (
                <div
                  key={index}
                  className="animate-pulse bg-gray-200 h-32 rounded-md"
                ></div>
              ))}
            </div>
          ) : media.isError ? (
            <div className="text-red-500">Error loading media</div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {media.data?.map((image: any) => (
                <div
                  key={image._id}
                  className="relative rounded-md border overflow-hidden flex flex-col items-center justify-center"
                >
                  <div
                    onClick={() => setDeleteImage(image._id)}
                    className="absolute top-2 right-2 z-10 cursor-pointer bg-white/70 backdrop-blur-sm rounded"
                  >
                    <XIcon size="18" />
                  </div>
                  <Image
                    src={image.url}
                    alt={image.name}
                    className="w-full h-full object-cover"
                    width={1000}
                    height={1000}
                  />
                  <p className="text-muted-foreground text-xs font-mono py-0.5">
                    {getSize(image.size)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default MediaPage;
