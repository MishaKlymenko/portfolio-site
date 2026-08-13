import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { ProfilePortrait } from "@/components/sections/ProfilePortrait";

export function Hero() {
  return (
    <section
      id="home"
      className="site-section relative scroll-mt-24 overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-32 lg:pb-28"
    >
      <div className="site-shell relative grid items-start gap-10 md:grid-cols-[minmax(0,384px)_minmax(0,1fr)] md:gap-14 lg:gap-16">
        <Reveal variant="photo">
          <ProfilePortrait />
        </Reveal>

        <div className="relative">
          <Reveal>
            <p className="category">{profile.name}</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-display mt-2 text-[clamp(2.6rem,7vw,4.2rem)] font-normal leading-[1.05]">
              <span className="gradient-text">Full-Stack</span>
              <span className="mt-1 block text-[clamp(1.6rem,4vw,2.4rem)] text-[#fcf7f0]/88">
                {profile.titleUk}
              </span>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 text-sm leading-relaxed tracking-[0.08em] text-[#47e98d]/85">
              {profile.roleLine}
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p className="para-intro mt-6 max-w-[850px] text-[clamp(1.05rem,2.2vw,1.35rem)] leading-[1.65] text-[#fcf7f0]/85">
              {profile.heroIntro}
            </p>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-4 text-sm tracking-[0.14em] text-[#fcf7f0]/40 uppercase">
              {profile.location} · IT з {profile.itSinceYear} · Remote-friendly
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
