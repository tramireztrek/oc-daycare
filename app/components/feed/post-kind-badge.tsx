import type { PostKind } from "@/lib/posts";
import { postKindBadgeStyles, postKindLabels } from "./post-kind";

type PostKindBadgeProps = {
  kind: PostKind;
};

export function PostKindBadge({ kind }: PostKindBadgeProps) {
  return (
    <span
      className={`flex items-center gap-[7px] rounded-full px-3 py-1.5 text-[12px] font-extrabold tracking-[0.5px] ${postKindBadgeStyles[kind]}`}
    >
      <span className="h-2 w-2 rounded-full bg-current" />
      {postKindLabels[kind]}
    </span>
  );
}
