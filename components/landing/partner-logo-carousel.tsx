import Image from "next/image";

type PartnerLogo = {
  fileName: string;
  name: string;
};

export function PartnerLogoCarousel({ logos }: { logos: PartnerLogo[] }) {
  return (
    <div className="partner-logo-marquee mt-10" aria-label="Défilement automatique des logos partenaires" role="region">
      <div className="partner-logo-marquee-track">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14 lg:gap-16 lg:pr-16"
            aria-label={copy === 0 ? "Logos des partenaires" : undefined}
            aria-hidden={copy === 1 ? true : undefined}
          >
            {logos.map(({ fileName, name }) => (
              <li key={fileName} className="flex shrink-0 items-center justify-center">
                <Image
                  src={`/mds-partenaires/${encodeURIComponent(fileName)}`}
                  alt={`Logo ${name}`}
                  width={280}
                  height={140}
                  unoptimized
                  className="h-24 w-44 object-contain sm:h-28 sm:w-56"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
