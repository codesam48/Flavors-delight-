import React from "react";
import { Phone, MessageCircle, Mail, MapPin, Instagram, Facebook } from "lucide-react";
import { WHATSAPP_NUMBER, BRAND } from "../data/constants";
import IconCircle from "../components/IconCircle";

export default function Contact({ dark }) {
  const rows = [
    {
      icon: Phone,
      color: "text-orange-600",
      label: "Phone",
      value: "+234 801 234 5678",
      href: "tel:+2348012345678",
    },
    {
      icon: MessageCircle,
      color: "text-green-500",
      label: "WhatsApp",
      value: "Chat with us on WhatsApp",
      href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hi ${BRAND}! I have a question.`
      )}`,
    },
    {
      icon: Mail,
      color: "text-orange-600",
      label: "Email",
      value: "flavordelight@gmail.com",
      href: "mailto:flavordelight@gmail.com",
    },
    {
      icon: MapPin,
      color: "text-orange-600",
      label: "Location",
      value: "12 Food Street, Lekki, Lagos, Nigeria",
      href: "#",
    },
  ];

  return (
    <div className="px-5 lg:px-12 pb-6">
      <h1 className={`text-2xl lg:text-3xl font-extrabold text-center mt-1 ${dark ? "text-gray-50" : "text-gray-900"}`}>
        Contact Us
      </h1>
      <p className={`text-center text-sm mt-2 mb-6 lg:max-w-2xl lg:mx-auto ${dark ? "text-gray-400" : "text-gray-500"}`}>
        We'd love to hear from you! Reach out to us for your orders and enquiries.
      </p>

      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-3">
        {rows.map((row) => (
          <a
            key={row.label}
            href={row.href}
            target={row.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className={`flex items-center gap-3 p-4 rounded-2xl ${
              dark ? "bg-neutral-900" : "bg-gray-50"
            }`}
          >
            <span className={`h-10 w-10 rounded-full flex items-center justify-center bg-white shadow-sm ${row.color}`}>
              <row.icon size={17} />
            </span>
            <span>
              <p className={`text-sm font-semibold ${dark ? "text-gray-100" : "text-gray-900"}`}>
                {row.label}
              </p>
              <p className={`text-xs ${dark ? "text-gray-500" : "text-gray-500"}`}>{row.value}</p>
            </span>
          </a>
        ))}
      </div>

      <p className={`text-center text-sm font-semibold mt-8 mb-3 ${dark ? "text-gray-300" : "text-gray-700"}`}>
        Follow us
      </p>
      <div className="flex items-center justify-center gap-4">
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
    </div>
  );
}
