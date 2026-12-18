import React from "react";

export default function Skeleton({ className = "", dark }) {
  return (
    <div
      className={`animate-pulse rounded-xl ${
        dark ? "bg-neutral-800" : "bg-gray-200"
      } ${className}`}
    />
  );
}
