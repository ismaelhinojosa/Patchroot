"use client";

import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "YOUR_PHONE_NUMBER";

export default function FloatingWhatsApp() {

  const whatsappUrl = `https://wa.me/${34631670175}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact PatchRoot on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 transition duration-300 hover:scale-110 hover:bg-[#20BA5A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
    >
      <MessageCircle size={27} strokeWidth={2} />
    </a>
  );
}
