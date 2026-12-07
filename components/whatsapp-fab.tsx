"use client";

import { FaWhatsapp } from "react-icons/fa";

import { storeChatUrl } from "@/lib/whatsapp";

export default function WhatsAppFab() {
  return (
    <button
      type="button"
      aria-label="Chat with us on WhatsApp"
      onClick={() =>
        window.open(storeChatUrl("Hello Sri Gowri! I have a question."), "_blank", "noopener,noreferrer")
      }
      className="fixed bottom-5 right-5 z-40 flex size-14 cursor-pointer items-center justify-center rounded-full bg-whatsapp text-white shadow-xl shadow-black/20 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
    >
      <FaWhatsapp className="size-7" />
    </button>
  );
}
