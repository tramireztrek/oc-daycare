export type PostKind = "achievement" | "activity" | "announcement";

export type Post = {
  id: string;
  kind: PostKind;
  author: { name: string; initial?: string; icon?: "megaphone" };
  time: string;
  audience: string;
  body: string;
  photo?: { alt: string };
  likes: number;
  comments: number;
};

export const posts: Post[] = [
  {
    id: "post-1",
    kind: "achievement",
    author: { name: "Mateo", initial: "M" },
    time: "14:20",
    audience: "Para: familia de Mateo",
    body: "¡Usó el orinal solito por primera vez! Estaba feliz de contárselo a todos. Un gran paso.",
    likes: 3,
    comments: 1,
  },
  {
    id: "post-2",
    kind: "activity",
    author: { name: "Mateo", initial: "M" },
    time: "09:40",
    audience: "Para: familia de Mateo",
    body: "Pintamos con témperas esta mañana. Mateo eligió el azul para todo y se concentró un montón mezclando colores.",
    photo: { alt: "Foto · pintando con témperas" },
    likes: 5,
    comments: 2,
  },
  {
    id: "post-3",
    kind: "announcement",
    author: { name: "Anuncio general", icon: "megaphone" },
    time: "07:50",
    audience: "Para: toda la sala",
    body: "El viernes salimos al parque por la mañana. Recuerden mandar gorra y una botellita de agua.",
    likes: 8,
    comments: 0,
  },
];
