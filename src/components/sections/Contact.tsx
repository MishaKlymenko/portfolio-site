import Link from "next/link";
import { profile } from "@/data/profile";
import { navLinks } from "@/data/navigation";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" className="site-section scroll-mt-8 pb-12 pt-2">
      <div className="site-shell">
        <Reveal>
          <h2 className="section-slash font-display">{navLinks[3].label}</h2>
        </Reveal>

        <Reveal delay={80}>
          <ul className="contact-list mt-10 max-w-[640px]">
            {profile.contacts.map((item) => (
              <li key={item.href} className="contact-list__item">
                <span className="contact-list__label">{item.label}</span>
                <Link
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="contact-list__value"
                >
                  {item.value}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-10 text-sm tracking-[0.12em] text-[#fcf7f0]/40 uppercase">
            {profile.location} · Remote-friendly
          </p>
        </Reveal>
      </div>
    </section>
  );
}
