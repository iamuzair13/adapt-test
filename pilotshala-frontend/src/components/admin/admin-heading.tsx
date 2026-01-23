"use client";

import React from "react";
import { SidebarTrigger } from "../ui/sidebar";

interface AdminHeadingProps {
  title?: string;
  desc?: string;
}

export const AdminHeading: React.FC<AdminHeadingProps> = ({ title, desc }) => {
  return (
    <div className="flex items-start gap-2">
      <SidebarTrigger size="lg" className="md:hidden" />
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold tracking-tight">
          {title || "Dashboard"}
        </h1>
        {desc ? <p className="text-muted-foreground">{desc}</p> : null}
      </div>
    </div>
  );
};
