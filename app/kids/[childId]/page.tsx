import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getKidById, getKids } from "@/lib/kids";
import { KidProfilePage } from "@/app/pages/kids/kid-profile-page";

type KidProfileRouteProps = {
  params: Promise<{ childId: string }>;
};

export function generateStaticParams() {
  return getKids().map((kid) => ({ childId: kid.id }));
}

async function KidProfileContent({ params }: { params: Promise<{ childId: string }> }) {
  const { childId } = await params;
  const kid = getKidById(childId);

  if (!kid) {
    notFound();
  }

  return <KidProfilePage kid={kid} />;
}

export default function KidProfileRoute({ params }: KidProfileRouteProps) {
  return (
    <Suspense>
      <KidProfileContent params={params} />
    </Suspense>
  );
}
