import React from "react";
import { Menu as MenuIcon, Phone, Sun, Moon } from "lucide-react";
import Logo from "./Logo";
import IconCircle from "./IconCircle";

export default function Header({ dark, onMenu, onCall, theme, toggleTheme }) {
  return (
    <div
      className={`flex items-center justify-between px-5 pt-5 pb-3 lg:px-8 lg:pt-6 lg:pb-4 border-b ${
        dark ? "bg-neutral-950 border-neutral-800" : "bg-white border-gray-100"
      }`}
    >
      <button onClick={onMenu} aria-label="Open menu" className="lg:hidden">
        <MenuIcon className={dark ? "text-gray-100" : "text-gray-900"} size={24} />
      </button>
      <div className="hidden lg:block" />
      <Logo dark={dark} />
      <div className="flex items-center gap-2">
        <IconCircle dark={dark} onClick={toggleTheme}>
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </IconCircle>
        <button
          onClick={onCall}
          className="h-9 w-9 rounded-full bg-orange-600 flex items-center justify-center text-white hover:bg-orange-700 transition-colors"
          aria-label="Contact us"
        >
          <Phone size={16} />
        </button>
      </div>
    </div>
  );
}
