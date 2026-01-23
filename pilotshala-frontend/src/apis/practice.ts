import { api } from "./config";

export const getPracticeSubjectsApi = async () => {
  const { data } = await api.get(`/practice-with-cache/subjects`);
  return data;
};

export const getPracticeBooksApi = async (subject: string) => {
  const { data } = await api.get(`/practice-with-cache/books`, {
    params: { subject },
  });
  return data;
};

export const getPracticeTopicsApi = async (subject: string, book: string) => {
  const { data } = await api.get(`/practice-with-cache/topics`, {
    params: { subject, book },
  });
  return data;
};

export const getPracticeAllTopicsApi = async () => {
  const { data } = await api.get(`/practice-with-cache/all-topics`);
  return data;
};

export const getPracticeQuestionsApi = async (
  subject: string,
  book: string,
  topic: string
) => {
  const { data } = await api.get(`/practice/questions`, {
    params: { subject, book, topic },
  });
  return data;
};

export const saveTopicCompletionApi = async (completionData: {
  subject: string;
  book: string;
  topic: string;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unattempted: number;
  score: number;
}) => {
  const { data } = await api.post(`/practice/complete-topic`, completionData);
  return data;
};

export const getCompletedTopicsApi = async () => {
  const { data } = await api.get(`/practice/completed-topics`);
  return data;
};

export const toggleTopicCompletionApi = async (completionData: {
  subject: string;
  book: string;
  topic: string;
  isCompleted: boolean;
}) => {
  const { data } = await api.post(`/practice/toggle-completion`, completionData);
  return data;
};