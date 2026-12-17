export type KidListBadge = "peanut" | "lactose" | "link";

export type KidParentStatus = "active" | "pending";

export type KidParent = {
  id: string;
  name: string;
  relationLabel: string;
  initial: string;
  avatarColorClass: string;
  status: KidParentStatus;
  statusLabel: string;
};

export type Kid = {
  id: string;
  name: string;
  initial: string;
  ageLabel: string;
  roomLabel: string;
  birthDateLabel: string;
  admissionLabel: string;
  linkedParentsLabel: string;
  listBadge?: KidListBadge;
  avatarColorClass: string;
  avatarTextColorClass: string;
  allergies: { title: string; description: string };
  parents: KidParent[];
};

export const KID_ROOMS = ["Soles", "Lunas", "Estrellas"] as const;

export type KidRoom = (typeof KID_ROOMS)[number];

export const PARENT_RELATIONSHIPS = ["Mamá", "Papá", "Tutor/a"] as const;

export type ParentRelationship = (typeof PARENT_RELATIONSHIPS)[number];

export type AddKidFormValues = {
  fullName: string;
  birthDate: string;
  room: "" | KidRoom;
  allergies: string;
  medicalNotes: string;
};

export type AddKidFormErrors = Partial<
  Record<"fullName" | "birthDate" | "room", string>
>;

export type LinkParentFormValues = {
  fullName: string;
  email: string;
  relationship: ParentRelationship;
};

export type LinkParentFormErrors = Partial<
  Record<"fullName" | "email" | "relationship", string>
>;

const MONTH_LABELS = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
] as const;

const DEFAULT_KID_AVATAR = {
  avatarColorClass: "bg-[#DCECC8]",
  avatarTextColorClass: "text-[#5E8B4A]",
};

