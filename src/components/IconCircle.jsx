import React from "react";

export default function IconCircle({ children, onClick, dark, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`h-9 w-9 rounded-full flex items-center justify-center transition-colors ${
        dark
          ? "bg-neutral-800 text-gray-200 hover:bg-neutral-700"
          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      } ${className}`}
    >
      {children}
    </button>
  );
}
