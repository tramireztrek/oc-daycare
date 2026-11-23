import Link from "next/link";
import { SunIcon } from "@/app/components/ui/icons";

export function LoginPage() {
  return (
    <div className="grid min-h-screen bg-[#FBF4EC] lg:grid-cols-[1.05fr_1fr]">
      <section className="relative hidden overflow-hidden bg-[linear-gradient(155deg,#F6A98E_0%,#F2937A_45%,#EC7E62_100%)] px-[60px] py-14 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-[120px] -top-[140px] h-[420px] w-[420px] rounded-full bg-white/12" />
        <div className="absolute -bottom-[110px] -left-20 h-[300px] w-[300px] rounded-full bg-white/10" />
        <div className="relative flex items-center gap-[13px]">
          <div className="flex h-[46px] w-[46px] items-center justify-center rounded-[14px] bg-white/22">
            <SunIcon width={26} height={26} />
          </div>
          <span className="font-fredoka text-[21px] font-semibold tracking-[0.5px]">
            OpenDayCare
          </span>
        </div>
        <div className="relative">
          <h1 className="mb-[18px] font-fredoka text-[42px] font-semibold leading-[1.12]">
            El día de cada niño,
            <br />
            compartido con su familia.
          </h1>
          <p className="m-0 max-w-[430px] text-[17px] leading-[1.6] text-white/92">
            Publicá momentos, gestioná las salas y mantené a las familias cerca,
            desde un solo lugar.
          </p>
        </div>
        <div className="relative text-[14px] text-white/90">🌿 Guardería Sala Soles</div>
      </section>

      <section className="flex items-center justify-center px-6 py-10 sm:px-10">
        <div className="w-full max-w-[392px]">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[13px] bg-[linear-gradient(155deg,#F8C3A8,#F2937A)] text-white">
              <SunIcon width={24} height={24} />
            </div>
            <span className="font-fredoka text-[20px] font-semibold text-ink">
              OpenDayCare
            </span>
          </div>

          <h2 className="m-0 mb-1.5 font-fredoka text-[30px] font-semibold text-ink">
            Iniciar sesión
          </h2>
          <p className="m-0 mb-7 text-[15px] text-ink-subtle">
            Ingresá para ver el día de hoy.
          </p>

          <form className="flex flex-col">
            <label
              htmlFor="login-email"
              className="mb-2 text-[12px] font-bold tracking-[0.7px] text-ink-subtle"
            >
              EMAIL
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="tu@email.com"
              className="mb-[18px] w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[14px] text-[15px] text-ink placeholder:text-[#B6A99B]"
            />

            <label
              htmlFor="login-password"
              className="mb-2 text-[12px] font-bold tracking-[0.7px] text-ink-subtle"
            >
              CONTRASEÑA
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              className="mb-2.5 w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[14px] text-[15px] text-ink placeholder:text-[#B6A99B]"
            />

            <div className="mb-5 text-right">
              <a
                href="#"
                className="text-[13.5px] font-bold text-accent-edit"
              >
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            <Link
              href="/"
              className="block w-full rounded-[15px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] px-4 py-[15px] text-center text-[16px] font-extrabold text-white shadow-[0_10px_22px_-8px_rgba(238,129,100,0.7)]"
            >
              Iniciar sesión
            </Link>
          </form>

          <p className="mt-6 text-center text-[14.5px] text-ink-subtle">
            ¿Te invitó la guardería?{" "}
            <Link href="/activate-account" className="font-extrabold text-accent-edit">
              Activá tu cuenta
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
