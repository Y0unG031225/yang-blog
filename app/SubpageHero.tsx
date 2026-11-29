import { publicPath } from "./lib/urls";
import { siteConfig } from "./site.config";
import { TypingTitle } from "./TypingTitle";

export function SubpageHero({
  title,
  banner,
}: {
  title: string;
  banner?: string;
}) {
  const imageUrl = publicPath(banner ?? siteConfig.defaultBanner);
  return (
    <section className="subpage-hero" aria-label={title}>
      <div
        className="hero-bg"
        style={{ backgroundImage: `url('${imageUrl}')` }}
        aria-hidden="true"
      />
      <div className="subpage-hero-overlay" />
      <div className="subpage-hero-title">
        <TypingTitle text={title} />
      </div>
    </section>
  );
}
