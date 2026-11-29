/* Optional post cover thumbnails are served from static export assets. */
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { publicPath } from "./lib/urls";

export type MetaIconName = "calendar" | "folder" | "tag" | "clock";

export function MetaIcon({ name }: { name: MetaIconName }) {
  const paths = {
    calendar: (
      <>
        <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
        <path d="M3.5 10h17M8 3v4M16 3v4" />
      </>
    ),
    folder: (
      <path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />
    ),
    tag: (
      <>
        <path d="M20.5 13.5 13.5 20.5a1.5 1.5 0 0 1-2.1 0L3.5 12.6V3.5h9.1l7.9 7.9a1.5 1.5 0 0 1 0 2.1z" />
        <path d="M8 8h.01" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
  };
  return (
    <svg className="meta-svg" viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export type PostCardData = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  categoryKey: string;
  tags: string[];
  read: string;
  cover?: string;
};

export function PostCard({ post }: { post: PostCardData }) {
  return (
    <article className={`post-card${post.cover ? " has-cover" : ""}`}>
      {post.cover && (
        <Link
          className="post-card-cover"
          href={`/posts/${post.slug}`}
          scroll={false}
          tabIndex={-1}
          aria-hidden="true"
        >
          <img src={publicPath(post.cover)} alt="" loading="lazy" />
        </Link>
      )}
      <div className="post-card-body">
        <h2>
          <Link href={`/posts/${post.slug}`} scroll={false}>
            {post.title}
          </Link>
        </h2>
        <p>{post.description}</p>
        <div className="post-meta">
          <time className="post-meta-item" dateTime={post.date}>
            <MetaIcon name="calendar" />
            <span>{post.date}</span>
          </time>
          <Link
            className="post-meta-item post-meta-category"
            href={`/categories?category=${post.categoryKey}`}
          >
            <MetaIcon name="folder" />
            <span>{post.category}</span>
          </Link>
          {post.tags.length > 0 && (
            <span className="post-meta-tags">
              <MetaIcon name="tag" />
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  className="post-tag-pill"
                  href={`/tags?tag=${encodeURIComponent(tag)}`}
                >
                  #{tag}
                </Link>
              ))}
            </span>
          )}
          <span className="post-meta-item">
            <MetaIcon name="clock" />
            <span>{post.read}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
