import { profile } from "@/data/profile";
import { navLinks } from "@/data/navigation";
import { skillGroups, languages } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="about" className="site-section scroll-mt-8 pb-28">
      <div className="site-shell">
        <Reveal>
          <h2 className="section-slash font-display">{navLinks[1].label}</h2>
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-10 max-w-[720px] text-[20px] leading-[1.7] text-[#fcf7f0]/85 sm:text-[22px]">
            {profile.about}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-2">
          <Reveal delay={100}>
            <p className="category mb-4">Локація</p>
            <p className="font-display text-3xl font-normal">{profile.location}</p>
            <p className="mt-2 text-[#fcf7f0]/50">Remote-friendly</p>
          </Reveal>
          <Reveal delay={140}>
            <p className="category mb-4">Мови</p>
            <ul className="space-y-2">
              {languages.map((lang) => (
                <li key={lang.name} className="flex justify-between text-lg">
                  <span>{lang.name}</span>
                  <span className="text-[#fcf7f0]/45">{lang.level}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 50}>
              <p className="category mb-3">{group.title}</p>
              <p className="text-[17px] leading-relaxed text-[#fcf7f0]/75">
                {group.items.join("  ·  ")}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
