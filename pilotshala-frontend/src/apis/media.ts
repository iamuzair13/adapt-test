/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "./config";

export const uploadImageApi = async ({ formData }: { formData: any }) => {
  const { data } = await api.post("/media/images", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
};

export const getImagesApi = async () => {
  const { data } = await api.get("/media/images");
  return data;
};

export const deleteImageApi = async ({ id }: { id: string }) => {
  const { data } = await api.delete("/media/images/" + id);
  return data;
};
