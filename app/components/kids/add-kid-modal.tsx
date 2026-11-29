"use client";

import { useEffect, useState } from "react";
import {
  KID_ROOMS,
  type AddKidFormValues,
  type Kid,
} from "@/lib/kids";

type AddKidModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (kid: Kid) => void;
  existingIds: string[];
};

const INITIAL_VALUES: AddKidFormValues = {
  fullName: "",
  birthDate: "",
  room: "",
  allergies: "",
  medicalNotes: "",
};

export function AddKidModal({
  isOpen,
  onClose,
  onSave,
  existingIds,
}: AddKidModalProps) {
  const [values, setValues] = useState<AddKidFormValues>(INITIAL_VALUES);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  function handleClose() {
    setValues(INITIAL_VALUES);
    onClose();
  }

  function handleChange(
    field: keyof AddKidFormValues,
    value: string,
  ) {
    setValues((currentValues) => ({ ...currentValues, [field]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void onSave;
    void existingIds;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/20 px-4 py-10"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Agregar niño"
        className="w-full max-w-[520px] overflow-hidden rounded-[24px] border border-surface-border bg-[#FBF4EC] shadow-[0_20px_50px_-24px_rgba(63,54,46,0.35)]"
      >
        <div className="flex items-center justify-between border-b border-surface-border px-[26px] py-5">
          <button
            type="button"
            onClick={handleClose}
            className="text-[15px] font-bold text-ink-subtle"
          >
            Cancelar
          </button>
          <span className="font-fredoka text-[18px] font-semibold text-ink">
            Agregar niño
          </span>
          <button
            type="submit"
            form="add-kid-form"
            className="text-[15px] font-extrabold text-accent-strong"
          >
            Guardar
          </button>
        </div>

        <form id="add-kid-form" className="px-[26px] py-6" onSubmit={handleSubmit}>
          <label className="mb-2 block text-[12px] font-extrabold tracking-[0.7px] text-ink-subtle">
            NOMBRE COMPLETO
          </label>
          <input
            value={values.fullName}
            onChange={(event) => handleChange("fullName", event.target.value)}
            placeholder="Ej. Martina López"
            className="mb-[18px] w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[13px] text-[15px] text-ink outline-none placeholder:text-[#B6A99B]"
          />

          <div className="mb-[18px] flex flex-col gap-[14px] sm:flex-row">
            <div className="flex-1">
              <label className="mb-2 block text-[12px] font-extrabold tracking-[0.7px] text-ink-subtle">
                FECHA DE NACIMIENTO
              </label>
              <input
                value={values.birthDate}
                onChange={(event) => handleChange("birthDate", event.target.value)}
                placeholder="dd/mm/aaaa"
                className="w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[13px] text-[15px] text-ink outline-none placeholder:text-[#B6A99B]"
              />
            </div>
            <div className="flex-1">
              <label className="mb-2 block text-[12px] font-extrabold tracking-[0.7px] text-ink-subtle">
                SALA
              </label>
              <div className="relative">
                <select
                  value={values.room}
                  onChange={(event) => handleChange("room", event.target.value)}
                  className="w-full appearance-none rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[13px] pr-10 text-[15px] font-bold text-ink outline-none"
                >
                  <option value="" disabled>
                    Seleccionar sala
                  </option>
                  {KID_ROOMS.map((room) => (
                    <option key={room} value={room}>
                      {room}
                    </option>
                  ))}
                </select>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#B0A290"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </div>
          </div>

          <label className="mb-2 block text-[12px] font-extrabold tracking-[0.7px] text-ink-subtle">
            ALERGIAS (ETIQUETAS)
          </label>
          <input
            value={values.allergies}
            onChange={(event) => handleChange("allergies", event.target.value)}
            placeholder="Ej. Maní, Lactosa"
            className="mb-[18px] w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[13px] text-[15px] text-ink outline-none placeholder:text-[#B6A99B]"
          />

          <label className="mb-2 block text-[12px] font-extrabold tracking-[0.7px] text-ink-subtle">
            NOTAS MÉDICAS
          </label>
          <textarea
            value={values.medicalNotes}
            onChange={(event) => handleChange("medicalNotes", event.target.value)}
            placeholder="Indicaciones, medicación, contactos…"
            className="min-h-[90px] w-full resize-y rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[13px] text-[15px] leading-[1.5] text-ink outline-none placeholder:text-[#B6A99B]"
          />
        </form>
      </div>
    </div>
  );
}
