"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function FooterUptime({
  launchedAt,
  postCount,
}: {
  launchedAt: string;
  postCount: number;
}) {
  const days = useSyncExternalStore(
    subscribe,
    () => {
      const start = Date.parse(`${launchedAt}T00:00:00+08:00`);
      if (Number.isNaN(start)) return null;
      return Math.max(1, Math.floor((Date.now() - start) / 86_400_000));
    },
    () => null,
  );

  return (
    <p className="footer-stats">
      {days !== null ? `本站已运行 ${days} 天 · ` : null}共 {postCount} 篇文章
    </p>
  );
}
