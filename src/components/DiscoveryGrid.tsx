'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Compass,
  MapPin,
  Search,
  Star,
} from 'lucide-react';
import { ACTIVITIES, RishikeshFilterGroup } from '../data/activities';
import { trackInterestEvent } from '../lib/aiInterestTracker';
import { formatIndianNumber } from '../lib/format';
import { ActivityIcon, getActivityAccentClasses } from './ActivityIcon';
import { ThemeToggle } from './ThemeToggle';
import { GeminiLiveAssistant } from './ai/GeminiLiveAssistant';

const FILTER_GROUPS: Array<{ id: RishikeshFilterGroup; label: string }> = [
  { id: 'All', label: 'All' },
  { id: 'Activities', label: 'Activities' },
  { id: 'Best Places', label: 'Best Places' },
];

export const DiscoveryGrid: React.FC = () => {
  const [selectedGroup, setSelectedGroup] = useState<RishikeshFilterGroup>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const quickActivities = useMemo(
    () => ACTIVITIES.filter((act) => act.kind === 'activity'),
    []
  );

  const counts = useMemo(
    () => ({
      All: ACTIVITIES.length,
      Activities: ACTIVITIES.filter((a) => a.kind === 'activity').length,
      'Best Places': ACTIVITIES.filter((a) => a.kind === 'place').length,
    }),
    []
  );

  const filteredActivities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ACTIVITIES.filter((act) => {
      const matchesGroup =
        selectedGroup === 'All' ||
        (selectedGroup === 'Activities' && act.kind === 'activity') ||
        (selectedGroup === 'Best Places' && act.kind === 'place');
      const matchesQuery =
        !q ||
        act.title.toLowerCase().includes(q) ||
        act.locationLabel.toLowerCase().includes(q) ||
        act.categoryLabel.toLowerCase().includes(q) ||
        act.subtitle.toLowerCase().includes(q);
      return matchesGroup && matchesQuery;
    });
  }, [selectedGroup, searchQuery]);

  const handleCardImgError = (
    e: React.SyntheticEvent<HTMLImageElement>,
    fallbackSrc: string
  ) => {
    const img = e.currentTarget;
    if (img.dataset.fallbackApplied === '1') return;
    img.dataset.fallbackApplied = '1';
    img.src = fallbackSrc;
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Minimal Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-xs">
              <Compass className="h-4 w-4" />
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                Rishikesh
              </span>
              <span className="hidden text-xs font-medium text-slate-400 sm:inline">
                Spatial Explorer
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2.5">
            <div className="relative hidden w-64 sm:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchQuery(val);
                  if (val.trim().length >= 3) {
                    trackInterestEvent({ searchTerm: val });
                  }
                }}
                placeholder="Search activities or places…"
                className="w-full rounded-full border border-slate-200 bg-slate-100/70 py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:bg-slate-900"
              />
            </div>

            <GeminiLiveAssistant />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Clean Compact Hero & Filter Bar */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-6 sm:px-6">
        <div className="flex flex-col gap-5">
          <div className="max-w-2xl">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Explore <span className="text-orange-500">Rishikesh</span> in real view
            </h1>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              Preview adventures and sacred ghats through 360° panoramas, 3D satellite maps, real video, and verified traveler reviews.
            </p>
          </div>

          {/* Quick-Jump Activity Pills with Specific Icons */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {quickActivities.map((act) => (
              <Link
                key={act.slug}
                href={`/activity/${act.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs transition hover:border-orange-400 hover:text-orange-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:border-orange-500/60 dark:hover:text-orange-300"
              >
                <ActivityIcon slug={act.slug} className="h-3.5 w-3.5 text-orange-500" />
                <span>{act.title}</span>
              </Link>
            ))}
          </div>

          {/* Mobile Search + Segmented Category Control */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex w-fit items-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
              {FILTER_GROUPS.map((group) => {
                const active = selectedGroup === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => {
                      setSelectedGroup(group.id);
                      trackInterestEvent({ filterLabel: group.label });
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white shadow-2xs dark:bg-orange-500 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {group.label}
                    <span
                      className={`ml-1.5 text-[11px] ${
                        active ? 'text-white/75' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {counts[group.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative sm:hidden">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search activities or places…"
                className="w-full rounded-full border border-slate-200 bg-white py-2 pl-9 pr-4 text-xs text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Clean Uncluttered Cards Grid */}
      <main className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        {filteredActivities.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900/60">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              No Rishikesh experiences matched your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedGroup('All');
                setSearchQuery('');
              }}
              className="mt-3 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white dark:bg-orange-500 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredActivities.map((activity, idx) => {
              const isPlace = activity.kind === 'place';
              const accentClass = getActivityAccentClasses(activity.slug);

              return (
                <article
                  key={activity.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-slate-700"
                >
                  <Link
                    href={`/activity/${activity.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200 dark:bg-slate-800"
                  >
                    <img
                      src={activity.heroImage}
                      alt={activity.title}
                      loading={idx < 3 ? 'eager' : 'lazy'}
                      onError={(e) => handleCardImgError(e, activity.fallbackImage)}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

                    <div className="absolute left-3 top-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/92 px-2.5 py-1 text-[11px] font-semibold text-slate-800 shadow-xs backdrop-blur-md dark:border-white/15 dark:bg-slate-950/80 dark:text-slate-100">
                        <ActivityIcon
                          slug={activity.slug}
                          className="h-3.5 w-3.5 text-orange-500"
                        />
                        {activity.categoryLabel}
                      </span>
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${accentClass}`}
                          >
                            <ActivityIcon slug={activity.slug} className="h-3.5 w-3.5" />
                          </span>
                          <h2 className="truncate text-base font-bold text-slate-900 transition group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">
                            {activity.title}
                          </h2>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {activity.rating.toFixed(1)}
                        </span>
                      </div>

                      <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span className="truncate">{activity.locationLabel}</span>
                        <span>•</span>
                        <span className="shrink-0">{activity.durationLabel}</span>
                      </div>

                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600 line-clamp-1 dark:text-slate-300">
                        {activity.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800">
                      <div>
                        <span className="text-base font-bold text-slate-900 dark:text-white">
                          {activity.isFreeVisit && activity.priceInr === 0
                            ? 'Free Entry'
                            : `₹${formatIndianNumber(activity.priceInr)}`}
                        </span>
                        <span className="ml-1 text-[11px] text-slate-400">
                          {activity.isFreeVisit ? 'walk-in free' : '/ person'}
                        </span>
                      </div>

                      <Link
                        href={`/activity/${activity.slug}`}
                        className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-orange-500 dark:bg-orange-500 dark:hover:bg-orange-400"
                      >
                        <span>{isPlace ? 'Explore' : 'View'}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};
