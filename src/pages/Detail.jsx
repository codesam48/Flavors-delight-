import React, { useState } from "react";
import { ArrowLeft, Share2, MessageCircle, Star } from "lucide-react";
import { naira } from "../utils/format";
import { WHATSAPP_NUMBER, BRAND } from "../data/constants";

export default function Detail({ dish, dark, onBack, onShare }) {
  const [imgIndex, setImgIndex] = useState(0);
  const [showAllIngredients, setShowAllIngredients] = useState(false);
  const images = [dish.image, dish.image, dish.image];
  const visibleIngredients = showAllIngredients ? dish.ingredients : dish.ingredients.slice(0, 3);

  const waMessage = `Hi ${BRAND}! I'd like to enquire about *${dish.name}* (${naira(
    dish.offerPrice || dish.price
  )}).`;
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div className="pb-6">
      <div className="relative lg:max-h-96 lg:flex lg:items-center lg:justify-center">
        <img src={images[imgIndex]} alt={dish.name} className="w-full h-72 lg:h-96 object-cover" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <button
            onClick={onBack}
            className="h-9 w-9 rounded-full bg-white/90 flex items-center justify-center text-gray-900"
          >
            <ArrowLeft size={17} />
          </button>
          <button
            onClick={() => onShare(dish)}
            className="h-9 w-9 rounded-full bg-white/90 flex items-center justify-center text-gray-900"
          >
            <Share2 size={16} />
          </button>
        </div>
        <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setImgIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === imgIndex ? "w-5 bg-orange-600" : "w-1.5 bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="px-5 pt-5">
        <div className="flex items-start justify-between">
          <h1 className={`text-2xl font-extrabold ${dark ? "text-gray-50" : "text-gray-900"}`}>
            {dish.name}
          </h1>
          {dish.popular && (
            <span className="flex items-center gap-1 text-xs font-semibold text-orange-600 bg-orange-600/10 px-2 py-1 rounded-full">
              <Star size={12} fill="currentColor" /> Popular
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 mt-1">
          {dish.offerPrice && (
            <span className={`line-through text-sm ${dark ? "text-gray-600" : "text-gray-400"}`}>
              {naira(dish.price)}
            </span>
          )}
          <p className="text-orange-600 font-bold text-xl">{naira(dish.offerPrice || dish.price)}</p>
        </div>

        <p className={`mt-4 text-sm leading-relaxed ${dark ? "text-gray-400" : "text-gray-500"}`}>
          {dish.description}
        </p>

        <p className={`mt-5 mb-2 font-semibold text-sm ${dark ? "text-gray-200" : "text-gray-800"}`}>
          Ingredients
        </p>
        <div className="flex flex-wrap gap-2">
          {visibleIngredients.map((ing) => (
            <span
              key={ing}
              className={`text-xs font-medium px-3 py-1.5 rounded-full ${
                dark ? "bg-neutral-800 text-gray-300" : "bg-gray-100 text-gray-600"
              }`}
            >
              {ing}
            </span>
          ))}
          {!showAllIngredients && dish.ingredients.length > 3 && (
            <button
              onClick={() => setShowAllIngredients(true)}
              className={`text-xs font-medium px-3 py-1.5 rounded-full ${
                dark ? "bg-neutral-800 text-gray-300" : "bg-gray-100 text-gray-600"
              }`}
            >
              ...
            </button>
          )}
        </div>

        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 w-full bg-orange-600 hover:bg-orange-700 transition-colors text-white font-semibold py-3.5 rounded-full flex items-center justify-center gap-2"
        >
          <MessageCircle size={18} /> Enquire on WhatsApp
        </a>
      </div>
    </div>
  );
}
