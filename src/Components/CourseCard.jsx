import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, MapPin, Users } from "lucide-react";
import { shouldOptimizeImage } from "../utils/imageHelpers";

const CourseCard = ({ course, showFees = true, priority = false }) => {
  const rawFees = course.fees || course.audfees || course.inrfees;
  const hasFee = showFees && rawFees && rawFees !== "Contact for fees";
  const courseHref = course.slug
    ? `/${course.slug}`
    : course.pathname || `/${(course.name || "").toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <Link
      href={courseHref}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-700/50 bg-gradient-to-br from-[#16273D] via-[#121F33] to-[#0E1726] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#00D9B7]/50 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9B7] focus-visible:ring-offset-2"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-[#0E1726]">
        {course.brochure ? (
          <Image
            src={course.brochure}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1280px) 300px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            unoptimized={!shouldOptimizeImage(course.brochure)}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-center text-sm font-semibold text-slate-500">
            {course.name}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-4 sm:px-5">
        {course.location && (
          <span className="mb-2.5 inline-flex items-center gap-1.5 self-start rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200">
            <MapPin className="h-3 w-3 text-[#00D9B7]" aria-hidden="true" />
            {course.location}
          </span>
        )}

        <h3 className="line-clamp-2 min-h-[2.75rem] text-base font-bold leading-snug tracking-tight text-white">
          {course.name}
        </h3>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
          {course.duration && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {course.duration}
            </span>
          )}
          {course.students && (
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              {course.students} enrolled
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-slate-800/80 bg-[#0A111C]/90 px-4 py-2.5">
        <span className="truncate rounded-lg bg-[#00D9B7] px-3 py-1 text-xs font-extrabold text-[#030A21] shadow-md shadow-[#00D9B7]/25">
          {hasFee ? rawFees : "Fees on request"}
        </span>
        <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-slate-200 transition-colors group-hover:text-white">
          View Course
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
};

export default CourseCard;
