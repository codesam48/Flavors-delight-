import React from "react";
import {
  Home as HomeIcon,
  UtensilsCrossed,
  Image as ImageIcon,
  Phone,
} from "lucide-react";

const NAV_ITEMS = [
  { key: "home", label: "Home", icon: HomeIcon },
  { key: "menu", label: "Menu", icon: UtensilsCrossed },
  { key: "gallery", label: "Gallery", icon: ImageIcon },
  { key: "contact", label: "Contact", icon: Phone },
];

export default function BottomNav({ active, navigate, dark, sidebar }) {
  if (sidebar) {
    return (
      <div
        className={`flex flex-col h-full border-r px-4 py-6 ${
          dark ? "bg-neutral-950 border-neutral-800" : "bg-white border-gray-100"
        }`}
      >
        <nav className="flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.key;
            return (
              <button
                key={item.key}
                onClick={() => navigate(item.key)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-orange-600 text-white"
                    : dark
                    ? "text-gray-400 hover:bg-neutral-800"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-4 border-t px-2 py-2.5 lg:hidden ${
        dark ? "bg-neutral-950 border-neutral-800" : "bg-white border-gray-100"
      }`}
    >
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.key;
        return (
          <button
            key={item.key}
            onClick={() => navigate(item.key)}
            className="flex flex-col items-center gap-1"
          >
            <item.icon
              size={20}
              className={isActive ? "text-orange-600" : dark ? "text-gray-500" : "text-gray-400"}
            />
            <span
              className={`text-[11px] font-medium ${
                isActive ? "text-orange-600" : dark ? "text-gray-500" : "text-gray-400"
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
