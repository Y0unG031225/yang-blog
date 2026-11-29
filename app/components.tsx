import Link from "next/link";
import { FooterUptime } from "./FooterUptime";
import { HeaderActions } from "./HeaderActions";
import { SiteNavigation } from "./SiteNavigation";
import { posts } from "./lib/posts";
import { siteConfig } from "./site.config";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" href="/">
          {siteConfig.siteName}
        </Link>
        <div className="header-controls">
          <SiteNavigation />
          <HeaderActions
            posts={posts.map(
              ({ slug, title, description, category, tags }) => ({
                slug,
                title,
                description,
                category,
                tags,
              }),
            )}
          />
        </div>
      </div>
    </header>
  );
}

function FooterIcon({ name }: { name: "github" | "mail" | "bilibili" | "rss" }) {
  const paths = {
    github: (
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    bilibili: (
      <>
        <rect x="3" y="6.5" width="18" height="12.5" rx="3" />
        <path d="m8 3 2.5 3.5M16 3l-2.5 3.5M9 11.5v2.5M15 11.5v2.5" />
      </>
    ),
    rss: (
      <>
        <path d="M4 11a9 9 0 0 1 9 9" />
        <path d="M4 4a16 16 0 0 1 16 16" />
        <circle cx="5" cy="19" r="1" fill="currentColor" stroke="none" />
      </>
    ),
  };
  return (
    <svg className="footer-svg" viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-social" aria-label="联系方式与订阅">
        {siteConfig.contact.github && (
          <a
            href={siteConfig.contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <FooterIcon name="github" />
          </a>
        )}
        {siteConfig.contact.email && (
          <a
            href={`mailto:${siteConfig.contact.email}`}
            aria-label="Email"
            title={siteConfig.contact.email}
          >
            <FooterIcon name="mail" />
          </a>
        )}
        {siteConfig.contact.bilibili && (
          <a
            href={siteConfig.contact.bilibili}
            target="_blank"
            rel="noreferrer"
            aria-label="Bilibili"
            title="Bilibili"
          >
            <FooterIcon name="bilibili" />
          </a>
        )}
        <Link href="/rss.xml" aria-label="RSS 订阅" title="RSS">
          <FooterIcon name="rss" />
        </Link>
      </div>
      <nav aria-label="Footer navigation">
        <Link href="/projects">Projects</Link>
        <Link href="/resources">Resources</Link>
        <Link href="/archives">Archives</Link>
        <Link href="/about">About</Link>
      </nav>
      <p className="footer-copy">
        © {new Date().getFullYear()} {siteConfig.siteName} ·{" "}
        {siteConfig.footerText}
      </p>
      <FooterUptime
        launchedAt={siteConfig.launchedAt}
        postCount={posts.length}
      />
    </footer>
  );
}
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        跳到主要内容
      </a>
      <SiteHeader />
      <div className="page-content" id="main-content" tabIndex={-1}>
        {children}
      </div>
      <SiteFooter />
    </>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  link,
  linkText = "View all",
}: {
  eyebrow: string;
  title: string;
  link?: string;
  linkText?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
      </div>
      {link && (
        <Link className="text-link" href={link}>
          {linkText} →
        </Link>
      )}
    </div>
  );
}

export { MetaIcon, PostCard } from "./PostCardItem";
