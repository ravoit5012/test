import React from "react";

export function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 shadow transition disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
