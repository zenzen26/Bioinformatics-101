import { Link } from "react-router-dom";

const ISSUES_URL = "https://github.com/zenzen26/Bioinformatics-101/issues/new/choose";
const GITHUB_URL = "https://github.com/zenzen26";
const LINKEDIN_URL = "https://www.linkedin.com/in/zi-en-tham-605a40161/";
const PORTFOLIO_URL = "https://zenzen26.github.io";

function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.43-2.7 5.4-5.27 5.69.42.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .3.2.66.79.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function PortfolioIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-paper-line text-sub-500 transition-colors hover:border-teal-400 hover:text-teal-700"
    >
      {children}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="border-t-2 border-dashed border-paper-line bg-paper-100">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="max-w-md">
            <Link to="/" className="font-heading text-base font-bold text-ink-900">
              Bioinformatics<span className="underline-squiggle text-teal-700">101</span>
            </Link>
            <p className="mt-3 font-body text-sm leading-relaxed text-sub-500">
              A personal study notebook, kept in public — for a CS background starting from zero
              biology or chemistry knowledge.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <SocialLink href={GITHUB_URL} label="GitHub profile">
                <GithubIcon className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={LINKEDIN_URL} label="LinkedIn profile">
                <LinkedinIcon className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={PORTFOLIO_URL} label="Portfolio site">
                <PortfolioIcon className="h-4 w-4" />
              </SocialLink>
            </div>
          </div>

          <div className="max-w-sm">
            <p className="font-body text-[0.65rem] font-semibold uppercase tracking-wide text-teal-700">
              Disclaimer
            </p>
            <p className="mt-2 font-body text-xs leading-relaxed text-sub-500">
              Content is for educational purposes, written and reviewed by one person learning
              this material — not a substitute for a textbook, course, or professional source.
              Always verify against primary sources for research or clinical use.
            </p>
          </div>

          <div className="max-w-sm">
            <p className="font-body text-[0.65rem] font-semibold uppercase tracking-wide text-teal-700">
              Spot a problem?
            </p>
            <p className="mt-2 font-body text-xs leading-relaxed text-sub-500">
              Errors and unclear explanations are expected on a one-person notebook.{" "}
              <a
                href={ISSUES_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="font-medium text-teal-700 underline decoration-teal-300 underline-offset-2 hover:text-teal-800"
              >
                Open an issue on GitHub
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
