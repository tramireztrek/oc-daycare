import { posts } from "@/lib/posts";
import { AppShell } from "@/app/components/layout/app-shell";
import { FeedComposerPrompt } from "./feed-composer-prompt";
import { FeedHeader } from "./feed-header";
import { PostList } from "./post-list";

export function FeedPage() {
  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[760px] px-10 pt-[34px] pb-20">
        <FeedHeader />
        <FeedComposerPrompt />
        <PostList posts={posts} />
      </div>
    </AppShell>
  );
}
