/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "./config";

export const addPlanApi = async ({ formData }: any) => {
  const { data } = await api.post("/plans", formData);
  return data;
};

export const getAllPlansApi = async () => {
  const { data } = await api.get("/plans");
  return data;
};

export const getActivePlansApi = async () => {
  const { data } = await api.get("/plans/public");
  return data;
};

export const createSessionApi = async ({
  id,
  gateway,
  paymentType,
  panId,
}: {
  id: string;
  gateway: string;
  paymentType: string;
  panId?: string;
}) => {
  const queryParams = `gateway=${encodeURIComponent(gateway)}&paymentType=${encodeURIComponent(paymentType)}${panId ? `&panId=${encodeURIComponent(panId)}` : ''}`;
  
  const { data } = await api.get(`/plans/${id}/subscribe?${queryParams}`);
  return data;
};

export const cancelSubscriptionApi = async () => {
  const { data } = await api.get(`/plans/cancel`);
  return data;
};

export const confirmRazorpayApi = async ({ formData }: { formData: any }) => {
  const { data } = await api.post(`/plans/confirm-razorpay`, formData);
  return data;
};

export const updatePlanApi = async ({ id, formData }: any) => {
  const { data } = await api.put(`/plans/${id}`, formData);
  return data;
};

export const deletePlanApi = async ({ id }: { id: string }) => {
  const { data } = await api.delete(`/plans/${id}`);
  return data;
};
export const renewSubscriptionApi = async ({ planId }: { planId: string }) => {
  const { data } = await api.post(`/plans/renew`, {
    planId,
  });
  return data;
};

export const pauseSubscriptionApi = async () => {
  const { data } = await api.get(`/plans/pause`);
  return data;
};
export const resumeSubscriptionApi = async () => {
  const { data } = await api.get(`/plans/resume`);
  return data;
};
