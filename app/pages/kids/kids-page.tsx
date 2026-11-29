"use client";

import { useState } from "react";
import { getKids, type Kid } from "@/lib/kids";
import { addSessionKid, useSessionKids } from "@/lib/kids-session";
import { AppShell } from "@/app/components/layout/app-shell";
import { AddKidModal } from "@/app/components/kids/add-kid-modal";
import { KidCard } from "@/app/components/kids/kid-card";
import { PlusIcon, SearchIcon } from "@/app/components/ui/icons";

export function KidsPage() {
  const sessionKids = useSessionKids();
  const [isAddKidModalOpen, setIsAddKidModalOpen] = useState(false);
  const kids = [...getKids(), ...sessionKids];

  function handleCloseAddKidModal() {
    setIsAddKidModalOpen(false);
  }

  function handleAddKid(kid: Kid) {
    addSessionKid(kid);
    setIsAddKidModalOpen(false);
  }

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[880px] px-5 pt-[34px] pb-20 sm:px-10">
        <div className="mb-[22px] flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-1 text-[12.5px] font-extrabold tracking-[0.8px] text-accent-strong">
              GESTIÓN
            </div>
            <h1 className="font-fredoka text-[30px] font-semibold text-ink">
              Niños
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setIsAddKidModalOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-[14px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] px-[18px] py-[11px] text-[14.5px] font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(238,129,100,0.7)] sm:w-auto"
          >
            <PlusIcon stroke="#fff" />
            Agregar niño
          </button>
        </div>

        <div className="mb-[22px] flex items-center gap-[11px] rounded-[14px] border border-surface-border bg-surface px-4 py-3">
          <SearchIcon className="text-[#B0A290]" />
          <input
            placeholder="Buscar niño…"
            className="flex-1 border-none bg-transparent text-[15px] text-ink outline-none placeholder:text-[#B6A99B]"
          />
        </div>

        <div className="mb-3.5 flex items-center gap-3">
          <span className="text-[12.5px] font-extrabold tracking-[0.8px] text-ink">
            SALA SOLES
          </span>
          <span className="text-[13px] text-ink-muted">{kids.length} niños</span>
          <span className="h-px flex-1 bg-divider" />
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {kids.map((kid) => (
            <KidCard key={kid.id} kid={kid} />
          ))}
        </div>
      </div>
      <AddKidModal
        isOpen={isAddKidModalOpen}
        onClose={handleCloseAddKidModal}
        onSave={handleAddKid}
        existingIds={kids.map((kid) => kid.id)}
      />
    </AppShell>
  );
}
