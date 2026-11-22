import { notFound } from "next/navigation";
import { getKidById } from "@/lib/kids";
import { KidProfilePage } from "@/app/pages/kids/kid-profile-page";

type KidProfileRouteProps = {
  params: Promise<{ childId: string }>;
};

export default async function KidProfileRoute({ params }: KidProfileRouteProps) {
  const { childId } = await params;
  const kid = getKidById(childId);

  if (!kid) {
    notFound();
  }

  return <KidProfilePage kid={kid} />;
}
