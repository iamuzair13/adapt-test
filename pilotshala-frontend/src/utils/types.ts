/* eslint-disable @typescript-eslint/no-explicit-any */
export type Question = {
  _id: string;
  question: string;
  choices: { choice: string; isCorrect: boolean }[];
  image?: string;
  subject?: string;
  difficulty?: string;
  updatedAt: string;
  createdAt: string;
  explanation?: string;
  book?: string;
  topic?: string;
};

export type Plan = {
  _id: string;
  title: string;
  description: string;
  price: number;
  isActive: boolean;
  interval: string;
  updatedAt: string;
  createdAt: string;
};

export type Payment = {
  _id: string;
  amount: number;
  currency: string;
  paymentStatus: string;
  paymentGateway: string;
  paymentId: string;
  invoice?: string | null;
  user: string; // ObjectId as string
  plan: string | Plan; // ObjectId as string or populated Plan object
  expireAt: string;
  createdAt: string;
  updatedAt: string;
};

export type Subscription = {
  plan?: string | Plan; // Can be ObjectId string or populated Plan object
  gateway?: "stripe" | "razorpay" | "admin";
  status?: "active" | "inactive" | "expired";
  expire?: string;
  purchaseDate?: string; // When the plan was purchased
  startDate?: string; // When the subscription started
  duration?: number; // Duration in days
  auto_pay?: boolean;
  free?: boolean;
  autoRenewalCount?: number;
  createdAt?: string; // When the subscription was created
};

export type User = {
  _id: string;
  name: string;
  email: string;
  verified: boolean;
  isAdmin: boolean;
  isManager:boolean,
  isTeam:boolean,
  profilePicture: string;
  updatedAt: string;
  createdAt: string;
  subscription: Subscription;
  lastActive: any;
};
