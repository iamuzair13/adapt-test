import { toast } from "sonner";

/* eslint-disable @typescript-eslint/no-explicit-any */
export const toastError = (error: any) => {
  toast.error(
    error?.response?.data?.message ||
      error?.response?.data?.error ||
      "Something went wrong"
  );
};

export const toastSuccess = (message: string) => {
  toast.success(message);
};
