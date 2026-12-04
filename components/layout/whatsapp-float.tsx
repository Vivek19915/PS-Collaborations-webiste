import { WhatsappIcon } from "@/components/social-icons";

const WHATSAPP_CHANNEL_HREF =
  "https://whatsapp.com/channel/0029VaWw7D4GE56tRtiHdE0t";

export function WhatsappFloat() {
  return (
    <a
      href={WHATSAPP_CHANNEL_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Follow PS Collaborations on WhatsApp"
      className="fixed right-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-[transform,box-shadow] duration-200 ease-out hover:scale-105 hover:shadow-xl active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:right-6 sm:bottom-6"
    >
      <WhatsappIcon className="size-7" />
    </a>
  );
}
