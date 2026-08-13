"use client";

import { useEffect } from "react";

export default function PwaRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/ca-to/sw.js", { scope: "/ca-to/" }).catch((err) => {
        console.error("Service worker registration failed", err);
      });
    }
  }, []);

  return null;
}
