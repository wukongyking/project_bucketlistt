'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  ShieldCheck,
  UserPlus,
  Users,
  BellRing,
} from 'lucide-react';
import { InteractiveBox } from './InteractiveBox';

interface FriendMember {
  id: string;
  name: string;
  status: string;
  activity: string;
}

const INITIAL_FRIENDS: FriendMember[] = [
  { id: '1', name: 'Aarav', status: 'Online', activity: 'Bungee Jumping' },
  { id: '2', name: 'Riya', status: 'At Shivpuri', activity: 'River Rafting' },
  { id: '3', name: 'Kabir', status: 'Ready', activity: 'Giant Swing' },
];

const CHECKPOINTS = [
  'Mohan Chatti Bungee Zone',
  'Shivpuri Rafting Point',
  'Laxman Jhula Ghat',
  'Triveni Ghat',
];

export const CommunitySection: React.FC = () => {
  const [friends, setFriends] = useState<FriendMember[]>(INITIAL_FRIENDS);
  const [newFriendName, setNewFriendName] = useState('');

  // Parent Checkpoint state
  const [childName, setChildName] = useState('Aarav');
  const [parentPhone, setParentPhone] = useState('');
  const [selectedCheckpoint, setSelectedCheckpoint] = useState(CHECKPOINTS[0]);
  const [checkpointReached, setCheckpointReached] = useState(false);
  const [reachedTime, setReachedTime] = useState<string | null>(null);

  const handleAddFriend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newFriendName.trim();
    if (!trimmed) return;
    setFriends((prev) => [
      {
        id: String(Date.now()),
        name: trimmed,
        status: 'Connected',
        activity: 'Exploring Rishikesh',
      },
      ...prev,
    ]);
    setNewFriendName('');
  };

  const handleReachCheckpoint = () => {
    const now = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    setCheckpointReached(true);
    setReachedTime(now);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Friends & Community Connect */}
      <InteractiveBox className="ppt-card-cream rounded-3xl p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <span className="ppt-badge-gold flex h-9 w-9 items-center justify-center rounded-xl">
            <Users className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-lg font-bold text-[#141414]">
              Community &amp; Friends Squad
            </h3>
            <p className="text-xs font-medium text-[#141414]/75">
              Connect with friends and track who is doing which adventure.
            </p>
          </div>
        </div>

        <form onSubmit={handleAddFriend} className="mt-4 flex gap-2">
          <input
            type="text"
            value={newFriendName}
            onChange={(e) => setNewFriendName(e.target.value)}
            placeholder="Add friend's name..."
            className="w-full rounded-xl border-2 border-[#141414] bg-white px-3 py-2 text-xs font-medium text-[#141414] placeholder:text-[#141414]/45 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border-2 border-[#141414] bg-[#E32919] px-3.5 py-2 text-xs font-bold text-white shadow-[3px_3px_0px_#141414] cursor-pointer"
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>Connect</span>
          </button>
        </form>

        <div className="mt-4 space-y-2.5">
          {friends.map((friend) => (
            <div
              key={friend.id}
              className="ppt-panel flex items-center justify-between rounded-2xl px-3.5 py-2.5"
            >
              <div>
                <p className="text-sm font-bold text-[#141414]">{friend.name}</p>
                <p className="text-[11px] font-medium text-[#141414]/70">
                  {friend.activity}
                </p>
              </div>
              <span className="ppt-badge-gold rounded-full px-2.5 py-0.5 text-[11px] font-bold">
                {friend.status}
              </span>
            </div>
          ))}
        </div>
      </InteractiveBox>

      {/* Parent Checkpoint Safety */}
      <InteractiveBox className="ppt-card-cream rounded-3xl p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <span className="ppt-badge-red flex h-9 w-9 items-center justify-center rounded-xl">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-lg font-bold text-[#141414]">
              Parent Safety Checkpoint
            </h3>
            <p className="text-xs font-medium text-[#141414]/75">
              Fix a checkpoint. When the child reaches it, the parent gets an instant safety alert.
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase text-[#141414]/75">
              Child Name
            </label>
            <input
              type="text"
              value={childName}
              onChange={(e) => setChildName(e.target.value)}
              className="w-full rounded-xl border-2 border-[#141414] bg-white px-3 py-2 text-xs font-semibold text-[#141414] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase text-[#141414]/75">
              Parent WhatsApp / Phone
            </label>
            <input
              type="tel"
              value={parentPhone}
              onChange={(e) => setParentPhone(e.target.value)}
              placeholder="+91 98..."
              className="w-full rounded-xl border-2 border-[#141414] bg-white px-3 py-2 text-xs font-semibold text-[#141414] placeholder:text-[#141414]/45 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-3">
          <label className="mb-1 block text-[11px] font-bold uppercase text-[#141414]/75">
            Fixed Checkpoint Location
          </label>
          <div className="flex flex-wrap gap-2">
            {CHECKPOINTS.map((cp) => {
              const active = selectedCheckpoint === cp;
              return (
                <button
                  key={cp}
                  type="button"
                  onClick={() => {
                    setSelectedCheckpoint(cp);
                    setCheckpointReached(false);
                  }}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    active ? 'ppt-pill-active' : 'ppt-pill'
                  }`}
                >
                  <MapPin className="h-3 w-3" />
                  <span>{cp}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleReachCheckpoint}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#141414] bg-[#F4B41A] px-4 py-2 text-xs font-bold text-[#141414] shadow-[3px_3px_0px_#141414] transition hover:translate-y-[-1px] cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Mark Checkpoint Reached</span>
          </button>
        </div>

        {checkpointReached && (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border-2 border-[#141414] bg-[#d1fae5] p-3.5 text-xs font-bold text-[#141414]">
            <BellRing className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
            <div>
              <p>
                Parent Notified: {childName || 'Child'} safely reached{' '}
                <span className="underline">{selectedCheckpoint}</span> at{' '}
                {reachedTime}.
              </p>
              {parentPhone && (
                <p className="mt-0.5 text-[11px] font-semibold text-[#141414]/75">
                  Alert dispatched to {parentPhone}
                </p>
              )}
            </div>
          </div>
        )}
      </InteractiveBox>
    </div>
  );
};
