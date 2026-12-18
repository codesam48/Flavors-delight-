import React from "react";

export default function Chip({ active, children, onClick, dark }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
        active
          ? "bg-orange-600 text-white"
          : dark
          ? "bg-neutral-800 text-gray-300"
          : "bg-gray-100 text-gray-600"
      }`}
    >
      {children}
    </button>
  );
}
