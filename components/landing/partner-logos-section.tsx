import { readdirSync } from "node:fs";
import path from "node:path";
import { PartnerLogoCarousel } from "@/components/landing/partner-logo-carousel";

const PARTNER_LOGO_DIRECTORY = "mds-partenaires";
const IMAGE_EXTENSION = /\.(avif|gif|jpe?g|png|svg|webp)$/i;

const DISPLAY_NAMES: Record<string, string> = {
  "EESG OFF.png": "Esengo Foundation",
  "Enabel_Logo_Color_RG.png": "Enabel",
  "GOSP OK.png": "GoEntrepreneur",
  "IMG_6308.png": "Otaku Geek Fest",
  "Jabari logo-10.png": "JabariPay",
  "LAPROSPERITE LOGO II_Plan de travail 1 copie 7 (2).png": "La Prospérité",
  "LIMAN OK.png": "Liman Talks About",
  "Logo_KITEA.jpg.jpeg": "KITEA",
  "Main Logo.png": "Bani",
  "NOMBA OK.png": "Nomba",
  "SCRATCH OK.png": "ScratchPub",
  "SKV.png": "Silikin Village",
  "The flower lab logo.png": "The Flower Lab",
  "WITAFRICA.png": "Women in Touch Africa",
  "cropped-LOGO-LAM-2021-1-4.png": "LAM L’Afric Mobile",
  "image-1024x629.png-3.webp": "ARPTC",
  "zWh2Oi2VvB7c65I7lWMQpSh8TmTzzaXLka6nbHl2.png": "BRALIMA",
};

function getPartnerLogos() {
  const directory = path.join(process.cwd(), "public", PARTNER_LOGO_DIRECTORY);

  return readdirSync(directory, { withFileTypes: true })
    .filter((entry) => {
      if (!entry.isFile() || !IMAGE_EXTENSION.test(entry.name)) return false;
      const fileName = entry.name.toLocaleLowerCase();

      // Keep the event and agency marks in their dedicated brand placements.
      return !fileName.includes("axis") && !fileName.includes("gmds");
    })
    .map((entry) => ({
      fileName: entry.name,
      name: DISPLAY_NAMES[entry.name] ?? entry.name
        .replace(IMAGE_EXTENSION, "")
        .replace(/[_-]+/g, " ")
        .replace(/\s+/g, " ")
        .trim(),
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "fr"));
}

export function PartnerLogosSection() {
  const logos = getPartnerLogos();

  return (
    <section
      id="partner-logos"
      aria-labelledby="partner-logos-title"
      className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-intro">
          <p className="text-sm font-black uppercase text-brand-red">Ils nous accompagnent</p>
          <h2 id="partner-logos-title" className="section-title font-black">
            Nos partenaires
            <span className="block text-brand-red">et leurs engagements</span>
          </h2>
          <p className="section-description text-neutral-600">
            Des organisations et des marques engagées aux côtés du Grand Marché des Soldes.
          </p>
        </div>

        <PartnerLogoCarousel logos={logos} />
      </div>
    </section>
  );
}
