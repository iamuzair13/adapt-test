"use client";
import React from "react";
import { getUserPaymentsApi } from "@/apis/payment";
import { useQuery } from "@tanstack/react-query";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Receipt, Calendar} from "lucide-react";
import dayjs from "dayjs";
import { Payment } from "@/utils/types";
import { cn } from "@/lib/utils";

interface PaymentHistoryProps {
  userId: string;
}

export const PaymentHistory: React.FC<PaymentHistoryProps> = ({ userId }) => {
  const payments = useQuery({
    queryKey: ["user-payments", userId],
    queryFn: () => getUserPaymentsApi(userId),
    refetchOnWindowFocus: false,
    retry: 0,
    enabled: !!userId,
  });

  const formatDate = (dateString: string) => {
    return dayjs(dateString).format("DD MMM YYYY, hh:mm A");
  };

  const formatAmount = (amount: number) => {
    console.log(amount);
    return `₹${( amount / 100).toFixed(2)}`;
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "paid":
        return "bg-green-100 text-green-800 border-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "failed":
        return "bg-red-100 text-red-800 border-red-200";
      case "cancelled":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "completed":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getGatewayIcon = (gateway: string) => {
    switch (gateway.toLowerCase()) {
      case "razorpay":
        return <CreditCard className="w-4 h-4" />;
      case "stripe":
        return <CreditCard className="w-4 h-4" />;
      default:
        return <Receipt className="w-4 h-4" />;
    }
  };

  if (payments.isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Receipt className="w-5 h-5" />
            Payment History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <p className="text-muted-foreground">Loading payment history...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (payments.isError) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Receipt className="w-5 h-5" />
            Payment History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <p className="text-red-500">Error loading payment history</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const userPayments = payments.data || [];

  if (userPayments.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Receipt className="w-5 h-5" />
            Payment History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <p className="text-muted-foreground">No payment history found</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Receipt className="w-5 h-5" />
          Payment History ({userPayments.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="font-medium">Plan</TableHead>
                <TableHead className="font-medium">Amount</TableHead>
                <TableHead className="font-medium">Status</TableHead>
                <TableHead className="font-medium">Gateway</TableHead>
                <TableHead className="font-medium">Payment Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userPayments
                .sort((a: Payment, b: Payment) => 
                  new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
                )
                .map((payment: Payment) => {
                  const planTitle = typeof payment.plan === 'string' 
                    ? `Plan ID: ${payment.plan.slice(-6)}` 
                    : payment.plan?.title || 'Unknown Plan';

                  return (
                    <TableRow key={payment._id}>
                      <TableCell className="font-medium">
                        {planTitle}
                      </TableCell>
                      <TableCell className="font-mono">
                        <div className="flex items-center gap-1">
                          {formatAmount(payment.amount)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn("text-xs capitalize", getStatusColor(payment.paymentStatus))}
                        >
                          {payment.paymentStatus}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {getGatewayIcon(payment.paymentGateway)}
                          <span className="capitalize">{payment.paymentGateway}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formatDate(payment.createdAt)}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
        </div>

        {/* Summary */}
        <div className="mt-4 p-4 bg-muted/30 rounded-lg">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Total Payments: </span>
              <span className="font-medium">{userPayments.length}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Total Amount: </span>
              <span className="font-medium font-mono">
                ₹{(userPayments
                  .filter((payment: Payment) => 
                    payment.paymentStatus.toLowerCase() === 'paid' || 
                    payment.paymentStatus.toLowerCase() === 'completed'
                  )
                  .reduce((sum: number, payment: Payment) => sum + payment.amount, 0) / 100
                ).toFixed(2)}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground">Last Payment: </span>
              <span className="font-medium">
                {userPayments.length > 0 
                  ? formatDate(userPayments[0].createdAt)
                  : 'N/A'
                }
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}; 