"use client";
import { Card, CardContent } from "@/components/ui/card";
import { AdminHeading } from "@/components/admin/admin-heading";
import { useQuery } from "@tanstack/react-query";
import { getAllPlansApi } from "@/apis/plan";
import { PlansList, AddPlan } from "@/components/admin/plans";
import React from "react";

// const getUsers = async () => {
//   const cookieStore = await cookies(); // from next/headers
//   const cookieHeader = cookieStore
//     .getAll()
//     .map((c) => `${c.name}=${c.value}`)
//     .join("; ");

//   try {
//     const { data } = await api.get("/users/admin", {
//       headers: { Cookie: cookieHeader },
//     });

//     return data;
//   } catch {
//     return null;
//   }
// };

export default function UsersPage() {
  const plans = useQuery({
    queryKey: ["plans"],
    queryFn: getAllPlansApi,
    refetchOnWindowFocus: false,
    retry: 0,
  });

  return (
    <div className="flex flex-col gap-6">
      <AdminHeading
        title="Plans"
        desc="Manage subscription plans for your users."
      />

      <Card>
        <CardContent className="flex flex-col gap-4">
          {plans.isLoading ? (
            <div>
              <p className="text-sm text-muted-foreground">Loading plans...</p>
            </div>
          ) : plans.error ? (
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                An error occurred while fetching plans. Please try again.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <p className="text-foreground">
                  {plans.data.length} plans available.
                </p>
                <AddPlan onSuccess={plans.refetch} />
              </div>
              {plans.data?.length > 0 && <PlansList plans={plans} />}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
