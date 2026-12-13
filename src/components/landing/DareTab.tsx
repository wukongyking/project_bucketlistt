'use client';

import React, { useState } from 'react';
import { Flame, Gift, Share2, Sparkles, Trophy, Check } from 'lucide-react';
import { InteractiveBox } from './InteractiveBox';

interface DareItem {
  activity: string;
  dareText: string;
  egoHook: string;
  rewardCredits: number;
}

const PERSONALIZED_DARES: DareItem[] = [
  {
    activity: 'Bungee Jumping',
    dareText: 'Jump off the 83m platform without looking down twice.',
    egoHook: 'Bungee jumping se darr lagta hai? Darpok! Prove your squad wrong.',
    rewardCredits: 250,
  },
  {
    activity: 'River Rafting',
    dareText: 'Take the front-row paddle seat through Grade III+ Roller Coaster rapid.',
    egoHook: 'Sirf reels dekhne aaye ho ya Ganga rapids cheerne ka dum hai?',
    rewardCredits: 150,
  },
  {
    activity: 'Giant Swing',
    dareText: 'Do the Giant Swing hands-free for the first 3 seconds of freefall.',
    egoHook: 'Giant Swing pe cheekh nikal jaati hai kya? Dare accept karo!',
    rewardCredits: 200,
  },
  {
    activity: 'Flying Fox',
    dareText: 'Fly 1 km across the gorge at 140 km/h with eyes wide open.',
    egoHook: 'Dost Flying Fox kar gaye, aur tum abhi bhi soch rahe ho?',
    rewardCredits: 180,
  },
];

export const DareTab: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [acceptedDares, setAcceptedDares] = useState<string[]>([]);
  const [credits, setCredits] = useState(100);
  const [copiedRef, setCopiedRef] = useState(false);

  const activeDare = PERSONALIZED_DARES[selectedIdx];
  const isAccepted = acceptedDares.includes(activeDare.activity);

  const handleAcceptDare = () => {
    if (isAccepted) return;
    setAcceptedDares((prev) => [...prev, activeDare.activity]);
    setCredits((prev) => prev + activeDare.rewardCredits);
  };

  const handleCopyReferral = () => {
    const link = `https://bucketlistt.app/?ref=DARE-${credits}`;
    navigator.clipboard?.writeText(link).catch(() => {});
    setCopiedRef(true);
    setCredits((prev) => prev + 50);
    window.setTimeout(() => setCopiedRef(false), 2500);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Personalized Dare Card */}
      <InteractiveBox className="ppt-card-cream rounded-3xl p-5 sm:p-6 lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="ppt-badge-red flex h-9 w-9 items-center justify-center rounded-xl">
              <Flame className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-[#141414]">
                Personalized Activity Dare
              </h3>
              <p className="text-xs font-medium text-[#141414]/75">
                Pick an adventure, accept the real-life dare, and earn credits.
              </p>
            </div>
          </div>

          <div className="ppt-badge-gold inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold">
            <Trophy className="h-3.5 w-3.5" />
            <span>{credits} Credits</span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {PERSONALIZED_DARES.map((item, idx) => (
            <button
              key={item.activity}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                idx === selectedIdx ? 'ppt-pill-active' : 'ppt-pill'
              }`}
            >
              {item.activity}
            </button>
          ))}
        </div>

        <div className="ppt-panel mt-4 rounded-2xl p-4 sm:p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-[#E32919]">
            {activeDare.egoHook}
          </p>
          <p className="mt-2 text-base font-bold text-[#141414]">
            {activeDare.dareText}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#141414]/80">
              <Sparkles className="h-3.5 w-3.5 text-[#F4B41A]" />
              Reward: +{activeDare.rewardCredits} Credits
            </span>

            <button
              type="button"
              onClick={handleAcceptDare}
              className={`inline-flex items-center gap-1.5 rounded-xl border-2 border-[#141414] px-4 py-2 text-xs font-bold shadow-[3px_3px_0px_#141414] cursor-pointer ${
                isAccepted
                  ? 'bg-[#d1fae5] text-[#141414]'
                  : 'bg-[#E32919] text-white hover:bg-[#141414]'
              }`}
            >
              {isAccepted ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Dare Accepted!</span>
                </>
              ) : (
                <>
                  <Flame className="h-4 w-4" />
                  <span>Accept Dare</span>
                </>
              )}
            </button>
          </div>
        </div>
      </InteractiveBox>

      {/* Referrals & Credits */}
      <InteractiveBox className="ppt-card-cream rounded-3xl p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <span className="ppt-badge-gold flex h-9 w-9 items-center justify-center rounded-xl">
            <Gift className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-lg font-bold text-[#141414]">
              Refer &amp; Earn Credits
            </h3>
            <p className="text-xs font-medium text-[#141414]/75">
              Dare your friends &amp; earn +50 credits per referral.
            </p>
          </div>
        </div>

        <div className="ppt-panel mt-4 rounded-2xl p-4">
          <p className="text-xs font-semibold text-[#141414]/80">
            Your Referral Code
          </p>
          <p className="mt-1 font-mono text-sm font-bold text-[#E32919]">
            DARE-{credits}
          </p>
          <button
            type="button"
            onClick={handleCopyReferral}
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-[#141414] bg-[#F4B41A] px-3.5 py-2 text-xs font-bold text-[#141414] shadow-[3px_3px_0px_#141414] cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>{copiedRef ? 'Copied & +50 Credits!' : 'Copy & Share Dare Link'}</span>
          </button>
        </div>
      </InteractiveBox>
    </div>
  );
};
