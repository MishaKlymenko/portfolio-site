import { education, experience } from "@/data/experience";
import { navLinks } from "@/data/navigation";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  return (
    <section id="experience" className="site-section scroll-mt-8 pb-16">
      <div className="site-shell">
        <Reveal>
          <h2 className="section-slash font-display">{navLinks[2].label}</h2>
        </Reveal>

        <div className="mt-12 space-y-16">
          {experience.map((item, index) => (
            <Reveal key={item.company} delay={index * 60}>
              <article>
                <p className="category">{item.period}</p>
                <h3 className="experience-role font-display mt-3 text-[clamp(1.6rem,3.5vw,2.2rem)] font-normal leading-snug">
                  {item.role}
                </h3>
                <p className="mt-3 text-lg text-[#fcf7f0]/70">
                  {item.company} · {item.location}
                </p>
                <ul className="mt-5 max-w-[640px] space-y-2 text-[17px] leading-relaxed text-[#fcf7f0]/70">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <Reveal>
            <p className="category mb-8">Освіта</p>
          </Reveal>
          <div className="space-y-8">
            {education.map((item, index) => (
              <Reveal key={item.degree} delay={index * 50}>
                <p className="text-[#fcf7f0]/40">{item.year}</p>
                <h3 className="font-display mt-1 text-2xl font-normal">
                  {item.degree}
                </h3>
                <p className="mt-1 text-[#fcf7f0]/65">
                  {item.school} · {item.field}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
