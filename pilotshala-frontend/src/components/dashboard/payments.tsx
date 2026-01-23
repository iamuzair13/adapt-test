/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { getPaymentsApi } from "@/apis/payment";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import dayjs from "dayjs";
import { useAuth } from "@/context/auth";

export const PaymentsList = () => {
  const { user } = useAuth();
  const payments = useQuery({
    queryKey: ["payments"],
    queryFn: getPaymentsApi,
    refetchOnWindowFocus: false,
    retry: 0,
  });

  return (
    <div className="flex flex-col gap-8 mt-8 w-full">
      <div>
        <h2 className="text-xl font-bold">Payments History</h2>
        <p className="text-muted-foreground">
          Here is the list of all your payments made to us. You can view the
          invoice for each payment by clicking on the eye icon.
        </p>
      </div>

      {payments?.isLoading ? (
        <div className="w-full p-8 flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      ) : payments?.isError ? (
        <div className="w-full p-8 flex items-center justify-center">
          <p className="text-red-500">Error fetching payments</p>
        </div>
      ) : payments?.data?.length === 0 ? (
        <div className="w-full p-8 flex items-center justify-center">
          <p className="text-muted-foreground">No payments found</p>
        </div>
      ) : (
        <div className="border border-black rounded-lg overflow-hidden">
          <Table>
            <TableHeader className="bg-white">
              <TableRow>
                <TableHead>Plan</TableHead>
                <TableHead>Date</TableHead>
                {/* <TableHead>Expiry</TableHead> */}
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Method</TableHead>

                {/* <TableHead>Invoice</TableHead> */}
              </TableRow>
            </TableHeader>

            <TableBody>
              {payments?.data
                ?.filter((a: any) => a.user === user?._id)
                ?.sort(
                  (a: any, b: any) =>
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime()
                )
                .map((payment: any) => {
                  const date = dayjs.unix(
                    new Date(payment.createdAt).getTime() / 1000
                  );

                  return (
                    <TableRow key={payment._id}>
                      <TableCell>{payment?.plan?.title}</TableCell>
                      <TableCell>{date.format("MMM DD, YYYY")}</TableCell>
                      {/* <TableCell>{expiry.format("MMM DD, YYYY")}</TableCell> */}
                      <TableCell className="font-mono font-medium text-base">
                        ₹{payment.amount / 100}
                      </TableCell>
                      <TableCell className="uppercase">
                        {payment.paymentStatus}
                      </TableCell>
                      <TableCell className="capitalize">
                        {payment.paymentMethod}
                      </TableCell>
                      {/* <TableCell>
                        {payment?.invoice ? (
                          <Link href={payment.invoice} target="_blank">
                            <EyeIcon size={20} />
                          </Link>
                        ) : null}
                      </TableCell> */}
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
};
