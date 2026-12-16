import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, GraduationCap, Stethoscope, Users } from "lucide-react";

const categories = [
  { name: "Pharmacist", img: "/Assets/pharmacist.jpg" },
  { name: "Doctor", img: "/Assets/doctor.webp" },
  { name: "Dentist", img: "/Assets/dentist.webp" },
  { name: "Nursing", img: "/Assets/nursing.webp" },
  { name: "Physiotherapist", img: "/Assets/physiotherapist.webp" },
  { name: "Optometrist", img: "/Assets/optometrist.webp" },
  { name: "Job Assistance", img: "/Assets/job-assisstance.webp" },
  { name: "Other Professionals", img: "/Assets/healthcare.webp" },
];

const FilterSection = ({ counts = null }) => {
  const countFor = (name) => (counts ? counts[name.toLowerCase()] || 0 : null);
  const totalCourses = counts
    ? categories.reduce((sum, category) => sum + (countFor(category.name) || 0), 0)
    : null;

  return (
    <main
      className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-[#F0FDFB]/70 via-[#F8FAFC] to-[#F8FAFC] px-4 pb-20 pt-24 text-slate-900 sm:px-8 sm:pt-28 lg:px-12"
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Hero */}
        <section className="max-w-3xl pt-4 sm:pt-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#00D9B7]/40 bg-[#E6F8F5] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#00A88F]">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>Licensing Exam Preparation</span>
          </div>

          <h1 className="mb-4 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#0F172A] sm:text-5xl lg:text-[54px]">
            Our Courses,
            <br />
            <span className="bg-gradient-to-r from-[#00D9B7] via-[#00C4A7] to-[#00A88F] bg-clip-text text-transparent">
              Built for Global Careers.
            </span>
          </h1>

          <p className="mb-8 max-w-xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
            Exam preparation and licensing programs for healthcare professionals planning to
            practise abroad. Choose your profession to get started.
          </p>

          <div className="flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-4 text-xs font-semibold text-slate-600 sm:gap-4 sm:text-sm">
            {totalCourses ? (
              <>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-[#00D9B7]" aria-hidden="true" />
                  <span>
                    <strong className="font-bold text-slate-900">{totalCourses}</strong> courses
                  </span>
                </div>
                <span className="font-bold text-slate-300">•</span>
              </>
            ) : null}
            <div className="flex items-center gap-2">
              <Stethoscope className="h-4 w-4 text-[#00D9B7]" aria-hidden="true" />
              <span>
                <strong className="font-bold text-slate-900">{categories.length}</strong> professions
              </span>
            </div>
            <span className="font-bold text-slate-300">•</span>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[#00D9B7]" aria-hidden="true" />
              <span>
                <strong className="font-bold text-slate-900">500+</strong> professionals trained
              </span>
            </div>
          </div>
        </section>

        {/* Category grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category, index) => {
            const count = countFor(category.name);
            return (
              <Link
                key={category.name}
                href={`/preview/${encodeURIComponent(category.name)}`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-700/50 bg-gradient-to-br from-[#16273D] via-[#121F33] to-[#0E1726] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#00D9B7]/50 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9B7] focus-visible:ring-offset-2"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={category.img}
                    alt=""
                    fill
                    priority={index < 4}
                    sizes="(min-width: 1280px) 300px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#121F33] via-[#121F33]/60 to-transparent" />
                </div>

                <div className="flex-1 px-5 pb-4 pt-1">
                  <h2 className="text-[17px] font-bold leading-snug tracking-tight text-white">
                    {category.name}
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    {count === null
                      ? "Explore available programs"
                      : count > 0
                        ? `${count} ${count === 1 ? "program" : "programs"} available`
                        : "New programs coming soon"}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-800/80 bg-[#0A111C]/90 px-4 py-2.5">
                  <span className="rounded-lg bg-[#00D9B7] px-3 py-1 text-xs font-extrabold text-[#030A21] shadow-md shadow-[#00D9B7]/25">
                    {count ? `${count} ${count === 1 ? "Course" : "Courses"}` : "Explore"}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-medium text-slate-200 transition-colors group-hover:text-white">
                    View Courses
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default FilterSection;
