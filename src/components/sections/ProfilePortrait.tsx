import Image from "next/image";
import { profile } from "@/data/profile";

const PROFILE_WIDTH = 1024;
const PROFILE_HEIGHT = 681;

export function ProfilePortrait() {
  return (
    <div className="profile-portrait">
      <div className="profile-portrait__glow" aria-hidden />
      <div className="profile-portrait__frame">
        <div className="profile-portrait__inner">
          <Image
            src="/profile.jpg"
            alt={profile.nameUk}
            width={PROFILE_WIDTH}
            height={PROFILE_HEIGHT}
            priority
            unoptimized
            className="profile-portrait__img"
          />
        </div>
      </div>
      <div className="profile-portrait__accent" aria-hidden />
    </div>
  );
}
