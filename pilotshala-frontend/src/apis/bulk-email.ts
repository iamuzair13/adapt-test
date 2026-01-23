import { api } from "./config";

export interface BulkEmailRecipient {
  id: string;
  name: string;
  email: string;
}

export interface BulkEmailData {
  subject: string;
  content: string;
  recipients: BulkEmailRecipient[];
}

export interface BulkEmailResponse {
  success: boolean;
  message: string;
  sentCount: number;
  failedCount: number;
  failedEmails?: string[];
}

/**
 * Send bulk email to multiple recipients
 * @param emailData - Email data including subject, content, and recipients
 * @returns Promise with response indicating success/failure
 */
export const sendBulkEmailApi = async (emailData: BulkEmailData): Promise<BulkEmailResponse> => {
  try {
    const { data } = await api.post("/users/admin/bulk-email", emailData);
    return data;
  } catch (error) {
    console.error("Error sending bulk email:", error);
    throw new Error("Failed to send bulk email. Please try again.");
  }
};
