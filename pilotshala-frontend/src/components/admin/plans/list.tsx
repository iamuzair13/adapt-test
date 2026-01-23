"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { MoreHorizontalIcon } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PermissionDropdownItem } from "@/components/ui/permission-dropdown-item";
import { Plan } from "@/utils/types";
import { useMutation, UseQueryResult } from "@tanstack/react-query";
import { UpdatePlan } from "./update";
import { DeletePlan } from "./delete";
import { updatePlanApi } from "@/apis/plan";
import { toastError } from "@/utils/toast";
import { toast } from "sonner";

interface PlanListProps {
  plans: UseQueryResult<Plan[]>;
}

export const PlansList: React.FC<PlanListProps> = ({ plans }) => {
  const [updateModal, setUpdateModal] = React.useState<string | null>(null);
  const [deleteModal, setDeleteModal] = React.useState<string | null>(null);

  const update = useMutation({
    mutationFn: updatePlanApi,
    onError: toastError,
    onSuccess: () => {
      toast.success("Plan updated successfully");
      plans.refetch();
    },
  });

  return (
    <div className="rounded-md border">
      <UpdatePlan
        open={updateModal !== null}
        onClose={() => setUpdateModal(null)}
        plan={plans?.data?.find((plan) => plan._id === updateModal)}
        plans={plans}
      />
      <DeletePlan
        open={deleteModal !== null}
        onClose={() => setDeleteModal(null)}
        plan={plans?.data?.find((plan) => plan._id === deleteModal)}
        plans={plans}
      />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Interval</TableHead>
            {/* <TableHead className="text-right">Actions</TableHead> */}
          </TableRow>
        </TableHeader>
        <TableBody>
          {plans?.data?.map((plan: Plan) => (
            <TableRow key={plan._id}>
              <TableCell>{plan.title}</TableCell>
              <TableCell>{plan.isActive ? " Active" : "Inactive"}</TableCell>
              <TableCell>{plan.price}</TableCell>
              <TableCell>{plan.interval}</TableCell>

              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontalIcon className="h-4 w-4" />
                      <span className="sr-only">Actions</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <PermissionDropdownItem 
                      permission="edit" 
                      section="general"
                      onClick={() => setUpdateModal(plan._id)}
                    >
                      Edit plan
                    </PermissionDropdownItem>
                    <PermissionDropdownItem 
                      permission="delete" 
                      section="general"
                      onClick={() => setDeleteModal(plan._id)}
                    >
                      Remove plan
                    </PermissionDropdownItem>
                    <PermissionDropdownItem
                      permission="modify"
                      section="general"
                      onClick={() => {
                        update.mutate({
                          id: plan._id,
                          formData: {
                            isActive: !plan.isActive,
                            title: plan.title,
                            description: plan.description,
                          },
                        });
                      }}
                    >
                      {plan.isActive ? "Deactivate" : "Activate"}
                    </PermissionDropdownItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