export const KIDS: Kid[] = [
  {
    id: "mateo-fernandez",
    name: "Mateo Fernández",
    initial: "M",
    ageLabel: "3 años",
    roomLabel: "Sala Soles",
    birthDateLabel: "12 mar 2022",
    admissionLabel: "feb 2025",
    linkedParentsLabel: "2 padres vinculados",
    listBadge: "peanut",
    avatarColorClass: "bg-[#A9D9E8]",
    avatarTextColorClass: "text-[#1F7A93]",
    allergies: {
      title: "Alergias y notas",
      description:
        "Alergia al maní. Evitar frutos secos. Lleva inhalador en la mochila.",
    },
    parents: [
      {
        id: "lucia-fernandez",
        name: "Lucía Fernández",
        relationLabel: "Mamá · activa",
        initial: "L",
        avatarColorClass: "bg-[#C9B6E8]",
        status: "active",
        statusLabel: "ACTIVA",
      },
      {
        id: "diego-fernandez",
        name: "Diego Fernández",
        relationLabel: "Papá · invitación enviada",
        initial: "D",
        avatarColorClass: "bg-[#A9C7E8]",
        status: "pending",
        statusLabel: "PENDIENTE",
      },
    ],
  },
  {
    id: "sofia-mendez",
    name: "Sofía Méndez",
    initial: "S",
    ageLabel: "2 años",
    roomLabel: "Sala Soles",
    birthDateLabel: "08 jul 2023",
    admissionLabel: "mar 2025",
    linkedParentsLabel: "1 padre vinculado",
    avatarColorClass: "bg-[#F4B8CC]",
    avatarTextColorClass: "text-[#C44A7A]",
    allergies: {
      title: "Alergias y notas",
      description: "Sin alergias ni notas registradas.",
    },
    parents: [
      {
        id: "carolina-mendez",
        name: "Carolina Méndez",
        relationLabel: "Mamá · activa",
        initial: "C",
        avatarColorClass: "bg-[#F4B8CC]",
        status: "active",
        statusLabel: "ACTIVA",
      },
    ],
  },
  {
    id: "benjamin-ruiz",
    name: "Benjamín Ruiz",
    initial: "B",
    ageLabel: "3 años",
    roomLabel: "Sala Soles",
    birthDateLabel: "21 ene 2023",
    admissionLabel: "feb 2025",
    linkedParentsLabel: "2 padres vinculados",
    avatarColorClass: "bg-[#B9DEC4]",
    avatarTextColorClass: "text-[#3E8B62]",
    allergies: {
      title: "Alergias y notas",
      description: "Sin alergias ni notas registradas.",
    },
    parents: [
      {
        id: "martin-ruiz",
        name: "Martín Ruiz",
        relationLabel: "Papá · activo",
        initial: "M",
        avatarColorClass: "bg-[#B9DEC4]",
        status: "active",
        statusLabel: "ACTIVA",
      },
      {
        id: "paula-ruiz",
        name: "Paula Ruiz",
        relationLabel: "Mamá · activa",
        initial: "P",
        avatarColorClass: "bg-[#C9B6E8]",
        status: "active",
        statusLabel: "ACTIVA",
      },
    ],
  },
  {
    id: "valentina-soto",
    name: "Valentina Soto",
    initial: "V",
    ageLabel: "2 años",
    roomLabel: "Sala Soles",
    birthDateLabel: "03 nov 2023",
    admissionLabel: "abr 2025",
    linkedParentsLabel: "sin padres vinculados",
    listBadge: "link",
    avatarColorClass: "bg-[#F4DC8E]",
    avatarTextColorClass: "text-[#9A7B1E]",
    allergies: {
      title: "Alergias y notas",
      description: "Sin alergias ni notas registradas.",
    },
    parents: [],
  },
  {
    id: "tomas-diaz",
    name: "Tomás Díaz",
    initial: "T",
    ageLabel: "3 años",
    roomLabel: "Sala Soles",
    birthDateLabel: "15 may 2022",
    admissionLabel: "feb 2025",
    linkedParentsLabel: "1 padre vinculado",
    listBadge: "lactose",
    avatarColorClass: "bg-[#C9B6E8]",
    avatarTextColorClass: "text-[#7B5FC0]",
    allergies: {
      title: "Alergias y notas",
      description: "Intolerancia a la lactosa. Ofrecer alternativas sin lácteos.",
    },
    parents: [
      {
        id: "julieta-diaz",
        name: "Julieta Díaz",
        relationLabel: "Mamá · activa",
        initial: "J",
        avatarColorClass: "bg-[#F4DC8E]",
        status: "active",
        statusLabel: "ACTIVA",
      },
    ],
  },
  {
    id: "emma-castro",
    name: "Emma Castro",
    initial: "E",
    ageLabel: "2 años",
    roomLabel: "Sala Soles",
    birthDateLabel: "27 sep 2023",
    admissionLabel: "mar 2025",
    linkedParentsLabel: "1 padre vinculado",
    avatarColorClass: "bg-[#F4B8CC]",
    avatarTextColorClass: "text-[#C44A7A]",
    allergies: {
      title: "Alergias y notas",
      description: "Sin alergias ni notas registradas.",
    },
    parents: [
      {
        id: "rocio-castro",
        name: "Rocío Castro",
        relationLabel: "Mamá · activa",
        initial: "R",
        avatarColorClass: "bg-[#A9D9E8]",
        status: "active",
        statusLabel: "ACTIVA",
      },
    ],
  },
  {
    id: "lucas-romero",
    name: "Lucas Romero",
    initial: "L",
    ageLabel: "3 años",
    roomLabel: "Sala Soles",
    birthDateLabel: "02 abr 2023",
    admissionLabel: "feb 2025",
    linkedParentsLabel: "1 padre vinculado",
    avatarColorClass: "bg-[#A9D9E8]",
    avatarTextColorClass: "text-[#1F7A93]",
    allergies: {
      title: "Alergias y notas",
      description: "Sin alergias ni notas registradas.",
    },
    parents: [
      {
        id: "nicolas-romero",
        name: "Nicolás Romero",
        relationLabel: "Papá · activo",
        initial: "N",
        avatarColorClass: "bg-[#B9DEC4]",
        status: "active",
        statusLabel: "ACTIVA",
      },
    ],
  },
  {
    id: "olivia-vega",
    name: "Olivia Vega",
    initial: "O",
    ageLabel: "2 años",
    roomLabel: "Sala Soles",
    birthDateLabel: "19 ago 2023",
    admissionLabel: "mar 2025",
    linkedParentsLabel: "1 padre vinculado",
    avatarColorClass: "bg-[#B9DEC4]",
    avatarTextColorClass: "text-[#3E8B62]",
    allergies: {
      title: "Alergias y notas",
      description: "Sin alergias ni notas registradas.",
    },
    parents: [
      {
        id: "florencia-vega",
        name: "Florencia Vega",
        relationLabel: "Mamá · activa",
        initial: "F",
        avatarColorClass: "bg-[#C9B6E8]",
        status: "active",
        statusLabel: "ACTIVA",
      },
    ],
  },
];

export function getKids(): Kid[] {
  return KIDS;
}

export function getKidById(childId: string): Kid | undefined {
  return KIDS.find((kid) => kid.id === childId);
}

export function createKidId(fullName: string, existingIds: string[]): string {
  const normalized = fullName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  const baseId = normalized || "nuevo-nino";
  if (!existingIds.includes(baseId)) {
    return baseId;
  }

  let suffix = 2;
  let candidate = `${baseId}-${suffix}`;
  while (existingIds.includes(candidate)) {
    suffix += 1;
    candidate = `${baseId}-${suffix}`;
  }
  return candidate;
}

