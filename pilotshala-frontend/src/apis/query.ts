import { api } from "./config";

export const getQueriesApi = async () => {
  const { data } = await api.get("/queries");
  return data;
};

type QueryFormData = {
  name: string;
  email: string;
  message: string;
};
export const sendQueryApi = async ({
  formData,
}: {
  formData: QueryFormData;
}) => {
  const { data } = await api.post("/queries", formData);
  return data;
};

export const readQueryApi = async ({ id }: { id: string }) => {
  const { data } = await api.put(`/queries/${id}`);
  return data;
};

export const replyQueryApi = async ({
  id,
  reply,
}: {
  id: string;
  reply: string;
}) => {
  const { data } = await api.post(`/queries/reply/${id}`, { reply });
  return data;
};
export const deleteQueryApi = async ({ id }: { id: string }) => {
  const { data } = await api.delete(`/queries/${id}`);
  return data;
};