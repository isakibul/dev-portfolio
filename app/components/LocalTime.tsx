"use client";

import { useEffect, useState } from "react";

function formatBdTime(): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Dhaka",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "UTC+6";
  }
}

export function LocalTime() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => setTime(formatBdTime());
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return <span>{time ? `${time} BST` : "UTC+6"}</span>;
}
