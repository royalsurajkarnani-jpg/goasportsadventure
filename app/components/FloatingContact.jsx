
"use client";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

export default function FloatingContact({ isHome = false }) {
  // Define the bottom position based on the prop
  const bottomClass = isHome ? "bottom-6" : "bottom-24";

  return (
    <div
      className={`fixed ${bottomClass} right-1 z-50 flex flex-col items-center gap-3`}
    >
      {/* Call Button (above WhatsApp) */}
      <a
        href="tel:+917678464517"
        aria-label="Call us"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-green-500 text-white shadow-lg hover:scale-110 transition-transform duration-200"
      >
        <FaPhoneAlt size={22} />
      </a>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/917678464517?text=Hello,Hi, I’m interested in your package in Goa. Could you please share more details?"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-green-500 text-white shadow-lg hover:scale-110 transition-transform duration-200"
      >
        <FaWhatsapp size={26} />
      </a>
    </div>
  );
}