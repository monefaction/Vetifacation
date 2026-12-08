import { Heart, Home, Leaf, PawPrint } from "lucide-react";
import { AboutShell } from "./AboutPrimitives";

const manifesto = [
  {
    word: "CARE",
    copy: "Expertise you can trust. Care you can feel.",
    classes: "bg-vet-deepTeal text-vet-cream",
    Icon: PawPrint,
  },
  {
    word: "COMFORT",
    copy: "Happier pets in familiar places.",
    classes: "bg-vet-cream text-vet-deepTeal",
    Icon: Home,
  },
  {
    word: "COMPASSION",
    copy: "For every pet, every person, every story.",
    classes: "bg-vet-sky text-vet-deepTeal",
    Icon: Heart,
  },
  {
    word: "UNLEASHED",
    copy: "A healthier, kinder future together.",
    classes: "bg-vet-freshSage text-vet-deepTeal",
    Icon: Leaf,
  },
];

export default function BrandManifesto() {
  return (
    <section aria-labelledby="brand-manifesto-title" className="border-y border-white/20 bg-[#F36F23] py-9 text-white sm:py-11 lg:py-12">
      <AboutShell>
        <div className="mb-5 flex flex-col items-center justify-between gap-2 text-center sm:mb-6 lg:flex-row lg:text-left">
          <p id="brand-manifesto-title" className="text-[0.66rem] font-bold uppercase tracking-[0.28em] text-white">OUR BRAND MANIFESTO</p>
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-white/90">Different places. A brighter kind of care.</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {manifesto.map(({ word, copy, classes, Icon }) => (
            <article key={word} className={`${classes} flex min-h-[126px] items-center gap-4 rounded-[1.2rem] px-5 py-5 border border-white/35 shadow-[0_14px_30px_rgba(87,36,8,.18)] sm:min-h-[138px] lg:min-h-[145px]`}>
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-current/20 bg-white/10">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-[1.55rem] font-semibold leading-none sm:text-[1.7rem]">{word}</h2>
                <p className="mt-2 text-[15px] leading-5 opacity-90 sm:text-[0.82rem]">{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </AboutShell>
    </section>
  );
}
