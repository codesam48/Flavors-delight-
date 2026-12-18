import React from "react";

export default function Logo({ dark }) {
  return (
    <div className="leading-none select-none">
      <div
        className="text-orange-600 text-2xl -mb-1"
        style={{ fontFamily: "'Pacifico', cursive" }}
      >
        Flavor
      </div>
      <div
        className={`text-sm font-extrabold tracking-wide ${
          dark ? "text-gray-100" : "text-gray-900"
        }`}
      >
        Delight
      </div>
    </div>
  );
}
