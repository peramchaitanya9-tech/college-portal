import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpenCheck, CalendarDays, ClipboardList, FileBadge } from "lucide-react";
import { useEffect, useState } from "react";

import { BrandMark, COLLEGE_NAME } from "@/components/brand";
import { hasSession } from "@/services/auth";

const DESCRIPTION =
  "One portal for students, faculty and administrators: attendance, exam marks, timetables, certificates and college notices.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${COLLEGE_NAME} – Student & Faculty Portal` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: `${COLLEGE_NAME} – Student & Faculty Portal` },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FEATURES = [
  { icon: ClipboardList, title: "Attendance", text: "Subject-wise percentages worked out from every recorded class." },
  { icon: BookOpenCheck, title: "Exam marks", text: "Mid, lab, assignment and external marks for all eight semesters." },
  { icon: CalendarDays, title: "Timetables", text: "The week's periods for your own semester and section." },
  { icon: FileBadge, title: "Certificates", text: "Private downloads of the certificates issued to you." },
];

function Index() {
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    void hasSession().then(setSignedIn);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
        <div className="flex min-w-0 items-center gap-3">
          <BrandMark className="h-10 w-10 shrink-0" />
          <span className="truncate font-display text-lg font-semibold">{COLLEGE_NAME}</span>
        </div>
        <Link
          to={signedIn ? "/dashboard" : "/auth"}
          className="shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {signedIn ? "Open dashboard" : "Sign in"}
        </Link>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-20">
        <section className="grid gap-10 border-y py-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-end lg:py-20">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-warning">B.Tech · 8 departments · 8 semesters</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-6xl">
              Your college records, in one place.
            </h1>
          </div>
          <div>
            <p className="text-lg text-muted-foreground">{DESCRIPTION}</p>
            <Link
              to={signedIn ? "/dashboard" : "/auth"}
              className="mt-6 inline-flex rounded-md bg-saffron px-5 py-3 text-sm font-semibold text-foreground transition-opacity hover:opacity-90"
            >
              {signedIn ? "Go to my dashboard" : "Sign in to the portal"}
            </Link>
          </div>
        </section>

        <section className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-4 mt-12">
          {FEATURES.map((f) => (
            <div key={f.title} className="bg-card p-6">
              <f.icon className="h-6 w-6 text-primary" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-semibold">{f.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </section>

        <section className="mt-12 grid gap-6 sm:grid-cols-3">
          {[
            ["Students", "See only your own attendance, marks, timetable and certificates."],
            ["Faculty", "Record attendance and marks for the subjects and sections you teach."],
            ["Administrators", "Manage students, faculty, subjects, timetables, certificates and notices."],
          ].map(([title, text]) => (
            <div key={title} className="border-l-2 border-saffron pl-4">
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
