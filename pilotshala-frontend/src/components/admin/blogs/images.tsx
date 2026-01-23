/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
import { getImagesApi, uploadImageApi } from "@/apis/media";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { toastError } from "@/utils/toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import React from "react";
import { toast } from "sonner";
import Image from "next/image";
interface SelectImageProps {
  onSelect: (image: any) => void;
  open: boolean;
  onClose: () => void;
}

export const SelectImage: React.FC<SelectImageProps> = ({
  onSelect,
  open,
  onClose,
}) => {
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

  return (
    <Dialog open={open} onOpenChange={(v) => (!v ? onClose() : null)}>
      <DialogContent className="min-w-[calc(100vw-2rem)] h-[calc(100vh-2rem)] max-w-6xl max-h-[calc(100vh-2rem)]">
        <div className="pt-4">
          <div className="flex justify-between items-stretch mb-8">
            <div>
              <h2 className="text-lg font-semibold">Add Image</h2>
              <p>Select an Image</p>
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

          <div>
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
              <div className="flex flex-wrap gap-4">
                {media.data?.map((image: any) => (
                  <div
                    onClick={() => {
                      onSelect(image);
                      onClose();
                    }}
                    key={image._id}
                    className="relative max-w-40 rounded-md border overflow-hidden flex flex-col items-center justify-center"
                  >
                    <Image
                      src={image.url}
                      alt={image.name}
                      className="w-full h-full object-cover"
                      width={1000}
                      height={1000}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
