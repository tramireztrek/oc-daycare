import { CameraIcon } from "@/app/components/ui/icons";

export function FeedComposerPrompt() {
  return (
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
        <CameraIcon />
      </span>
    </a>
  );
}
