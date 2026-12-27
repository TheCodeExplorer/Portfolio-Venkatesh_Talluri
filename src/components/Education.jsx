import { GraduationCap, MapPin } from "lucide-react";
import { siteContent } from "../data/content";
import { SectionHeader, SectionWrapper } from "./MotionPrimitives";

export function Education() {
  const { education } = siteContent;

  return (
    <SectionWrapper
      id="education"
      className="border-t border-[#17201B]/10 dark:border-[#EDF2EE]/10"
    >
      <SectionHeader eyebrow={education.eyebrow} heading={education.heading} />

      <div className="grid gap-5 md:grid-cols-3">
        {education.items.map((item, idx) => (
          <article
            key={item.degree}
            className={`editorial-card flex flex-col justify-between gap-6 p-6 ${
              idx === 0 ? "md:col-span-3 sm:flex-row sm:items-center sm:p-8" : ""
            }`}
          >
            <div className="space-y-2">
              {item.period && (
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest dark:text-night-accent">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>{item.period}</span>
                </div>
              )}
              <h3
                className={`font-serif text-ink dark:text-night-text ${
                  idx === 0 ? "text-2xl" : "text-xl"
                }`}
              >
                {item.degree}
              </h3>
              {(item.institution || item.location) && (
                <p className="flex flex-wrap items-center gap-2 text-sm text-ink-muted dark:text-night-muted">
                  {item.institution && <span>{item.institution}</span>}
                  {item.institution && item.location && (
                    <span aria-hidden="true">·</span>
                  )}
                  {item.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.location}
                    </span>
                  )}
                </p>
              )}
            </div>

            <div
              className={`shrink-0 rounded-xl border border-forest/20 bg-forest-soft/80 px-5 py-3.5 dark:border-night-accent/25 dark:bg-night-bg ${
                idx === 0 ? "text-left sm:px-6 sm:py-4 sm:text-right" : "text-left"
              }`}
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-forest dark:text-night-accent">
                {item.scoreLabel}
              </p>
              <p
                className={`mt-0.5 font-serif text-ink dark:text-night-text ${
                  idx === 0 ? "text-3xl" : "text-2xl"
                }`}
              >
                {item.score}
              </p>
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
