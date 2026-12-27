import { siteContent } from "../data/content";

export function Footer() {
  const { footer, identity } = siteContent;

  return (
    <footer className="border-t border-[#17201B]/10 py-8 dark:border-[#EDF2EE]/10">
      <div className="mx-auto flex max-w-container flex-col items-start justify-between gap-4 px-5 text-sm text-ink-muted dark:text-night-muted sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-medium text-ink dark:text-night-text">
            {footer.credit}
          </p>
          <p className="mt-1 text-xs">
            © {footer.year} {footer.name}. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-5">
          {identity.links.github && (
            <a
              href={identity.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-forest dark:hover:text-night-accent"
            >
              GitHub
            </a>
          )}
          {identity.links.linkedin && (
            <a
              href={identity.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-forest dark:hover:text-night-accent"
            >
              LinkedIn
            </a>
          )}
          <a
            href={`mailto:${identity.email}`}
            className="hover:text-forest dark:hover:text-night-accent"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
