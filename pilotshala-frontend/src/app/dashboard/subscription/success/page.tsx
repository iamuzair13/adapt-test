"use client";
import { useSearchParams } from "next/navigation";
import React from "react";

const Success = () => {
  const session_id = useSearchParams().get("session_id");
  return <div>Success : {session_id}</div>;
};

export default Success;
