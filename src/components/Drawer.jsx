import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Home as HomeIcon,
  UtensilsCrossed,
  Image as ImageIcon,
  Phone,
  ChevronRight,
  Instagram,
  Facebook,
  MessageCircle,
} from "lucide-react";
import Logo from "./Logo";
import IconCircle from "./IconCircle";

const ITEMS = [
  { key: "home", label: "Home", icon: HomeIcon },
  { key: "menu", label: "Menu", icon: UtensilsCrossed },
  { key: "gallery", label: "Gallery", icon: ImageIcon },
  { key: "contact", label: "Contact", icon: Phone },
];

export default function Drawer({ open, onClose, dark, navigate }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 z-40"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
            className={`absolute top-0 right-0 h-full w-[78%] z-50 flex flex-col px-6 pt-6 ${
              dark ? "bg-neutral-900" : "bg-white"
            }`}
          >
            <div className="flex items-center justify-between mb-10">
              <Logo dark={dark} />
              <button onClick={onClose} aria-label="Close menu">
                <X className={dark ? "text-gray-100" : "text-gray-900"} size={22} />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {ITEMS.map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    navigate(item.key);
                    onClose();
                  }}
                  className={`flex items-center justify-between py-3.5 border-b ${
                    dark ? "border-neutral-800" : "border-gray-100"
                  }`}
                >
                  <span className="flex items-center gap-3 text-orange-600 font-semibold">
                    <item.icon size={20} />
                    {item.label}
                  </span>
                  <ChevronRight
                    size={18}
                    className={dark ? "text-gray-600" : "text-gray-300"}
                  />
                </button>
              ))}
            </nav>
            <div className="mt-auto mb-8 flex items-center justify-center gap-4">
              <IconCircle dark={dark}>
                <Instagram size={16} />
              </IconCircle>
              <IconCircle dark={dark}>
                <Facebook size={16} />
              </IconCircle>
              <IconCircle dark={dark}>
                <MessageCircle size={16} />
              </IconCircle>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
