import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { DISHES } from "./data/dishes";

import Header from "./components/Header";
import Drawer from "./components/Drawer";
import BottomNav from "./components/BottomNav";
import Skeleton from "./components/Skeleton";
import Toast from "./components/Toast";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Categories from "./pages/Categories";
import Detail from "./pages/Detail";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

export default function App() {
  const [theme, setTheme] = useState("light");
  const dark = theme === "dark";
  const [screen, setScreen] = useState("home");
  const [selectedDish, setSelectedDish] = useState(null);
  const [presetCategory, setPresetCategory] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const scrollRef = useRef(null);
  const toastTimer = useRef(null);

  // Deep-link support: ?dish=<id>
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const dishId = params.get("dish");
      if (dishId) {
        const found = DISHES.find((d) => d.id === dishId);
        if (found) {
          setSelectedDish(found);
          setScreen("detail");
        }
      }
    } catch (e) {
      /* no-op */
    }
  }, []);

  const navigate = (target, dish, category) => {
    setLoading(true);
    window.setTimeout(() => {
      setScreen(target);
      if (dish) setSelectedDish(dish);
      if (category) setPresetCategory(category);
      else if (target === "menu" && !category) setPresetCategory(null);
      setLoading(false);
      if (scrollRef.current) scrollRef.current.scrollTo({ top: 0 });
      try {
        if (target === "detail" && dish) {
          const url = `${window.location.pathname}?dish=${dish.id}`;
          window.history.replaceState({}, "", url);
        } else {
          window.history.replaceState({}, "", window.location.pathname);
        }
      } catch (e) {
        /* no-op */
      }
    }, 420);
  };

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2200);
  };

  const handleShare = async (dish) => {
    const url = `${window.location.origin}${window.location.pathname}?dish=${dish.id}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast("Link copied to clipboard!");
    } catch (e) {
      showToast(url);
    }
  };

  return (
    <div className={`w-full min-h-screen flex justify-center ${dark ? "bg-black" : "bg-gray-100"}`}>
      <div
        className={`relative w-full max-w-full lg:max-w-6xl min-h-screen flex flex-col lg:flex-row overflow-hidden ${
          dark ? "bg-neutral-950" : "bg-white"
        }`}
      >
        {/* Sidebar Navigation for larger screens */}
        {screen !== "detail" && (
          <div className={`hidden lg:flex lg:flex-col lg:w-64 lg:border-r ${dark ? "lg:border-neutral-800" : "lg:border-gray-200"}`}>
            <BottomNav active={screen} navigate={navigate} dark={dark} sidebar />
          </div>
        )}

        {/* Main Content */}
        <div className="flex flex-col flex-1 overflow-hidden">
          {screen !== "detail" && (
            <Header
              dark={dark}
              onMenu={() => setDrawerOpen(true)}
              onCall={() => navigate("contact")}
              theme={theme}
              toggleTheme={() => setTheme(dark ? "light" : "dark")}
            />
          )}

          <div ref={scrollRef} className="flex-1 overflow-y-auto no-scrollbar">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="skeleton"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="px-5 pt-2 pb-6"
                >
                  <Skeleton dark={dark} className="h-40 w-full mb-5" />
                  <Skeleton dark={dark} className="h-5 w-2/3 mb-3" />
                  <Skeleton dark={dark} className="h-4 w-1/2 mb-6" />
                  <div className="grid grid-cols-2 gap-3">
                    <Skeleton dark={dark} className="h-32" />
                    <Skeleton dark={dark} className="h-32" />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={screen + (selectedDish ? selectedDish.id : "")}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  {screen === "home" && <Home dark={dark} navigate={navigate} loading={false} />}
                  {screen === "menu" && (
                    <Menu dark={dark} navigate={navigate} initialCategory={presetCategory} />
                  )}
                  {screen === "categories" && <Categories dark={dark} navigate={navigate} />}
                  {screen === "detail" && selectedDish && (
                    <Detail
                      dish={selectedDish}
                      dark={dark}
                      onBack={() => navigate("menu")}
                      onShare={handleShare}
                    />
                  )}
                  {screen === "gallery" && <Gallery dark={dark} navigate={navigate} />}
                  {screen === "contact" && <Contact dark={dark} />}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Navigation for mobile */}
          {screen !== "detail" && <BottomNav active={screen} navigate={navigate} dark={dark} />}
        </div>

        <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} dark={dark} navigate={navigate} />

        <Toast message={toast} />
      </div>
    </div>
  );
}
