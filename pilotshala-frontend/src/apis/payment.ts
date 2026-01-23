import { api } from "./config";

export const getPaymentsApi = async () => {
  const { data } = await api.get(`/payments`);
  return data;
};

export const getUserPaymentsApi = async (userId: string) => {
  const { data } = await api.get(`/payments/user/${userId}`);
  return data;
};
