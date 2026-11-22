import type { Post } from "@/lib/posts";
import {
  CommentIcon,
  HeartIcon,
  ImagePlaceholderIcon,
  MegaphoneIcon,
} from "@/app/components/ui/icons";
import { PostKindBadge } from "./post-kind-badge";
import { postKindAvatarStyles } from "./post-kind";

type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="rounded-[20px] border border-surface-border bg-surface px-[22px] py-5 shadow-card">
      <div className="mb-3.5 flex items-center gap-3">
        <span
          className={`flex h-11 w-11 flex-none items-center justify-center rounded-full font-fredoka text-[17px] font-semibold ${postKindAvatarStyles[post.kind]}`}
        >
          {post.author.icon === "megaphone" ? (
            <MegaphoneIcon />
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
        <PostKindBadge kind={post.kind} />
      </div>

      <div className="mb-2.5 text-[12.5px] text-ink-muted">{post.audience}</div>
      <p className="text-[15.5px] leading-[1.55] text-ink-body">{post.body}</p>

      {post.photo && (
        <a
          href="#"
          className="mt-3.5 flex h-[200px] flex-col items-center justify-center gap-2 rounded-[16px] border-[1.5px] border-dashed border-photo-border bg-photo-bg text-photo-ink"
        >
          <ImagePlaceholderIcon />
          <span className="text-[13.5px]">{post.photo.alt}</span>
        </a>
      )}

      <div className="mt-4 flex items-center gap-[18px] border-t border-divider-soft pt-3.5">
        <span className="flex items-center gap-[7px] text-[14px] font-bold text-accent-text">
          <HeartIcon filled />
          {post.likes}
        </span>
        <a
          href="#"
          className="flex items-center gap-[7px] text-[14px] font-bold text-ink-subtle"
        >
          <CommentIcon />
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