export function parseBirthDate(birthDate: string): Date | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(birthDate);
  if (!match) {
    return null;
  }

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

export function isBirthDateInFuture(date: Date, today: Date = new Date()): boolean {
  const current = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const birth = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return birth.getTime() > current.getTime();
}

export function formatBirthDateLabel(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = MONTH_LABELS[date.getMonth()];
  return `${day} ${month} ${date.getFullYear()}`;
}

export function formatAdmissionLabel(date: Date = new Date()): string {
  return `${MONTH_LABELS[date.getMonth()]} ${date.getFullYear()}`;
}

export function calculateAgeLabel(birthDate: Date, today: Date = new Date()): string {
  let years = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  const dayDiff = today.getDate() - birthDate.getDate();
  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    years -= 1;
  }
  const safeYears = Math.max(0, years);
  return `${safeYears} ${safeYears === 1 ? "año" : "años"}`;
}

export function getBirthDateValidationError(
  birthDate: string,
  today: Date = new Date(),
): string | null {
  if (!birthDate.trim()) {
    return "Ingresá la fecha de nacimiento.";
  }

  const parsed = parseBirthDate(birthDate);
  if (!parsed) {
    return "Ingresá una fecha válida en formato dd/mm/aaaa.";
  }

  if (isBirthDateInFuture(parsed, today)) {
    return "La fecha de nacimiento no puede ser futura.";
  }

  return null;
}

export function getAddKidFormErrors(
  values: AddKidFormValues,
  today: Date = new Date(),
): AddKidFormErrors {
  const errors: AddKidFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Ingresá el nombre completo.";
  }

  const birthDateError = getBirthDateValidationError(values.birthDate, today);
  if (birthDateError) {
    errors.birthDate = birthDateError;
  }

  if (!values.room) {
    errors.room = "Seleccioná una sala.";
  }

  return errors;
}

export function createKidFromForm(
  values: AddKidFormValues,
  existingIds: string[],
  today: Date = new Date(),
): Kid {
  const birthDate = parseBirthDate(values.birthDate);
  if (!birthDate) {
    throw new Error("Invalid birth date");
  }

  const fullName = values.fullName.trim();
  const allergies = values.allergies.trim();
  const medicalNotes = values.medicalNotes.trim();
  const details = [allergies, medicalNotes].filter(Boolean).join(". ");

  return {
    id: createKidId(fullName, existingIds),
    name: fullName,
    initial: fullName.charAt(0).toUpperCase() || "N",
    ageLabel: calculateAgeLabel(birthDate, today),
    roomLabel: `Sala ${values.room}`,
    birthDateLabel: formatBirthDateLabel(birthDate),
    admissionLabel: formatAdmissionLabel(today),
    linkedParentsLabel: "sin padres vinculados",
    avatarColorClass: DEFAULT_KID_AVATAR.avatarColorClass,
    avatarTextColorClass: DEFAULT_KID_AVATAR.avatarTextColorClass,
    allergies: {
      title: "Alergias y notas",
      description: details ? `${details}.`.replace(/\.\.+$/, ".") : "Sin alergias ni notas registradas.",
    },
    parents: [],
  };
}

const DEFAULT_PARENT_AVATAR_COLOR_CLASS = "bg-[#A9C7E8]";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function createParentId(fullName: string, existingIds: string[]): string {
  const baseId = createKidId(fullName, existingIds);
  return baseId === "nuevo-nino" ? createKidId("nuevo-padre", existingIds) : baseId;
}

export function getLinkParentFormErrors(
  values: LinkParentFormValues,
): LinkParentFormErrors {
  const errors: LinkParentFormErrors = {};
  const fullName = values.fullName.trim();
  const email = values.email.trim();

  if (!fullName) {
    errors.fullName = "Ingresá el nombre.";
  }

  if (!email) {
    errors.email = "Ingresá el email.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Ingresá un email válido.";
  }

  if (!PARENT_RELATIONSHIPS.includes(values.relationship)) {
    errors.relationship = "Seleccioná un parentesco.";
  }

  return errors;
}

export function createParentFromForm(
  values: LinkParentFormValues,
  existingIds: string[],
): KidParent {
  const fullName = values.fullName.trim();

  return {
    id: createParentId(fullName, existingIds),
    name: fullName,
    relationLabel: `${values.relationship} · invitación enviada`,
    initial: fullName.charAt(0).toUpperCase() || "P",
    avatarColorClass: DEFAULT_PARENT_AVATAR_COLOR_CLASS,
    status: "pending",
    statusLabel: "PENDIENTE",
  };
}
