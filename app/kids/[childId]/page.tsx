import { Suspense } from "react";
import { getKids } from "@/lib/kids";
import { KidProfileRoutePage } from "@/app/pages/kids/kid-profile-route-page";

type KidProfileRouteProps = {
  params: Promise<{ childId: string }>;
};

export function generateStaticParams() {
  return getKids().map((kid) => ({ childId: kid.id }));
}

async function KidProfileContent({ params }: { params: Promise<{ childId: string }> }) {
  const { childId } = await params;
  return <KidProfileRoutePage childId={childId} />;
}

export default function KidProfileRoute({ params }: KidProfileRouteProps) {
  return (
    <Suspense>
      <KidProfileContent params={params} />
    </Suspense>
  );
}
