import Link from "next/link";
import { SunIcon } from "@/app/components/ui/icons";

export function ActivateAccountPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FBF4EC] px-6 py-10 sm:px-10">
      <div className="w-full max-w-[440px]">
        <div className="mb-[22px] flex h-[58px] w-[58px] items-center justify-center rounded-[18px] bg-[linear-gradient(155deg,#F8C3A8,#F2937A)] text-white shadow-[0_12px_26px_-10px_rgba(238,129,100,0.65)]">
          <SunIcon width={30} height={30} />
        </div>

        <h1 className="m-0 mb-2 font-fredoka text-[32px] font-semibold leading-[1.15] text-ink">
          Bienvenida a OpenDayCare
        </h1>
        <p className="m-0 mb-[26px] text-[15.5px] leading-[1.55] text-ink-subtle">
          Te invitaron a seguir el día de tu hijo. Creá tu contraseña para
          activar la cuenta.
        </p>

        <div className="mb-[22px] flex items-center gap-[14px] rounded-[16px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[14px]">
          <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[#A9D9E8] font-fredoka text-[19px] font-semibold text-[#1F7A93]">
            M
          </div>
          <div>
            <div className="text-[13px] text-ink-subtle">
              Te invitaron a seguir a
            </div>
            <div className="font-fredoka text-[17px] font-semibold text-ink">
              Mateo · Sala Soles
            </div>
          </div>
        </div>

        <form className="flex flex-col">
          <label
            htmlFor="invite-code"
            className="mb-2 text-[12px] font-bold tracking-[0.7px] text-ink-subtle"
          >
            CÓDIGO DE INVITACIÓN
          </label>
          <input
            id="invite-code"
            name="inviteCode"
            type="text"
            defaultValue="7K4P9"
            readOnly
            className="mb-[18px] w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[14px] font-fredoka text-[18px] font-bold tracking-[3px] text-ink"
          />

          <label
            htmlFor="activate-email"
            className="mb-2 text-[12px] font-bold tracking-[0.7px] text-ink-subtle"
          >
            EMAIL
          </label>
          <input
            id="activate-email"
            name="email"
            type="email"
            defaultValue="lucia.fernandez@gmail.com"
            readOnly
            autoComplete="email"
            className="mb-[18px] w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[14px] text-[15px] text-ink"
          />

          <label
            htmlFor="activate-password"
            className="mb-2 text-[12px] font-bold tracking-[0.7px] text-ink-subtle"
          >
            CREAR CONTRASEÑA
          </label>
          <input
            id="activate-password"
            name="password"
            type="password"
            defaultValue="contraseña"
            readOnly
            autoComplete="new-password"
            className="mb-[18px] w-full rounded-[14px] border-[1.5px] border-[#F2A78E] bg-white px-4 py-[14px] text-[15px] text-ink"
          />

          <label className="mb-6 flex cursor-pointer items-start gap-3 rounded-[14px] bg-[#FBF1D6] px-4 py-[14px]">
            <span className="mt-px flex h-6 w-6 flex-none items-center justify-center rounded-[8px] bg-[#5FB97E]">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <input
              type="checkbox"
              defaultChecked
              className="sr-only"
              aria-label="Autorizo a la guardería a tomar y compartir fotos de mi hijo dentro de la app."
            />
            <span className="text-[14px] leading-[1.45] text-[#8A7234]">
              Autorizo a la guardería a tomar y compartir fotos de mi hijo dentro
              de la app.
            </span>
          </label>

          <Link
            href="/"
            className="block w-full rounded-[15px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] px-4 py-[15px] text-center text-[16px] font-extrabold text-white shadow-[0_10px_22px_-8px_rgba(238,129,100,0.7)]"
          >
            Activar mi cuenta
          </Link>
        </form>

        <p className="mt-[22px] text-center text-[14.5px] text-ink-subtle">
          ¿Ya tenés cuenta?{" "}
          <Link href="/login" className="font-extrabold text-accent-edit">
            Iniciar sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
