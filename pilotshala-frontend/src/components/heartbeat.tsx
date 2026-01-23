"use client";
import { heartBeatApi } from "@/apis/analytics";
import { getHeartbeatId } from "@/lib/heartbeat-id";
import { useEffect } from "react";

interface HeartbeatProps {
  interval?: number;
}

export const Heartbeat: React.FC<HeartbeatProps> = ({ interval }) => {
  useEffect(() => {
    const id = getHeartbeatId();
    heartBeatApi({ id });
    const intervalFn = setInterval(
      () => heartBeatApi({ id }),
      (interval || 60) * 1000
    );
    return () => clearInterval(intervalFn);
  }, [interval]);

  return null;
};
