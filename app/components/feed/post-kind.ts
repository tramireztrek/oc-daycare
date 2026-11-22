import type { PostKind } from "@/lib/posts";

export const postKindLabels: Record<PostKind, string> = {
  achievement: "LOGRO",
  activity: "ACTIVIDAD",
  announcement: "ANUNCIO",
};

export const postKindBadgeStyles: Record<PostKind, string> = {
  achievement: "bg-achievement-bg text-achievement-ink",
  activity: "bg-activity-bg text-activity-ink",
  announcement: "bg-announcement-bg text-announcement-ink",
};

export const postKindAvatarStyles: Record<PostKind, string> = {
  achievement: "bg-avatar-activity-bg text-avatar-activity-ink",
  activity: "bg-avatar-activity-bg text-avatar-activity-ink",
  announcement: "bg-announcement-bg text-announcement-ink",
};
