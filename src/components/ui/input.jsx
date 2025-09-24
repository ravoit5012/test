import React from "react";

export function Input({ className = "", ...props }) {
  return (
    <input
      className={`border rounded-xl px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-800 ${className}`}
      {...props}
    />
  );
}
