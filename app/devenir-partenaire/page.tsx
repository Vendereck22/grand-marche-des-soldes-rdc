import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BriefcaseBusiness, Handshake, MapPin } from "lucide-react";
import { PartnerForm } from "./partner-form";

export const metadata: Metadata = {
  title: "Devenir partenaire | Grand Marché des Soldes RDC",
  description: "Proposez un partenariat institutionnel, média, financier ou technique au Grand Marché des Soldes RDC.",
};

export default function BecomePartnerPage() {
  return (
    <main className="min-h-screen bg-neutral-100 text-neutral-950">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logos/GMDS Logos declination_01.png" alt="" width={48} height={48} className="size-12 object-contain" />
            <span className="font-heading text-sm font-black uppercase leading-tight">
              Grand Marché <span className="block text-brand-red">des Soldes RDC</span>
            </span>
          </Link>
          <Link href="/#partners" className="inline-flex items-center gap-2 text-sm font-bold text-neutral-600 hover:text-brand-red">
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Retour au site</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[0.7fr_1.3fr] lg:px-8 lg:py-20">
        <section className="lg:sticky lg:top-8 lg:self-start">
          <p className="text-sm font-black uppercase text-brand-red">Partenariat</p>
          <h1 className="mt-3 font-heading text-4xl font-black uppercase leading-[0.96] sm:text-5xl">
            Construisons un
            <span className="block text-brand-red">impact durable</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-neutral-600">
            Présentez votre organisation et vos objectifs. Notre équipe étudiera votre proposition afin de bâtir une collaboration adaptée.
          </p>
          <div className="mt-8 divide-y divide-neutral-900/10 border-y border-neutral-900/10 text-sm font-bold">
            <p className="flex items-center gap-3 py-4">
              <Handshake className="size-5 text-brand-red" aria-hidden="true" />
              Sponsoring, média, institutionnel ou technique
            </p>
            <p className="flex items-center gap-3 py-4">
              <BriefcaseBusiness className="size-5 text-brand-red" aria-hidden="true" />
              Une proposition étudiée par notre équipe
            </p>
            <p className="flex items-center gap-3 py-4">
              <MapPin className="size-5 text-brand-red" aria-hidden="true" />
              11 et 12 décembre 2026 · Kinshasa
            </p>
          </div>
        </section>

        <PartnerForm />
      </div>
    </main>
  );
}
