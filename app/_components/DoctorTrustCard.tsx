import Image from "next/image";

export type DoctorTrustItem = {
  title: string;
  text: string;
  icon: string;
  theme: string;
};

export default function DoctorTrustCard({ item }: { item: DoctorTrustItem }) {
  return (
    <article
      className={`${item.theme} h-full min-h-[165px] rounded-[1.35rem] p-4 text-center shadow-[0_14px_32px_rgba(18,63,61,.12)]`}
    >
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-vet-cream">
        <Image src={item.icon} alt="" width={27} height={27} sizes="27px" />
      </span>
      <h3 className="mt-4 font-subheading text-[1.15rem] leading-tight text-white">{item.title}</h3>
      <p className="mx-auto mt-2 max-w-xs text-[15.5px] leading-6 text-white/[.88]">{item.text}</p>
    </article>
  );
}
