import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="site-section relative z-[1] border-t border-[#fff8ee]/8 pb-8 pt-6">
      <div className="site-shell w-full">
        <p className="font-display text-base font-normal text-[#fcf7f0]/30">
          <span className="text-[#fcf7f0]/45">©</span> {new Date().getFullYear()}{" "}
          {profile.nameUk}
        </p>
      </div>
    </footer>
  );
}
