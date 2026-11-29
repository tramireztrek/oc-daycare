"use client";

import { useEffect, useState } from "react";
import {
  KID_ROOMS,
  createKidFromForm,
  getAddKidFormErrors,
  type AddKidFormErrors,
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

const REQUIRED_FIELDS: Array<keyof AddKidFormErrors> = [
  "fullName",
  "birthDate",
  "room",
];

export function AddKidModal({
  isOpen,
  onClose,
  onSave,
  existingIds,
}: AddKidModalProps) {
  const [values, setValues] = useState<AddKidFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<AddKidFormErrors>({});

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
    setErrors({});
    onClose();
  }

  function validateField(field: keyof AddKidFormErrors, nextValues: AddKidFormValues) {
    const fieldErrors = getAddKidFormErrors(nextValues);
    setErrors((currentErrors) => ({ ...currentErrors, [field]: fieldErrors[field] }));
  }

  function handleChange(field: keyof AddKidFormValues, value: string) {
    setValues((currentValues) => {
      const nextValues = { ...currentValues, [field]: value };
      if (field === "fullName" || field === "birthDate" || field === "room") {
        setErrors((currentErrors) => ({ ...currentErrors, [field]: undefined }));
      }
      return nextValues;
    });
  }

  function handleBlur(
    field: keyof AddKidFormErrors,
    event: React.FocusEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const currentValues = { ...values, [field]: event.target.value };
    validateField(field, currentValues);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = getAddKidFormErrors(values);
    setErrors(nextErrors);

    if (REQUIRED_FIELDS.some((field) => nextErrors[field])) {
      return;
    }

    const kid = createKidFromForm(values, existingIds);
    onSave(kid);
    setValues(INITIAL_VALUES);
    setErrors({});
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
            onBlur={(event) => handleBlur("fullName", event)}
            placeholder="Ej. Martina López"
            className={`w-full rounded-[14px] border-[1.5px] bg-white px-4 py-[13px] text-[15px] text-ink outline-none placeholder:text-[#B6A99B] ${errors.fullName ? "border-[#E28C7E]" : "border-[#EADFD0]"}`}
          />
          {errors.fullName ? (
            <p className="mt-2 mb-[18px] text-[13px] font-semibold text-[#C5413A]">{errors.fullName}</p>
          ) : (
            <div className="mb-[18px]" />
          )}

          <div className="mb-[18px] flex flex-col gap-[14px] sm:flex-row">
            <div className="flex-1">
              <label className="mb-2 block text-[12px] font-extrabold tracking-[0.7px] text-ink-subtle">
                FECHA DE NACIMIENTO
              </label>
              <input
                value={values.birthDate}
                onChange={(event) => handleChange("birthDate", event.target.value)}
                onBlur={(event) => handleBlur("birthDate", event)}
                placeholder="dd/mm/aaaa"
                inputMode="numeric"
                className={`w-full rounded-[14px] border-[1.5px] bg-white px-4 py-[13px] text-[15px] text-ink outline-none placeholder:text-[#B6A99B] ${errors.birthDate ? "border-[#E28C7E]" : "border-[#EADFD0]"}`}
              />
              {errors.birthDate ? (
                <p className="mt-2 text-[13px] font-semibold text-[#C5413A]">{errors.birthDate}</p>
              ) : null}
            </div>
            <div className="flex-1">
              <label className="mb-2 block text-[12px] font-extrabold tracking-[0.7px] text-ink-subtle">
                SALA
              </label>
              <div className="relative">
                <select
                  value={values.room}
                  onChange={(event) => handleChange("room", event.target.value)}
                  onBlur={(event) => handleBlur("room", event)}
                  className={`w-full appearance-none rounded-[14px] border-[1.5px] bg-white px-4 py-[13px] pr-10 text-[15px] font-bold outline-none ${values.room ? "text-ink" : "text-[#B6A99B]"} ${errors.room ? "border-[#E28C7E]" : "border-[#EADFD0]"}`}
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
              {errors.room ? (
                <p className="mt-2 text-[13px] font-semibold text-[#C5413A]">{errors.room}</p>
              ) : null}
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
