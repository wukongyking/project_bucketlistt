'use client';

import React, { useEffect, useState } from 'react';
import { Bell, MessageCircle, X, Flame } from 'lucide-react';

const EGO_NOTIFICATIONS = [
  'Bungee jumping se darr lagta hai? Darpok! 🪂',
  '83m se jump karne mein haath kaamp rahe hain kya? Prove it!',
  'Sirf reels dekhne aaye ho ya sach mein Ganga rapids cheerne ka dum hai?',
  'Dost Flying Fox kar gaye, aur tum abhi bhi soch rahe ho? 👀',
  'Giant Swing pe cheekh nikal jaati hai kya? Dare accept karo!',
  'Rishikesh aake bhi safe zone mein rahoge? Weak! 🔥',
];

export const EgoNotificationBar: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [msgIndex, setMsgIndex] = useState(0);
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [waSent, setWaSent] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % EGO_NOTIFICATIONS.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  if (!visible) return null;

  const currentMessage = EGO_NOTIFICATIONS[msgIndex];

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = whatsappNumber.replace(/\D/g, '');
    const text = encodeURIComponent(
      `🔥 bucketlistt Dare Reminder: "${currentMessage}" — Apna dare accept karo aur Rishikesh trip confirm karo!`
    );
    const url = cleaned
      ? `https://wa.me/${cleaned}?text=${text}`
      : `https://wa.me/?text=${text}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setWaSent(true);
    window.setTimeout(() => setWaSent(false), 3500);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 w-[calc(100vw-2rem)] max-w-sm">
      <div className="ppt-card-cream rounded-2xl p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="ppt-badge-red flex h-7 w-7 shrink-0 items-center justify-center rounded-lg">
              <Bell className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wide text-[#E32919]">
              Live Dare Alert
            </span>
          </div>
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Close notification"
            className="rounded-lg p-1 text-[#141414]/70 hover:bg-[#141414]/10 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-2.5 flex items-start gap-1.5 text-sm font-bold text-[#141414]">
          <Flame className="mt-0.5 h-4 w-4 shrink-0 text-[#E32919]" />
          <span>{currentMessage}</span>
        </p>

        <form onSubmit={handleSendWhatsApp} className="mt-3 flex items-center gap-2">
          <input
            type="tel"
            value={whatsappNumber}
            onChange={(e) => setWhatsappNumber(e.target.value)}
            placeholder="WhatsApp no. (e.g. 9198...)"
            className="w-full rounded-xl border-2 border-[#141414] bg-white px-2.5 py-1.5 text-xs font-medium text-[#141414] placeholder:text-[#141414]/45 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 items-center gap-1 rounded-xl border-2 border-[#141414] bg-[#25D366] px-3 py-1.5 text-xs font-bold text-[#141414] shadow-[2px_2px_0px_#141414] transition hover:translate-y-[-1px] cursor-pointer"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{waSent ? 'Sent!' : 'WhatsApp'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
