'use client';

import React, { useState } from 'react';
import { Lock, Send, CheckCircle2, IndianRupee } from 'lucide-react';
import { InteractiveBox } from './InteractiveBox';

interface CommitmentRequest {
  id: string;
  friendName: string;
  tripName: string;
  tokenAmount: number;
  committed: boolean;
}

const INITIAL_REQUESTS: CommitmentRequest[] = [
  {
    id: 'c1',
    friendName: 'Aarav',
    tripName: 'Rishikesh Bungee + Rafting Weekend',
    tokenAmount: 99,
    committed: true,
  },
  {
    id: 'c2',
    friendName: 'Riya',
    tripName: 'Rishikesh Bungee + Rafting Weekend',
    tokenAmount: 99,
    committed: false,
  },
];

export const CommitmentTab: React.FC = () => {
  const [requests, setRequests] = useState<CommitmentRequest[]>(INITIAL_REQUESTS);
  const [friendName, setFriendName] = useState('');
  const [tokenAmount, setTokenAmount] = useState(99);

  const handleSendRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = friendName.trim();
    if (!trimmed) return;
    setRequests((prev) => [
      {
        id: String(Date.now()),
        friendName: trimmed,
        tripName: 'Rishikesh Bungee + Rafting Weekend',
        tokenAmount,
        committed: false,
      },
      ...prev,
    ]);
    setFriendName('');
  };

  const handleConfirmCommitment = (id: string) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, committed: true } : req))
    );
  };

  return (
    <InteractiveBox className="ppt-card-cream rounded-3xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="ppt-badge-red flex h-9 w-9 items-center justify-center rounded-xl">
            <Lock className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-lg font-bold text-[#141414]">
              No-Cancel Trip Commitment
            </h3>
            <p className="text-xs font-medium text-[#141414]/75">
              Send a small token commitment request to friends so nobody bails on the trip.
            </p>
          </div>
        </div>

        <span className="ppt-badge-gold inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold">
          <IndianRupee className="h-3.5 w-3.5" />
          <span>Token Lock: ₹{tokenAmount}</span>
        </span>
      </div>

      <form
        onSubmit={handleSendRequest}
        className="mt-4 flex flex-col gap-2.5 sm:flex-row"
      >
        <input
          type="text"
          value={friendName}
          onChange={(e) => setFriendName(e.target.value)}
          placeholder="Friend's name..."
          className="w-full rounded-xl border-2 border-[#141414] bg-white px-3 py-2 text-xs font-medium text-[#141414] placeholder:text-[#141414]/45 focus:outline-none"
        />
        <select
          value={tokenAmount}
          onChange={(e) => setTokenAmount(Number(e.target.value))}
          className="rounded-xl border-2 border-[#141414] bg-white px-3 py-2 text-xs font-bold text-[#141414] focus:outline-none"
        >
          <option value={49}>₹49 Token</option>
          <option value={99}>₹99 Token</option>
          <option value={199}>₹199 Token</option>
        </select>
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border-2 border-[#141414] bg-[#E32919] px-4 py-2 text-xs font-bold text-white shadow-[3px_3px_0px_#141414] cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" />
          <span>Send Request</span>
        </button>
      </form>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {requests.map((req) => (
          <div
            key={req.id}
            className="ppt-panel flex items-center justify-between gap-3 rounded-2xl p-3.5"
          >
            <div>
              <p className="text-sm font-bold text-[#141414]">{req.friendName}</p>
              <p className="text-[11px] font-medium text-[#141414]/70">
                {req.tripName} • ₹{req.tokenAmount}
              </p>
            </div>

            {req.committed ? (
              <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#141414] bg-[#d1fae5] px-3 py-1 text-[11px] font-bold text-[#141414]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#047857]" />
                <span>Committed</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => handleConfirmCommitment(req.id)}
                className="rounded-full border-2 border-[#141414] bg-[#F4B41A] px-3 py-1 text-[11px] font-bold text-[#141414] shadow-[2px_2px_0px_#141414] cursor-pointer"
              >
                Pay ₹{req.tokenAmount}
              </button>
            )}
          </div>
        ))}
      </div>
    </InteractiveBox>
  );
};
