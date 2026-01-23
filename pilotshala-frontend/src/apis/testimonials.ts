/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "./config";

export const getTestimonialsApi = async () => {
  const { data } = await api.get("/testimonials");
  return data;
};

export const createTestimonialApi = async ({ formData }: { formData: any }) => {
  const { data } = await api.post("/testimonials", formData);
  return data;
};

export const updateTestimonialApi = async ({
  id,
  formData,
}: {
  id: string;
  formData: any;
}) => {
  const { data } = await api.put(`/testimonials/${id}`, formData);
  return data;
};

export const deleteTestimonialApi = async ({ id }: { id: string }) => {
  const { data } = await api.delete(`/testimonials/${id}`);
  return data;
};
