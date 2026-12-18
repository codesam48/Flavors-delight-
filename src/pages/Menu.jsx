import React, { useState, useMemo } from "react";
import { Search, SlidersHorizontal, UtensilsCrossed, LayoutGrid } from "lucide-react";
import { DISHES } from "../data/dishes";
import DishCard from "../components/DishCard";
import Chip from "../components/Chip";
import IconCircle from "../components/IconCircle";

const CATS = ["All", "Main Dishes", "Drinks", "Sides", "Desserts"];

export default function Menu({ dark, navigate, initialCategory }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory || "All");
  const [showFilters, setShowFilters] = useState(true);

  const filtered = useMemo(() => {
    return DISHES.filter((d) => {
      const matchesCat = category === "All" || d.category === category;
      const matchesQuery = d.name.toLowerCase().includes(query.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="px-5 lg:px-12 pb-6">
      <h1 className={`text-2xl lg:text-3xl font-extrabold text-center mt-1 ${dark ? "text-gray-50" : "text-gray-900"}`}>
        Our Menu
      </h1>
      <div className="flex justify-center text-orange-600 mb-4">
        <UtensilsCrossed size={16} />
      </div>

      <div className="flex items-center gap-2 lg:max-w-2xl lg:mx-auto">
        <div
          className={`flex-1 flex items-center gap-2 rounded-full px-4 py-2.5 ${
            dark ? "bg-neutral-900" : "bg-gray-100"
          }`}
        >
          <Search size={16} className={dark ? "text-gray-500" : "text-gray-400"} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a dish..."
            className={`bg-transparent outline-none text-sm flex-1 ${
              dark ? "text-gray-100 placeholder:text-gray-500" : "text-gray-800 placeholder:text-gray-400"
            }`}
          />
        </div>
        <IconCircle dark={dark} onClick={() => setShowFilters((s) => !s)}>
          <SlidersHorizontal size={15} />
        </IconCircle>
        <IconCircle dark={dark} onClick={() => navigate("categories")}>
          <LayoutGrid size={15} />
        </IconCircle>
      </div>

      {showFilters && (
        <div className="flex gap-2 overflow-x-auto mt-4 pb-1 no-scrollbar">
          {CATS.map((c) => (
            <Chip key={c} active={category === c} onClick={() => setCategory(c)} dark={dark}>
              {c}
            </Chip>
          ))}
        </div>
      )}

      <div className="flex flex-col lg:grid lg:grid-cols-2 xl:grid-cols-3 gap-3 mt-5">
        {filtered.length === 0 && (
          <p className={`text-center text-sm mt-10 col-span-full ${dark ? "text-gray-500" : "text-gray-400"}`}>
            No dishes match “{query}”. Try another search.
          </p>
        )}
        {filtered.map((dish) => (
          <DishCard key={dish.id} dish={dish} dark={dark} wide onClick={() => navigate("detail", dish)} />
        ))}
      </div>
    </div>
  );
}
