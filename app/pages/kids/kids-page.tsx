import { getKids } from "@/lib/kids";
import { AppShell } from "@/app/components/layout/app-shell";
import { KidCard } from "@/app/components/kids/kid-card";
import { PlusIcon, SearchIcon } from "@/app/components/ui/icons";

export function KidsPage() {
  const kids = getKids();

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[880px] px-10 pt-[34px] pb-20">
        <div className="mb-[22px] flex items-end justify-between gap-4">
          <div>
            <div className="mb-1 text-[12.5px] font-extrabold tracking-[0.8px] text-accent-strong">
              GESTIÓN
            </div>
            <h1 className="font-fredoka text-[30px] font-semibold text-ink">
              Niños
            </h1>
          </div>
          <a
            href="#"
            className="flex items-center gap-2 rounded-[14px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] px-[18px] py-[11px] text-[14.5px] font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(238,129,100,0.7)]"
          >
            <PlusIcon stroke="#fff" />
            Agregar niño
          </a>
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
          <span className="text-[13px] text-ink-muted">8 niños</span>
          <span className="h-px flex-1 bg-divider" />
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          {kids.map((kid) => (
            <KidCard key={kid.id} kid={kid} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
