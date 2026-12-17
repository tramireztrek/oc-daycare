"use client";

import Link from "next/link";
import { useState } from "react";
import type { Kid, KidParent } from "@/lib/kids";
import { addParentToKid } from "@/lib/kids-session";
import { AppShell } from "@/app/components/layout/app-shell";
import { LinkParentModal } from "@/app/components/kids/link-parent-modal";
import { PlusIcon, SunIcon } from "@/app/components/ui/icons";

type KidProfilePageProps = {
  kid: Kid;
};

export function KidProfilePage({ kid }: KidProfilePageProps) {
  const [isLinkParentModalOpen, setIsLinkParentModalOpen] = useState(false);

  function handleSaveParent(parent: KidParent) {
    addParentToKid(kid.id, parent);
    setIsLinkParentModalOpen(false);
  }

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[820px] px-5 pt-[34px] pb-20 sm:px-10">
        <Link
          href="/kids"
          className="mb-5 flex items-center gap-[7px] text-[14px] font-bold text-ink-subtle"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          Volver a Niños
        </Link>

        <div className="flex flex-col gap-[26px] lg:flex-row lg:items-start">
          <div className="flex min-w-0 flex-1 flex-col gap-[18px]">
            <div className="flex flex-wrap items-center gap-[18px]">
              <div
                className={`flex h-[84px] w-[84px] flex-none items-center justify-center rounded-full font-fredoka text-[34px] font-semibold ${kid.avatarColorClass} ${kid.avatarTextColorClass}`}
              >
                {kid.initial}
              </div>
              <div className="flex-1">
                <h1 className="font-fredoka text-[28px] font-semibold text-ink">
                  {kid.name}
                </h1>
                <p className="mt-[3px] text-[15px] text-ink-subtle">
                  {kid.ageLabel} · {kid.roomLabel}
                </p>
              </div>
              <a
                href="#"
                className="rounded-[12px] border-[1.5px] border-surface-border bg-surface px-4 py-[9px] text-[14px] font-bold text-nav-idle"
              >
                Editar
              </a>
            </div>

            <div className="flex gap-3.5 rounded-[16px] bg-[#FBDAD6] px-[18px] py-4">
              <div className="flex h-10 w-10 flex-none items-center justify-center rounded-[11px] bg-[#F4A8A0]">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
                  <path d="M12 9v4M12 17h.01" />
                </svg>
              </div>
              <div>
                <div className="mb-0.5 text-[15px] font-extrabold text-[#C5413A]">
                  {kid.allergies.title}
                </div>
                <div className="text-[14.5px] leading-[1.5] text-[#B25249]">
                  {kid.allergies.description}
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[16px] border border-surface-border bg-surface">
              <div className="flex justify-between border-b border-divider-soft px-[18px] py-[15px]">
                <span className="text-[14.5px] text-ink-subtle">
                  Fecha de nacimiento
                </span>
                <span className="text-[14.5px] font-extrabold text-ink">
                  {kid.birthDateLabel}
                </span>
              </div>
              <div className="flex justify-between border-b border-divider-soft px-[18px] py-[15px]">
                <span className="text-[14.5px] text-ink-subtle">Sala</span>
                <span className="text-[14.5px] font-extrabold text-ink">
                  {kid.roomLabel}
                </span>
              </div>
              <div className="flex justify-between px-[18px] py-[15px]">
                <span className="text-[14.5px] text-ink-subtle">Ingreso</span>
                <span className="text-[14.5px] font-extrabold text-ink">
                  {kid.admissionLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="flex w-full flex-none flex-col gap-3.5 lg:w-[300px]">
            <a
              href="#"
              className="flex w-full items-center justify-center gap-[9px] rounded-[14px] bg-ink px-[13px] py-[13px] text-[15px] font-extrabold text-white"
            >
              <SunIcon width={18} height={18} stroke="#fff" />
              Resumen del día
            </a>

            <div className="rounded-[16px] border border-surface-border bg-surface px-[18px] py-4">
              <div className="mb-3.5 text-[12.5px] font-extrabold tracking-[0.8px] text-ink-soft">
                PADRES VINCULADOS
              </div>
              <div className="flex flex-col gap-3.5">
                {kid.parents.map((parent) => (
                  <div key={parent.id} className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 flex-none items-center justify-center rounded-full font-fredoka text-[16px] font-semibold text-white ${parent.avatarColorClass}`}
                    >
                      {parent.initial}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[14.5px] font-extrabold text-ink">
                        {parent.name}
                      </div>
                      <div className="text-[12.5px] text-ink-muted">
                        {parent.relationLabel}
                      </div>
                    </div>
                    <span
                      className={`flex-none rounded-full px-[9px] py-1 text-[10.5px] font-extrabold ${
                        parent.status === "active"
                          ? "bg-[#CFEBD8] text-[#3E9B6C]"
                          : "bg-[#F7E7A6] text-[#9A7B1E]"
                      }`}
                    >
                      {parent.statusLabel}
                    </span>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setIsLinkParentModalOpen(true)}
                  className="flex items-center gap-3 pt-2"
                >
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border-[1.5px] border-dashed border-[#D8CBBA] text-[#B0A290]">
                    <PlusIcon width={18} height={18} strokeWidth={2.2} />
                  </span>
                  <span className="text-[14.5px] font-extrabold text-accent-edit">
                    Vincular otro padre
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <LinkParentModal
        isOpen={isLinkParentModalOpen}
        kidName={kid.name}
        existingParentIds={kid.parents.map((parent) => parent.id)}
        onClose={() => setIsLinkParentModalOpen(false)}
        onSave={handleSaveParent}
      />
    </AppShell>
  );
}
