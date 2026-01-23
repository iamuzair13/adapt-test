/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "./config";

export const addQuestionApi = async ({ formData }: any) => {
  const { data } = await api.post("/questions", formData);
  return data;
};

export const addQuestionsApi = async ({ formData }: any) => {
  const { data } = await api.post("/questions/multiple", {
    questions: formData,
  });
  return data;
};

export const getAllQuestionsApi = async (props: any) => {
  const params = props.queryKey[1];
  const { data } = await api.get("/questions", { params });
  return data;
};

export const getQuestionApi = async (id: string) => {
  const { data } = await api.get(`/questions/${id}`);
  return data;
};

export const updateQuestionApi = async ({
  id,
  formData,
}: {
  id: string;
  formData: any;
}) => {
  console.log(formData);
  const { data } = await api.put(`/questions/${id}`, formData);
  return data;
};

export const deleteQuestionApi = async ({ id }: { id: string }) => {
  const { data } = await api.delete(`/questions/${id}`);
  return data;
};

export const getSubjectsApi = async () => {
  const { data } = await api.get("/questions/subjects");
  return data;
};

export const getBooksApi = async ({ subject }: { subject: string }) => {
  const { data } = await api.get(`/questions/books?subject=${subject}`);
  return data;
};

export const getTopicsApi = async ({
  subject,
  book,
}: {
  subject: string;
  book: string;
}) => {
  const { data } = await api.get(
    `/questions/topics?subject=${subject}&book=${book}`
  );
  return data;
};
