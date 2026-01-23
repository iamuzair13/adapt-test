/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "./config";

export const registerApi = async ({ formData }: any) => {
  const { data } = await api.post("/users/create", formData);
  return data;
};

export const emailLoginApi = async ({ formData }: any) => {
  const { data } = await api.post("/users/login-email", formData);
  return data;
};

export const googleLoginApi = async ({ token }: any) => {
  if (!token) {
    throw new Error("Token is required for Google login");
  }
  console.log("Google login API call - token present:", !!token, "length:", token?.length);
  const { data } = await api.post("/users/login-google", { token });
  return data;
};

export const confirmEmailApi = async ({ code }: any) => {
  const { data } = await api.post("/users/confirm", { code });
  return data;
};

export const updateUserApi = async ({ formData }: any) => {
  const { data } = await api.put("/users", formData);
  return data;
};

export const deleteUserApi = async ({ id }: { id: string }) => {
  const { data } = await api.delete(`/users/${id}`);
  return data;
};

export const editUserApi = async ({
  id,
  formData,
}: {
  id: string;
  formData: any;
}) => {
  const { data } = await api.put(`/users/${id}`, formData);
  return data;
};

export const userDetailsApi = async () => {
  const { data } = await api.get("/users");
  return data;
};

export const updateUserImageApi = async ({ formData }: any) => {
  const { data } = await api.post(`/users/image`, formData);
  return data;
};

export const getUsersAdminApi = async () => {
  const { data } = await api.get(`/users/admin`);
  return data;
};

export const logoutUserApi = async () => {
  const { data } = await api.get(`/users/logout`);
  return data;
};

export const hideWalkthroughApi = async () => {
  const { data } = await api.get(`/users/hide-walkthrough`);
  return data;
};

export const sendCodeApi = async () => {
  const { data } = await api.get(`/users/code`);
  return data;
};

export const changePlanApi = async ({
  planId,
  userId,
  manualAmount,
}: {
  planId: string;
  userId: string;
  manualAmount?: number;
}) => {
  const { data } = await api.put(`/users/plan`, { planId, userId, manualAmount });
  return data;
};

export const addFreeAccessApi = async ({
  userId,
  days,
}: {
  userId: string;
  days: number;
}) => {
  const { data } = await api.post(`/users/plan/free`, { userId, days });
  return data;
};

export const extendPlanApi = async ({
  userId,
  days,
}: {
  userId: string;
  days: number;
}) => {
  const { data } = await api.post(`/users/plan/extend`, { userId, days });
  return data;
};

export const suspendUserApi = async ({ userId }: { userId: string }) => {
  const { data } = await api.delete(`/users/plan?userId=${userId}`);
  return data;
};

export const addNewUserApi = async ({ formData }: { formData: any }) => {
  const { data } = await api.post(`/users/create-admin`, formData);
  return data;
};

export const getExpiryGroupsApi = async (params?: { daysFromNow?: string; includeExpired?: boolean }) => {
  const queryParams = new URLSearchParams();
  if (params?.daysFromNow) {
    queryParams.append('daysFromNow', params.daysFromNow);
  }
  if (params?.includeExpired) {
    queryParams.append('includeExpired', 'true');
  }
  
  const url = `/users/admin/expiry-groups${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
  const { data } = await api.get(url);
  return data;
};
export const grantManagerAccessApi = async ({ userId }: { userId: string }) => {
  const { data } = await api.post(`/users/admin/grant-manager-access`, { userId });
  return data;  
}

export const grantTeamAccessApi = async ({ userId }: { userId: string }) => {
  const { data } = await api.post(`/users/admin/grant-team-access`, { userId });
  return data;
}

export const revokeManagerAccessApi = async ({ userId }: { userId: string }) => {
  const { data } = await api.post(`/users/admin/revoke-manager-access`, { userId });
  return data;  
}

export const revokeTeamAccessApi = async ({ userId }: { userId: string }) => {
  const { data } = await api.post(`/users/admin/revoke-team-access`, { userId });
  return data;
}

export const getUsersWithAccessApi = async () => {
  const { data } = await api.get(`/users/admin/users-with-access`);
  return data;
}

// Password reset APIs
export const sendPasswordResetOtpApi = async ({ email }: { email: string }) => {
  const { data } = await api.post("/users/forgot-password", { email });
  return data;
};

export const verifyPasswordResetOtpApi = async ({ 
  email, 
  otp 
}: { 
  email: string; 
  otp: string; 
}) => {
  const { data } = await api.post("/users/verify-reset-otp", { email, otp });
  return data;
};

export const resetPasswordApi = async ({ 
  email, 
  otp, 
  newPassword 
}: { 
  email: string; 
  otp: string; 
  newPassword: string; 
}) => {
  const { data } = await api.post("/users/reset-password", { 
    email, 
    otp, 
    newPassword 
  });
  return data;
};