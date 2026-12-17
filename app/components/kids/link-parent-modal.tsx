"use client";

import { useEffect, useState } from "react";
import {
  PARENT_RELATIONSHIPS,
  createParentFromForm,
  getLinkParentFormErrors,
  type KidParent,
  type LinkParentFormErrors,
  type LinkParentFormValues,
  type ParentRelationship,
} from "@/lib/kids";

type LinkParentModalProps = {
  isOpen: boolean;
  kidName: string;
  existingParentIds: string[];
  onClose: () => void;
  onSave: (parent: KidParent) => void;
};

const INITIAL_VALUES: LinkParentFormValues = {
  fullName: "",
  email: "",
  relationship: "Mamá",
};

export function LinkParentModal({
  isOpen,
  kidName,
  existingParentIds,
  onClose,
  onSave,
}: LinkParentModalProps) {
  const [values, setValues] = useState<LinkParentFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<LinkParentFormErrors>({});

  function handleClose() {
    setValues(INITIAL_VALUES);
    setErrors({});
    onClose();
  }

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setValues(INITIAL_VALUES);
        setErrors({});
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

  function handleChange(field: keyof LinkParentFormValues, value: string) {
    setValues((currentValues) => ({ ...currentValues, [field]: value }));
    if (field === "fullName" || field === "email") {
      setErrors((currentErrors) => ({ ...currentErrors, [field]: undefined }));
    }
  }

  function handleBlur(field: "fullName" | "email") {
    const fieldErrors = getLinkParentFormErrors(values);
    setErrors((currentErrors) => ({ ...currentErrors, [field]: fieldErrors[field] }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = getLinkParentFormErrors(values);
    setErrors(nextErrors);

    if (nextErrors.fullName || nextErrors.email || nextErrors.relationship) {
      return;
    }

    onSave(createParentFromForm(values, existingParentIds));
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
        aria-label="Vincular padre"
        className="w-full max-w-[480px] overflow-hidden rounded-[24px] border border-surface-border bg-[#FBF4EC] shadow-[0_20px_50px_-24px_rgba(63,54,46,0.35)]"
      >
        <div className="flex items-center justify-between border-b border-surface-border px-[26px] py-5">
          <div>
            <div className="font-fredoka text-[18px] font-semibold text-ink">Vincular padre</div>
            <div className="text-[13px] text-ink-muted">a {kidName}</div>
          </div>
          <button
            type="button"
            aria-label="Cerrar"
            onClick={handleClose}
            className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-[#F0E6D8] text-ink-subtle"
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
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form className="px-[26px] py-[22px]" onSubmit={handleSubmit} noValidate>
          <div className="mb-5 flex gap-[11px] rounded-[14px] bg-[#E3ECFB] px-4 py-[13px]">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#4E72C8"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mt-px flex-none"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
            <span className="text-[13.5px] leading-[1.45] text-[#3F5694]">
              Le enviaremos un correo con un código para que active su cuenta. Solo verá el feed de {kidName.split(" ")[0] ?? kidName}.
            </span>
          </div>

          <label className="mb-2 block text-[12px] font-extrabold tracking-[0.7px] text-ink-subtle">
            NOMBRE DEL PADRE/MADRE
          </label>
          <input
            value={values.fullName}
            onChange={(event) => handleChange("fullName", event.target.value)}
            onBlur={() => handleBlur("fullName")}
            placeholder="Ej. Diego Fernández"
            className={`w-full rounded-[14px] border-[1.5px] bg-white px-4 py-[13px] text-[15px] text-ink outline-none placeholder:text-[#B6A99B] ${errors.fullName ? "border-[#E28C7E]" : "border-[#EADFD0]"}`}
          />
          {errors.fullName ? (
            <p className="mt-2 mb-[18px] text-[13px] font-semibold text-[#C5413A]">{errors.fullName}</p>
          ) : (
            <div className="mb-[18px]" />
          )}

          <label className="mb-2 block text-[12px] font-extrabold tracking-[0.7px] text-ink-subtle">
            EMAIL
          </label>
          <input
            type="email"
            value={values.email}
            onChange={(event) => handleChange("email", event.target.value)}
            onBlur={() => handleBlur("email")}
            placeholder="correo@ejemplo.com"
            className={`w-full rounded-[14px] border-[1.5px] bg-white px-4 py-[13px] text-[15px] text-ink outline-none placeholder:text-[#B6A99B] ${errors.email ? "border-[#E28C7E]" : "border-[#EADFD0]"}`}
          />
          {errors.email ? (
            <p className="mt-2 mb-[18px] text-[13px] font-semibold text-[#C5413A]">{errors.email}</p>
          ) : (
            <div className="mb-[18px]" />
          )}

          <div className="mb-[10px] text-[12px] font-extrabold tracking-[0.7px] text-ink-subtle">
            PARENTESCO
          </div>
          <div className="mb-5 flex gap-[9px]">
            {PARENT_RELATIONSHIPS.map((relationship) => {
              const isSelected = values.relationship === relationship;
              return (
                <button
                  key={relationship}
                  type="button"
                  onClick={() => handleChange("relationship", relationship as ParentRelationship)}
                  className={`flex-1 rounded-full border-[1.5px] px-3 py-[11px] text-[14px] font-extrabold ${
                    isSelected
                      ? "border-[#9FB8EC] bg-[#CCD8F4] text-[#4E72C8]"
                      : "border-surface-border bg-[#FFFDF9] text-nav-idle"
                  }`}
                >
                  {relationship}
                </button>
              );
            })}
          </div>

          <div className="mb-5 rounded-[16px] border-[1.5px] border-dashed border-[#E6D08A] bg-[#FBF1D6] px-[18px] py-[18px] text-center">
            <div className="mb-2 text-[12px] font-extrabold tracking-[0.7px] text-[#A88526]">
              CÓDIGO DE INVITACIÓN
            </div>
            <div className="font-fredoka text-[34px] font-semibold tracking-[7px] text-[#8A7234]">
              7K4P9
            </div>
            <div className="mt-[6px] text-[13px] text-[#A88526]">Vence en 7 días</div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-[9px] rounded-[14px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] px-4 py-[14px] text-[15.5px] font-extrabold text-white shadow-[0_10px_22px_-8px_rgba(238,129,100,0.7)]"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m22 2-7 20-4-9-9-4z" />
              <path d="M22 2 11 13" />
            </svg>
            Enviar invitación
          </button>
        </form>
      </div>
    </div>
  );
}
