import { PageShell, PostCard } from "./components";
import { HomeFeedMotion } from "./HomeFeedMotion";
import { posts } from "./lib/posts";
import { publicPath } from "./lib/urls";
import { ScrollToArticles } from "./ScrollToArticles";
import { siteConfig } from "./site.config";
import { TypingTitle } from "./TypingTitle";

export default function Home() {
  return (
    <PageShell>
      <main className="blog-home">
        <section
          className="blog-hero"
          style={{
            backgroundImage: `url('${publicPath(siteConfig.defaultBanner)}')`,
          }}
        >
          <div className="hero-overlay" />
          <div className="hero-title">
            <TypingTitle text={siteConfig.heroTitle} />
            <p>{siteConfig.shortDescription}</p>
          </div>
          <ScrollToArticles />
        </section>
        <HomeFeedMotion>
          <div className="post-list">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </HomeFeedMotion>
      </main>
    </PageShell>
  );
}
