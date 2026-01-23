import { api } from "./config";

export const createNewExamApi = async ({ subject }: { subject: string }) => {
  const { data } = await api.post("/exams", { subject });
  return data;
};

export const getExamsApi = async () => {
  const { data } = await api.get("/exams");
  return data;
};

export const getExamApi = async (id: string) => {
  const { data } = await api.get(`/exams/${id}`);
  return data;
};

export const startExamApi = async (id: string) => {
  const { data } = await api.get(`/exams/${id}/start`);
  return data;
};

export const submitAnswerApi = async ({
  id,
  index,
  choice,
}: {
  id: string;
  index: number;
  choice: number;
}) => {
  const { data } = await api.post(`/exams/${id}/answer`, {
    index,
    choice,
  });
  return data;
};

export const updateTimersApi = async ({
  id,
  timers,
}: {
  id: string;
  timers: number[];
}) => {
  const { data } = await api.post(`/exams/${id}/timers`, {
    timers,
  });
  return data;
};

export const finishExamApi = async (id: string) => {
  const { data } = await api.get(`/exams/${id}/finish`);
  return data;
};

export const getExamsAnalyticsApi = async () => {
  const { data } = await api.get(`/exams/analytics`);
  return data;
};

export const getExamRankingsApi = async () => {
  const { data } = await api.get(`/exams/ranking`);
  return data;
};

export const deleteExamApi = async ({ id }: { id: string }) => {
  const { data } = await api.delete(`/exams/` + id);
  return data;
};

export const getUserExamStatusApi = async () => {
  const { data } = await api.get(`/exams/status`);
  return data;
};

export const getUserSubjectDetailsApi = async ({
  userId,
  subject,
}: {
  userId: string;
  subject: string;
}) => {
  const { data } = await api.get(`/exams/user/${userId}/subject/${subject}`);
  return data;
};