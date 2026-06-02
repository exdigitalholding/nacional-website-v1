import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/sections/Footer";
import BioView from "@/components/sections/BioView";
import { team } from "@/content/sections";

export function generateStaticParams() {
  return team.members.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = team.members.find((m) => m.slug === slug);
  if (!member) return { title: "Time" };
  return {
    title: `${member.name} — ${member.role}`,
    description: member.bio.tagline,
    alternates: { canonical: `/time/${member.slug}` },
    openGraph: {
      title: `${member.name} — ${member.role} · Nacional Software House`,
      description: member.bio.tagline,
      type: "profile",
      url: `/time/${member.slug}`,
    },
  };
}

export default async function MemberPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = team.members.find((m) => m.slug === slug);
  if (!member) notFound();

  return (
    <>
      <Navbar />
      <main className="relative">
        <BioView member={member} />
      </main>
      <Footer />
    </>
  );
}
