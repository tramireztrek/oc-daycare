import type { Post } from "@/lib/posts";
import { SectionLabel } from "@/app/components/ui/section-label";
import { PostCard } from "@/app/components/feed/post-card";

type PostListProps = {
  posts: Post[];
};

export function PostList({ posts }: PostListProps) {
  return (
    <>
      <SectionLabel label="PUBLICADO HOY" />
      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </>
  );
}
