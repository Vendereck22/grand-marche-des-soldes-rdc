import Image from "next/image";

const SECTORS = [
  {
    title: "Agroalimentaire",
    description: "Produits locaux, alimentation et transformation",
    image: "/images/sectors/agrofood.jpg",
    alt: "Produits du secteur agroalimentaire",
  },
  {
    title: "Électronique & fintech",
    description: "Technologies, paiement et services numériques",
    image: "/images/sectors/fintech.jpg",
    alt: "Solutions électroniques et financières numériques",
  },
  {
    title: "Beauté & mode",
    description: "Créateurs, cosmétiques et tendances locales",
    image: "/images/sectors/fashion.jpg",
    alt: "Produits de beauté et de mode",
  },
  {
    title: "Restauration",
    description: "Cuisine, boissons et expériences gourmandes",
    image: "/images/sectors/food-service.jpg",
    alt: "Professionnels du secteur de la restauration",
  },
  {
    title: "Mobilier & artisanat",
    description: "Création locale, décoration et savoir-faire",
    image: "/images/sectors/crafts.jpg",
    alt: "Objets de mobilier et créations artisanales",
  },
] as const;

export function SectorsSection() {
  return (
    <section
      id="sectors"
      className="brand-ribbon relative isolate scroll-mt-20 overflow-hidden bg-brand-red py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="section-intro">
            <p className="text-sm font-black uppercase text-brand-yellow">
              Secteurs attendus
            </p>
            <h2 className="section-title font-black">
              Les talents qui font
              <span className="block text-brand-yellow">bouger l’économie</span>
            </h2>
            <p className="section-description text-white/80">
              Une sélection représentative des savoir-faire, produits et
              services qui animent le marché congolais.
            </p>
          </div>
          <div className="max-w-sm border-l-4 border-brand-yellow pl-5">
            <strong className="font-heading text-3xl font-black text-brand-yellow">
              +10
            </strong>
            <p className="mt-1 text-base leading-7 text-white/80">
              secteurs représentés pour refléter toute la diversité du marché
              congolais.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SECTORS.map((sector, index) => (
            <article
              key={sector.title}
              className="group flex h-full flex-col overflow-hidden rounded-md border border-white/15 bg-white text-neutral-950"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
                <Image
                  src={sector.image}
                  alt={sector.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-md bg-brand-yellow font-heading text-sm font-black text-neutral-950 shadow-md">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex min-h-36 flex-1 flex-col border-t-4 border-brand-red px-5 py-5 sm:px-6 sm:py-6">
                <h3 className="font-heading text-2xl font-black uppercase leading-tight text-neutral-950">
                  {sector.title}
                </h3>
                <p className="mt-2 leading-6 text-neutral-600">
                  {sector.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
