import { notFound } from "next/navigation";
import { getKidById, getKids } from "@/lib/kids";
import { KidProfilePage } from "@/app/pages/kids/kid-profile-page";

type KidProfileRouteProps = {
  params: Promise<{ childId: string }>;
};

export function generateStaticParams() {
  return getKids().map((kid) => ({ childId: kid.id }));
}

export default async function KidProfileRoute({ params }: KidProfileRouteProps) {
  const { childId } = await params;
  const kid = getKidById(childId);

  if (!kid) {
    notFound();
  }

  return <KidProfilePage kid={kid} />;
}
