import HomeTeamProfileSlider from "@/app/_components/HomeTeamProfileSlider";
import { HomeScreenReveal } from "@/components/effects/HomePageMotion";

export default function HomeDoctorSection() {
  return (
    <section className="relative overflow-visible bg-[#FFF9EE] py-10 sm:py-16 lg:py-20">
      <HomeScreenReveal
        preset="depth"
        amount={0.08}
        className="relative mx-auto w-full max-w-[1480px] min-w-0 px-4 sm:px-5 lg:px-6 xl:px-8"
      >
        <HomeTeamProfileSlider />
      </HomeScreenReveal>
    </section>
  );
}
