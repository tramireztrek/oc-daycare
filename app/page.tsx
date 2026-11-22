import Link from "next/link";
import { posts, type Post, type PostKind } from "@/lib/posts";

const kindLabels: Record<PostKind, string> = {
  achievement: "LOGRO",
  activity: "ACTIVIDAD",
  announcement: "ANUNCIO",
};

const badgeStyles: Record<PostKind, string> = {
  achievement: "bg-achievement-bg text-achievement-ink",
  activity: "bg-activity-bg text-activity-ink",
  announcement: "bg-announcement-bg text-announcement-ink",
};

const avatarStyles: Record<PostKind, string> = {
  achievement: "bg-avatar-activity-bg text-avatar-activity-ink",
  activity: "bg-avatar-activity-bg text-avatar-activity-ink",
  announcement: "bg-announcement-bg text-announcement-ink",
};

function PostCard({ post }: { post: Post }) {
  return (
    <article className="rounded-[20px] border border-surface-border bg-surface px-[22px] py-5 shadow-card">
      <div className="mb-3.5 flex items-center gap-3">
        <span
          className={`flex h-11 w-11 flex-none items-center justify-center rounded-full font-fredoka text-[17px] font-semibold ${avatarStyles[post.kind]}`}
        >
          {post.author.icon === "megaphone" ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m3 11 18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6" />
            </svg>
          ) : (
            post.author.initial
          )}
        </span>
        <div className="flex-1">
          <div className="font-fredoka text-[16.5px] font-semibold text-ink">
            {post.author.name}
          </div>
          <div className="text-[12.5px] text-ink-muted">
            {post.time} · publicado por vos
          </div>
        </div>
        <span
          className={`flex items-center gap-[7px] rounded-full px-3 py-1.5 text-[12px] font-extrabold tracking-[0.5px] ${badgeStyles[post.kind]}`}
        >
          <span className="h-2 w-2 rounded-full bg-current" />
          {kindLabels[post.kind]}
        </span>
      </div>

      <div className="mb-2.5 text-[12.5px] text-ink-muted">{post.audience}</div>
      <p className="text-[15.5px] leading-[1.55] text-ink-body">{post.body}</p>

      {post.photo && (
        <a
          href="#"
          className="mt-3.5 flex h-[200px] flex-col items-center justify-center gap-2 rounded-[16px] border-[1.5px] border-dashed border-photo-border bg-photo-bg text-photo-ink"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.6-3.6a2 2 0 0 0-2.8 0L6 21" />
          </svg>
          <span className="text-[13.5px]">{post.photo.alt}</span>
        </a>
      )}

      <div className="mt-4 flex items-center gap-[18px] border-t border-divider-soft pt-3.5">
        <span className="flex items-center gap-[7px] text-[14px] font-bold text-accent-text">
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z" />
          </svg>
          {post.likes}
        </span>
        <a
          href="#"
          className="flex items-center gap-[7px] text-[14px] font-bold text-ink-subtle"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z" />
          </svg>
          {post.comments}
        </a>
        <span className="flex-1" />
        <a href="#" className="text-[14px] font-extrabold text-accent-edit">
          Editar
        </a>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen bg-canvas">
      <aside className="sticky top-0 hidden h-screen w-[248px] flex-none flex-col border-r border-surface-border bg-surface px-4 py-6 lg:flex">
        <Link
          href="/"
          className="flex items-center gap-[11px] px-2 pt-1 pb-[22px]"
        >
          <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-[12px] bg-[linear-gradient(155deg,#F8C3A8,#F2937A)]">
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          </span>
          <span className="flex flex-col">
            <span className="font-fredoka text-[17px] leading-none font-semibold text-ink">
              OpenDayCare
            </span>
            <span className="mt-0.5 text-[11.5px] text-ink-muted">
              Sala Soles
            </span>
          </span>
        </Link>

        <a
          href="#"
          className="mb-[18px] flex w-full items-center justify-center gap-2 rounded-[14px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] p-3 text-[14.5px] font-extrabold text-white shadow-cta"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Nueva publicación
        </a>

        <nav className="flex flex-1 flex-col gap-1">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-[12px] bg-nav-active px-3 py-[11px] text-[14.5px] font-extrabold text-accent-strong"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
            </svg>
            Feed
          </Link>
          <a
            href="#"
            className="flex items-center gap-3 rounded-[12px] bg-transparent px-3 py-[11px] text-[14.5px] font-semibold text-nav-idle"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="7" r="3" />
              <circle cx="17" cy="9" r="2.4" />
              <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 20a5 5 0 0 1 5.5-4.9" />
            </svg>
            Niños
          </a>
          <a
            href="#"
            className="flex items-center gap-3 rounded-[12px] bg-transparent px-3 py-[11px] text-[14.5px] font-semibold text-nav-idle"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" />
            </svg>
            Avisos
          </a>
          <a
            href="#"
            className="flex items-center gap-3 rounded-[12px] bg-transparent px-3 py-[11px] text-[14.5px] font-semibold text-nav-idle"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Mi cuenta
          </a>
        </nav>

        <div className="mt-2.5 border-t border-surface-border pt-[14px]">
          <div className="flex items-center gap-[11px] px-2 py-1.5">
            <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-full bg-accent font-fredoka text-[16px] font-semibold text-white">
              C
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-[14px] font-extrabold text-ink">
                Caro Giménez
              </span>
              <span className="text-[12px] text-ink-muted">
                Maestra · Soles
              </span>
            </span>
            <a
              href="#"
              title="Cerrar sesión"
              className="flex h-8 w-8 flex-none items-center justify-center rounded-[10px] bg-canvas text-ink-subtle"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
              </svg>
            </a>
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1 lg:h-screen lg:overflow-y-auto">
        <div className="mx-auto w-full max-w-[760px] px-10 pt-[34px] pb-20">
          <header className="mb-6">
            <p className="mb-1 text-[12.5px] font-extrabold tracking-[0.8px] text-accent-strong">
              GUARDERÍA · SALA SOLES
            </p>
            <h1 className="font-fredoka text-[30px] font-semibold text-ink">
              Buenas, Caro
            </h1>
            <p className="mt-[5px] text-[14.5px] text-ink-subtle">
              12 niños · martes 17 jun
            </p>
          </header>

          <a
            href="#"
            className="mb-6 flex items-center gap-3.5 rounded-[18px] border border-surface-border bg-surface px-[18px] py-3.5 shadow-composer"
          >
            <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-accent font-fredoka text-[16px] font-semibold text-white">
              C
            </span>
            <span className="flex-1 text-[15px] text-ink-muted">
              Compartí un momento…
            </span>
            <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[12px] bg-nav-active text-accent-text">
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
            </span>
          </a>

          <div className="mb-3.5 flex items-center gap-3.5">
            <span className="text-[12.5px] font-extrabold tracking-[0.8px] text-ink-soft">
              PUBLICADO HOY
            </span>
            <span className="h-px flex-1 bg-divider" />
          </div>

          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
