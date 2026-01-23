"use client";

const createRandom16DigitString = (): string => {
  return Math.random().toString(36).substring(2, 18);
};

export const getHeartbeatId = (): string => {
  const existingId = localStorage.getItem("heartbeat-id");
  if (existingId) {
    return existingId;
  }

  const newId = createRandom16DigitString();
  localStorage.setItem("heartbeat-id", newId);
  return newId;
};
