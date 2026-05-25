"use client";

import dynamic from "next/dynamic";
import { CheckIcon, XIcon } from "@phosphor-icons/react/ssr";

const Toaster = dynamic(
  () => import("react-hot-toast").then((module) => module.Toaster),
  {
    ssr: false,
  },
);

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3000,
        style: {
          background: "var(--background)",
          color: "var(--foreground)",
          borderRadius: "var(--radius)",
          border: "1px solid var(--border)",
          boxShadow: "var(--shadow)",
        },
        success: {
          icon: <CheckIcon className="size-4" />,
        },
        error: {
          icon: <XIcon className="size-4" />,
        },
      }}
    />
  );
}
