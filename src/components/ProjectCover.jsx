import { siteContent } from "../data/content";

/**
 * Displays a project screenshot from `public/projects/` when present, or a
 * crisp, custom editorial SVG/CSS cover tailored to each project.
 */
export function ProjectCover({ project }) {
  const imageSrc = siteContent.assets.projectImages?.[project.slug];

  if (imageSrc) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#17201B]/10 bg-paper-muted dark:border-[#EDF2EE]/10 dark:bg-night-bg">
        <img
          src={imageSrc}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative min-h-[220px] w-full overflow-hidden rounded-xl border border-[#17201B]/10 bg-paper-muted dark:border-[#EDF2EE]/10 dark:bg-night-bg sm:aspect-[16/10] sm:min-h-0"
    >
      {project.slug === "pronova" && <PronovaCover />}
      {project.slug === "icradle" && <ICradleCover />}
      {project.slug === "medipill-monitor" && <MediPillCover />}
      {project.slug === "ecas" && <EcasCover />}
    </div>
  );
}

function PronovaCover() {
  return (
    <div className="flex h-full min-h-[220px] w-full flex-col justify-between gap-3 bg-gradient-to-br from-[#1F4D3A] via-[#1B4232] to-[#132E23] p-4 text-[#FAF8F3] sm:min-h-0 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-[#E6EFE9]/85 sm:text-[11px]">
        <span>Workspace Platform</span>
        <span className="rounded-full border border-[#C49A45]/50 px-2 py-0.5 text-[10px] text-[#E6EFE9]">
          Next.js · Prisma · PostgreSQL
        </span>
      </div>

      {/* Stylized Kanban board preview */}
      <div className="my-auto grid grid-cols-3 gap-1.5 py-1 sm:gap-2.5 sm:py-2">
        {["Backlog", "In Progress", "Completed"].map((col, idx) => (
          <div
            key={col}
            className="min-w-0 rounded-lg border border-white/15 bg-white/10 p-2 backdrop-blur-sm sm:p-2.5"
          >
            <div className="mb-2 flex items-center justify-between">
              <div
                className={`h-1.5 w-6 rounded-full ${
                  idx === 2 ? "bg-[#7FC8A0]" : "bg-[#C49A45]"
                }`}
              />
            </div>
            <p className="truncate text-[11px] font-medium text-white sm:text-xs">
              {col}
            </p>
            <div className="mt-2 space-y-1">
              <div className="h-1 w-full rounded bg-white/25" />
              <div className="h-1 w-2/3 rounded bg-white/15" />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-2.5 text-[11px] text-[#E6EFE9]/85">
        <span>Tasks · Priorities · Checklists</span>
        <span>Clerk Auth</span>
      </div>
    </div>
  );
}

function ICradleCover() {
  return (
    <div className="flex h-full min-h-[220px] w-full flex-col justify-between gap-3 bg-gradient-to-br from-[#E6EFE9] via-[#DCE9E1] to-[#CFE0D6] p-4 text-[#17201B] dark:from-[#16271F] dark:via-[#14221B] dark:to-[#101C16] dark:text-[#EDF2EE] sm:min-h-0 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-forest dark:text-night-accent sm:text-[11px]">
        <span>Smart Monitoring</span>
        <span className="rounded-full border border-forest/25 px-2 py-0.5 text-[10px] dark:border-night-accent/30">
          Arduino · Sensors · C/C++
        </span>
      </div>

      <div className="my-auto flex items-center gap-3 py-1 sm:gap-4 sm:py-2">
        <svg
          viewBox="0 0 88 88"
          className="h-14 w-14 shrink-0 sm:h-20 sm:w-20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="44"
            cy="44"
            r="32"
            className="stroke-forest/25 dark:stroke-night-accent/25"
            strokeWidth="2"
          />
          <circle
            cx="44"
            cy="44"
            r="21"
            className="stroke-gold"
            strokeWidth="2"
          />
          <path
            d="M28 46C33 56 55 56 60 46"
            className="stroke-forest dark:stroke-night-accent"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M32 60C38 64 50 64 56 60"
            className="stroke-forest/70 dark:stroke-night-accent/70"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="44" cy="34" r="4" className="fill-forest dark:fill-night-accent" />
        </svg>

        <div className="min-w-0 flex-1 space-y-2 rounded-lg border border-[#17201B]/10 bg-white/75 p-2.5 dark:border-[#EDF2EE]/10 dark:bg-night-surface/80 sm:p-3">
          <div className="flex items-center justify-between gap-2 text-xs font-medium">
            <span className="truncate">Infant Condition Feed</span>
            <span className="h-2 w-2 shrink-0 rounded-full bg-forest dark:bg-night-accent" />
          </div>
          <div className="h-1.5 w-full rounded bg-[#17201B]/10 dark:bg-white/10" />
          <div className="h-1.5 w-3/4 rounded bg-[#17201B]/10 dark:bg-white/10" />
          <p className="text-[11px] text-ink-muted dark:text-night-muted">
            Automated Cradle Control
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#17201B]/10 pt-2.5 text-[11px] text-ink-muted dark:border-[#EDF2EE]/10 dark:text-night-muted">
        <span>Real-Time Sensor Feedback</span>
        <span>Embedded</span>
      </div>
    </div>
  );
}

function MediPillCover() {
  return (
    <div className="flex h-full min-h-[220px] w-full flex-col justify-between gap-3 bg-gradient-to-br from-[#F4EFE2] via-[#EFE7D5] to-[#E6DEC9] p-4 text-[#17201B] dark:from-[#1B241E] dark:via-[#17211B] dark:to-[#121A15] dark:text-[#EDF2EE] sm:min-h-0 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-forest dark:text-night-accent sm:text-[11px]">
        <span>Smart Reminder</span>
        <span className="rounded-full border border-[#C49A45]/60 px-2 py-0.5 text-[10px]">
          ESP32 · HX711 · Flutter
        </span>
      </div>

      {/* Four medication compartments */}
      <div className="my-auto grid grid-cols-2 gap-2 py-1 sm:grid-cols-4 sm:py-2">
        {["Morning", "Afternoon", "Evening", "Night"].map((slot, idx) => (
          <div
            key={slot}
            className={`min-w-0 rounded-lg border p-2.5 text-center ${
              idx === 0
                ? "border-forest/25 bg-forest text-paper dark:border-night-accent/30 dark:bg-[#1E3B2D]"
                : "border-[#17201B]/15 bg-white/80 dark:border-[#EDF2EE]/15 dark:bg-night-surface/80"
            }`}
          >
            <div
              className={`mx-auto mb-1.5 h-2 w-2 rounded-full ${
                idx === 0 ? "bg-gold" : "bg-forest/50 dark:bg-night-accent/50"
              }`}
            />
            <p className="truncate text-[10px] font-semibold sm:text-[11px]">
              {slot}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#17201B]/15 pt-2.5 text-[11px] text-ink-muted dark:border-[#EDF2EE]/10 dark:text-night-muted">
        <span>Weight-Based Pill Detection</span>
        <span>Caretaker Alerts</span>
      </div>
    </div>
  );
}

function EcasCover() {
  return (
    <div className="flex h-full min-h-[220px] w-full flex-col justify-between gap-3 bg-gradient-to-br from-[#1B3A2F] via-[#173329] to-[#11261E] p-4 text-[#FAF8F3] sm:min-h-0 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-[#E6EFE9]/85 sm:text-[11px]">
        <span>Aquaponics Control</span>
        <span className="rounded-full border border-[#C49A45]/50 px-2 py-0.5 text-[10px] text-[#E6EFE9]">
          Arduino · Relays · Sensors
        </span>
      </div>

      <div className="my-auto grid grid-cols-3 gap-1.5 py-1 sm:gap-2.5 sm:py-2">
        {[
          { label: "Pump", sub: "Water Flow" },
          { label: "Aeration", sub: "O₂ Control" },
          { label: "Feeder", sub: "Scheduled" },
        ].map((unit) => (
          <div
            key={unit.label}
            className="min-w-0 rounded-lg border border-white/15 bg-white/10 p-2.5 text-center backdrop-blur-sm"
          >
            <div className="mx-auto mb-1.5 h-1.5 w-6 rounded-full bg-[#7FC8A0]" />
            <p className="truncate text-[11px] font-semibold text-white sm:text-xs">
              {unit.label}
            </p>
            <p className="mt-0.5 truncate text-[10px] text-[#E6EFE9]/75">
              {unit.sub}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-2.5 text-[11px] text-[#E6EFE9]/85">
        <span>Temperature &amp; Relay Control</span>
        <span>Embedded</span>
      </div>
    </div>
  );
}
