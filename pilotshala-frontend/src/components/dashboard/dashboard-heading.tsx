"use client";

import React from "react";
import { SidebarTrigger } from "../ui/sidebar";

interface DashboardHeadingProps {
  title?: string;
  desc?: string;
}

export const DashboardHeading: React.FC<DashboardHeadingProps> = ({
  title,
  desc,
}) => {
  return (
    <div className="flex items-start gap-2">
      <SidebarTrigger size="lg" className="md:hidden" />
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          {title || "Dashboard"}
        </h1>
        <p className="text-muted-foreground">
          {desc || "Overview of your performance and activity."}
        </p>
      </div>
    </div>
  );
};
