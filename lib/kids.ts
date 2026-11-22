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
