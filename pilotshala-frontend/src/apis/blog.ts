/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "./config";

export const getBlogCategoriesApi = async () => {
  const { data } = await api.get("/blogs/categories");
  return data;
};

export const addBlogCategoryApi = async ({ name }: { name: string }) => {
  const { data } = await api.post("/blogs/categories", { name });
  return data;
};

export const deleteBlogCategoryApi = async ({ id }: { id: string }) => {
  const { data } = await api.delete("/blogs/categories/" + id);
  return data;
};

export const createBlogApi = async ({ formData }: { formData: any }) => {
  const { data } = await api.post("/blogs", formData);
  console.log(formData)
  return data;
};

export const updateBlogApi = async ({
  id,
  formData,
}: {
  id: string;
  formData: any;
}) => {
  const { data } = await api.put("/blogs/" + id, formData);
  return data;
};

export const getBlogsApi = async () => {
  const { data } = await api.get("/blogs");
  return data;
};

export const getPublicBlogsApi = async () => {
  const { data } = await api.get("/blogs/public");
  return data;
};

export const getBlogApi = async (id: string) => {
  const { data } = await api.get("/blogs/" + id);
  return data;
};

export const getPublicBlogApi = async (slug: string) => {
  const { data } = await api.get("/blogs/public/" + slug);
  return data;
};

export const deleteBlogApi = async ({ id }: { id: string }) => {
  const { data } = await api.delete("/blogs/" + id);
  return data;
};

export const featureBlogApi = async ({ id }: { id: string }) => {
  const { data } = await api.post("/blogs/" + id + "/featured");
  return data;
};
