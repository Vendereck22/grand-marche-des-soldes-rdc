import Image from "next/image";
import { CalendarDays, Mic2, Target } from "lucide-react";

const MASTERCLASSES = [
  {
    title: "Financement et accompagnement des PME",
    theme:
      "L’entrepreneuriat face aux opportunités : comment les institutions financières et les partenaires au développement peuvent-ils accélérer la croissance des PME ?",
    objective:
      "Présenter aux entrepreneurs les mécanismes de financement, d’accompagnement, de structuration et d’accès aux opportunités.",
  },
  {
    title: "Économie numérique et transformation digitale",
    theme:
      "L’économie numérique : quelles opportunités pour entreprendre, innover et développer les entreprises en RDC ?",
    subtheme:
      "Infrastructures, régulation, innovation et transformation digitale au service de la croissance entrepreneuriale.",
    objective:
      "Faire comprendre aux entrepreneurs comment le numérique transforme l’environnement des affaires et ouvre de nouvelles perspectives de croissance.",
  },
  {
    title: "Compétitivité et conquête du marché local",
    theme:
      "Entrepreneuriat et compétitivité des entreprises congolaises : comment se positionner, accéder aux réseaux et conquérir le marché local ?",
    objective:
      "Mettre en lumière les stratégies permettant aux entreprises congolaises de produire des biens et services compétitifs, d’innover, de gagner la confiance des consommateurs et d’accéder à de nouvelles opportunités commerciales.",
  },
] as const;

export function MasterclassSection() {
  return (
    <section
      id="masterclass"
      className="scroll-mt-20 bg-brand-cream py-20 text-neutral-950 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro">
          <div>
            <p className="text-sm font-black uppercase text-brand-red">
              Transmission & expertise
            </p>
            <h2 className="section-title font-black">
              3 panels pour
              <span className="block text-brand-red">
                entreprendre avec méthode
              </span>
            </h2>
          </div>
          <p className="section-description text-neutral-600">
            Des experts répondent aux questions concrètes qui accompagnent la
            croissance d’une entreprise en RDC.
          </p>
        </div>

        <div className="mt-12 grid overflow-hidden border border-neutral-900/10 bg-white lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[27rem] overflow-hidden sm:min-h-[34rem] lg:min-h-[48rem]">
            <Image
              src="/images/masterclass/auditorium.jpg"
              alt="Entrepreneurs participant à une conférence professionnelle"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
            />
            <div className="absolute left-5 top-5 bg-brand-yellow px-5 py-4 text-neutral-950 shadow-xl sm:left-8 sm:top-8">
              <strong className="font-heading text-4xl font-black leading-none">
                03
              </strong>
              <span className="mt-1 block text-xs font-black uppercase">
                panels d’experts
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-4 bg-brand-red px-5 py-4 text-sm font-bold text-white sm:px-8">
              <span className="inline-flex items-center gap-2">
                <CalendarDays
                  className="size-4 text-brand-yellow"
                  aria-hidden="true"
                />
                11 et 12 décembre 2026
              </span>
              <span className="inline-flex items-center gap-2">
                <Mic2 className="size-4 text-brand-yellow" aria-hidden="true" />
                Experts de chaque domaine
              </span>
            </div>
          </div>

          <div className="grid content-start gap-4 bg-neutral-100 p-4 sm:p-6 lg:p-8">
            {MASTERCLASSES.map((masterclass, index) => (
              <article
                key={masterclass.title}
                className="grid gap-4 border border-neutral-200 border-l-4 border-l-brand-red bg-white p-5 shadow-sm sm:grid-cols-[3.25rem_1fr] sm:gap-5 sm:p-6"
              >
                <span className="flex size-11 items-center justify-center bg-brand-yellow font-heading text-lg font-black text-neutral-950">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-black uppercase text-brand-red">Panel {index + 1}</p>
                  <h3 className="mt-1 font-heading text-xl font-black uppercase leading-tight text-neutral-950 sm:text-2xl">
                    {masterclass.title}
                  </h3>
                  <div className="mt-4 border-l-2 border-brand-yellow bg-brand-cream px-4 py-3">
                    <p className="text-[11px] font-black uppercase text-brand-red">Thème</p>
                    <p className="mt-1 text-sm font-semibold leading-6 text-neutral-800">
                      {masterclass.theme}
                    </p>
                    {"subtheme" in masterclass ? (
                      <p className="mt-2 border-t border-neutral-900/10 pt-2 text-sm leading-6 text-neutral-700">
                        <span className="font-bold text-neutral-950">Sous-thème : </span>
                        {masterclass.subtheme}
                      </p>
                    ) : null}
                  </div>
                  <div className="mt-4 flex items-start gap-2.5">
                    <Target className="mt-0.5 size-4 shrink-0 text-brand-red" aria-hidden="true" />
                    <p className="text-sm leading-6 text-neutral-600">
                      <span className="font-bold text-neutral-950">Objectif : </span>
                      {masterclass.objective}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
