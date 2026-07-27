import Image from "next/image";

import { ApiStatus } from "@/components/api-status";
import { CollegeSearch } from "@/components/college-search";
import { ProfileForm } from "@/components/profile-form";

const questions = [
  {
    number: "01",
    title: "Can I get in?",
    body: "Position your academics against source-labelled admissions data without pretending a fit score is an admission probability.",
  },
  {
    number: "02",
    title: "Can I afford it?",
    body: "Separate full need, full tuition, full ride, and partial merit aid using dated official evidence.",
  },
  {
    number: "03",
    title: "Is it worth it?",
    body: "Connect cost with graduation, debt, earnings, programme strength, and personal priorities.",
  },
  {
    number: "04",
    title: "What next?",
    body: "Turn research into a balanced list, verification tasks, deadlines, and a realistic application strategy.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <div className="hero-grid absolute inset-x-0 top-0 -z-10 h-[760px]" />

      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-8">
        <a
          href="#top"
          className="flex items-center gap-3"
          aria-label="AidAtlas home"
        >
          <Image
            src="/atlas-mark.svg"
            alt=""
            width={42}
            height={42}
            priority
          />

          <div>
            <p className="text-lg font-black tracking-tight text-emerald-950">
              AidAtlas
            </p>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Admissions intelligence
            </p>
          </div>
        </a>

        <div className="flex items-center gap-3">
          <ApiStatus />

          <a
            className="hidden rounded-full border border-emerald-950/15 bg-white/70 px-4 py-2 text-sm font-bold text-emerald-950 backdrop-blur transition hover:bg-white sm:inline-flex"
            href="https://github.com/munkhtumur-spec/AidAtlas"
            target="_blank"
            rel="noreferrer"
          >
            View GitHub
          </a>
        </div>
      </header>

      <section
        id="top"
        className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-12 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pb-24 lg:pt-20"
      >
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-600/20 bg-amber-50/80 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-amber-800">
            Sprint 2 · July 2026
          </div>

          <h1 className="max-w-4xl text-5xl font-black leading-[0.98] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-7xl">
            Build a college list around{" "}
            <span className="text-emerald-900">
              evidence
            </span>
            , not hope.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
            AidAtlas is being built for international students who
            need serious financial aid. It combines source-aware
            college data with applicant-specific strategy while
            keeping uncertainty visible.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#applicant-profile"
              className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-emerald-950 px-6 font-bold text-white shadow-xl shadow-emerald-950/15 transition hover:-translate-y-0.5 hover:bg-emerald-900"
            >
              Build your profile
            </a>

            <a
              href="#college-search"
              className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-slate-300 bg-white/70 px-6 font-bold text-slate-800 backdrop-blur transition hover:bg-white"
            >
              Search colleges
            </a>
          </div>
        </div>

        <aside className="relative rounded-[2.25rem] border border-white/80 bg-white/72 p-6 shadow-[0_35px_120px_rgba(23,59,52,0.14)] backdrop-blur-xl md:p-8">
          <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-amber-300/30 blur-2xl" />

          <p className="eyebrow">
            Applicant profile foundation
          </p>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950">
            Designed for high-need international applicants
          </h2>

          <div className="mt-7 grid grid-cols-2 gap-3">
            {[
              ["Country", "Any country"],
              ["Academics", "GPA · SAT · IELTS"],
              ["Major", "Programme-specific"],
              ["Funding", "Full ride → none"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl border border-black/6 bg-stone-50 p-4"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  {label}
                </p>
                <p className="mt-2 text-sm font-bold text-slate-900">
                  {value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl bg-emerald-950 p-5 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-200">
              Data principle
            </p>
            <p className="mt-2 text-sm leading-6 text-emerald-50">
              Unknown stays unknown. A large scholarship is not
              automatically a full ride, and an academic match is not
              an admissions guarantee.
            </p>
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8 lg:pb-24">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {questions.map((question) => (
            <article
              key={question.number}
              className="rounded-3xl border border-black/7 bg-white/80 p-6 shadow-sm backdrop-blur"
            >
              <p className="font-mono text-xs font-bold text-amber-700">
                {question.number}
              </p>

              <h2 className="mt-5 text-xl font-bold tracking-tight text-slate-950">
                {question.title}
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {question.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8 lg:pb-24">
        <ProfileForm />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 lg:pb-28">
        <CollegeSearch />
      </section>

      <footer className="border-t border-black/8 bg-white/60">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-8 text-sm text-slate-600 md:flex-row md:items-center md:px-8">
          <p>
            © 2026 AidAtlas. Open source under the MIT licence.
          </p>

          <p>
            College directory data: CollegeData.FYI · Verify
            decisions with official sources.
          </p>
        </div>
      </footer>
    </main>
  );
}