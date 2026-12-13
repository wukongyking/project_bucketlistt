import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  ArrowLeft,
  Check,
  Clock,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { ACTIVITIES, getActivityBySlug } from '../../../data/activities';
import { SpatialViewerContainer } from '../../../components/spatial/SpatialViewerContainer';
import { PhotoGalleryStrip } from '../../../components/spatial/PhotoGalleryStrip';
import { ReviewsSection } from '../../../components/reviews/ReviewsSection';
import { BookingPanel } from '../../../components/booking/BookingPanel';
import {
  ActivityIcon,
  getActivityAccentClasses,
} from '../../../components/ActivityIcon';
import { ThemeToggle } from '../../../components/ThemeToggle';
import { GeminiLiveAssistant } from '../../../components/ai/GeminiLiveAssistant';
import { WorldLoader } from '../../../components/landing/world/WorldLoader';
import { InteractiveBox } from '../../../components/landing/InteractiveBox';
import '../../../styles/landing.css';

interface ActivityPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ACTIVITIES.map((activity) => ({ slug: activity.slug }));
}

export async function generateMetadata({
  params,
}: ActivityPageProps): Promise<Metadata> {
  const { slug } = await params;
  const activity = getActivityBySlug(slug);
  if (!activity) {
    return { title: 'Experience Not Found — Rishikesh Explorer' };
  }
  return {
    title: `${activity.title} — Rishikesh Explorer`,
    description: activity.subtitle,
  };
}

export default async function ActivityDetailPage({ params }: ActivityPageProps) {
  const { slug } = await params;
  const activity = getActivityBySlug(slug);

  if (!activity) {
    notFound();
  }

  const accentClass = getActivityAccentClasses(activity.slug);

  return (
    <div className="ppt-landing">
      <WorldLoader />

      {/* Clean Sticky Top Bar */}
      <header className="ppt-topbar sticky top-0 z-40">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              className="ppt-pill inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">bucketlistt</span>
            </Link>

            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#141414] ${accentClass}`}
            >
              <ActivityIcon slug={activity.slug} className="h-4 w-4" />
            </span>

            <div className="min-w-0">
              <h1 className="truncate text-sm font-bold text-[#141414] sm:text-base">
                {activity.title}
              </h1>
              <div className="flex items-center gap-2 text-[11px] font-medium text-[#141414]/75">
                <span className="inline-flex items-center gap-1 truncate">
                  <MapPin className="h-3 w-3 text-[#E32919] shrink-0" />
                  {activity.locationLabel}
                </span>
                <span className="hidden sm:inline">•</span>
                <span className="hidden sm:inline-flex items-center gap-1">
                  <Clock className="h-3 w-3 text-[#1385a8] shrink-0" />
                  {activity.durationLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <GeminiLiveAssistant currentSlug={activity.slug} />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Responsive Two-Column Stage */}
      <main className="relative z-10 mx-auto max-w-[1400px] px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_390px] xl:grid-cols-[minmax(0,1fr)_410px] lg:items-start">
          {/* Primary Column */}
          <div className="min-w-0 space-y-6">
            <div className="ppt-card-cream rounded-3xl p-3 sm:p-4">
              <SpatialViewerContainer activity={activity} initialMode="360" />
            </div>

            {/* Clean Overview & Safety Pair */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <InteractiveBox className="ppt-card-cream rounded-2xl p-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#E32919]">
                  Highlights
                </h2>
                <ul className="mt-3 space-y-2.5 text-xs font-medium leading-relaxed text-[#141414]">
                  {activity.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#047857]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </InteractiveBox>

              <InteractiveBox className="ppt-card-cream rounded-2xl p-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#09456b]">
                  Safety &amp; Check-In
                </h2>
                <ul className="mt-3 space-y-2.5 text-xs font-medium leading-relaxed text-[#141414]">
                  {activity.safetyNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2">
                      <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E32919]" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </InteractiveBox>
            </div>

            <div className="ppt-card-cream rounded-3xl p-4">
              <PhotoGalleryStrip activity={activity} />
            </div>

            <div className="ppt-card-cream rounded-3xl p-4">
              <ReviewsSection activity={activity} />
            </div>
          </div>

          {/* Sticky Booking Sidebar */}
          <div className="ppt-card-cream w-full rounded-3xl p-2">
            <BookingPanel activity={activity} />
          </div>
        </div>
      </main>
    </div>
  );
}
