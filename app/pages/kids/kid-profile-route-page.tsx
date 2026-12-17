"use client";

import Link from "next/link";
import { getKidById } from "@/lib/kids";
import { useSessionKidOverride, useSessionKids } from "@/lib/kids-session";
import { AppShell } from "@/app/components/layout/app-shell";
import { KidProfilePage } from "@/app/pages/kids/kid-profile-page";

type KidProfileRoutePageProps = {
  childId: string;
};

export function KidProfileRoutePage({ childId }: KidProfileRoutePageProps) {
  const sessionKids = useSessionKids();
  const sessionKidOverride = useSessionKidOverride(childId);
  const kid =
    sessionKidOverride ?? sessionKids.find((item) => item.id === childId) ?? getKidById(childId);

  if (!kid) {
    return (
      <AppShell>
        <div className="mx-auto w-full max-w-[820px] px-5 pt-[34px] pb-20 sm:px-10">
          <Link href="/kids" className="text-[14px] font-bold text-ink-subtle">
            Volver a Niños
          </Link>
          <h1 className="mt-5 font-fredoka text-[28px] font-semibold text-ink">
            Niño no encontrado
          </h1>
        </div>
      </AppShell>
    );
  }

  return <KidProfilePage kid={kid} />;
}
