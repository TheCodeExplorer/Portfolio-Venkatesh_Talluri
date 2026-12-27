import { Award, ExternalLink, GraduationCap } from "lucide-react";
import { siteContent } from "../data/content";
import { SectionHeader, SectionWrapper } from "./MotionPrimitives";

export function Achievements() {
  const { achievements } = siteContent;

  return (
    <SectionWrapper
      id="achievements"
      className="border-t border-[#17201B]/10 dark:border-[#EDF2EE]/10"
    >
      <SectionHeader
        eyebrow={achievements.eyebrow}
        heading={achievements.heading}
      />

      {/* Verified certifications & internships */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.items.map((item) => (
          <div
            key={`${item.issuer}-${item.title}`}
            className="editorial-card flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest dark:text-night-accent">
                  {item.kind}
                </span>
                <Award className="h-4 w-4 text-gold" aria-hidden="true" />
              </div>

              <h3 className="mt-3 font-serif text-xl text-ink dark:text-night-text">
                {item.title}
              </h3>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#17201B]/10 pt-3.5 text-xs dark:border-[#EDF2EE]/10">
              <span className="font-medium text-ink-muted dark:text-night-muted">
                {item.issuer}
              </span>

              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-forest hover:underline dark:text-night-accent"
                >
                  <span>{item.urlLabel}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Separate internship entry (e.g., pending certificate) */}
      {achievements.separateInternships &&
        achievements.separateInternships.length > 0 && (
          <div className="mt-5 space-y-3">
            {achievements.separateInternships.map((item) => (
              <div
                key={`${item.issuer}-${item.title}`}
                className="editorial-card flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center sm:px-6"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest dark:text-night-accent">
                    {item.kind}
                  </span>
                  <h3 className="mt-1 font-serif text-lg text-ink dark:text-night-text">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-ink-muted dark:text-night-muted">
                    {item.issuer}
                  </p>
                </div>
                {item.note && (
                  <span className="w-fit rounded-full border border-[#17201B]/15 bg-paper px-3 py-1 text-xs font-medium text-ink-muted dark:border-[#EDF2EE]/15 dark:bg-night-bg dark:text-night-muted">
                    {item.note}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

      {/* Academic Performance summary */}
      {achievements.academicPerformance &&
        achievements.academicPerformance.length > 0 && (
          <div className="editorial-card mt-6 p-6 sm:p-7">
            <div className="mb-4 flex items-center gap-2">
              <GraduationCap
                className="h-4 w-4 text-forest dark:text-night-accent"
                aria-hidden="true"
              />
              <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-forest dark:text-night-accent">
                {achievements.academicPerformanceTitle}
              </h3>
            </div>
            <div className="grid grid-cols-1 divide-y divide-[#17201B]/10 dark:divide-[#EDF2EE]/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {achievements.academicPerformance.map((entry) => (
                <div
                  key={entry.label}
                  className="flex items-baseline justify-between py-3 first:pt-0 last:pb-0 sm:block sm:px-5 sm:py-0 sm:first:pl-0"
                >
                  <p className="font-serif text-2xl text-forest dark:text-night-accent">
                    {entry.value}
                  </p>
                  <p className="mt-0.5 text-sm text-ink-muted dark:text-night-muted">
                    {entry.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
    </SectionWrapper>
  );
}
