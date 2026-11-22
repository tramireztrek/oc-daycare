import Link from "next/link";
import type { Kid, KidListBadge } from "@/lib/kids";
import { ChevronRightIcon } from "@/app/components/ui/icons";

type KidCardProps = {
  kid: Kid;
};

const badgeStyles: Record<KidListBadge, string> = {
  peanut: "bg-[#FBD8CC] text-[#D9684A]",
  lactose: "bg-[#FBD8CC] text-[#D9684A]",
  link: "bg-[#F9D2DE] text-[#C56486]",
};

const badgeLabels: Record<KidListBadge, string> = {
  peanut: "MANÍ",
  lactose: "LACTOSA",
  link: "VINCULAR",
};

export function KidCard({ kid }: KidCardProps) {
  return (
    <Link
      href={`/kids/${kid.id}`}
      className="group flex min-w-0 items-center gap-3.5 rounded-[18px] border border-surface-border bg-surface p-4 shadow-[0_4px_14px_-12px_rgba(120,90,60,0.5)] transition duration-150 hover:-translate-y-0.5 hover:border-[#F2A78E]"
    >
      <div
        className={`flex h-12 w-12 flex-none items-center justify-center rounded-full font-fredoka text-[19px] font-semibold ${kid.avatarColorClass} ${kid.avatarTextColorClass}`}
      >
        {kid.initial}
      </div>
      <div className="min-w-0 flex-1">
        <div className="font-fredoka text-[16px] font-semibold text-ink">
          {kid.name}
        </div>
        <div className="text-[13px] text-ink-muted">
          {kid.ageLabel} · {kid.linkedParentsLabel}
        </div>
      </div>
      {kid.listBadge ? (
        <span
          className={`flex-none rounded-full px-[9px] py-[5px] text-[11px] font-extrabold ${badgeStyles[kid.listBadge]}`}
        >
          {badgeLabels[kid.listBadge]}
        </span>
      ) : (
        <ChevronRightIcon className="flex-none text-[#CBB89F]" />
      )}
    </Link>
  );
}
