import Image from "next/image";
import { Icon } from "@/app/components/Icon";
import { LocalTime } from "@/app/components/LocalTime";

export function HoloIdentityCard() {
  return (
    <aside className="profile-card" aria-label="Developer profile card">
      <div className="profile-avatar-ring">
        <div className="profile-avatar-inner">
          <Image
            src="/isakibull - full stack developer.jpeg"
            alt="Sakibul Islam"
            fill
            sizes="112px"
            priority
            unoptimized
          />
        </div>
      </div>

      <div className="profile-card-identity">
        <h2 className="profile-card-name">Sakibul Islam</h2>
        <p className="profile-card-loc">
          Bogura, BD · <LocalTime />
        </p>
      </div>

      <div className="profile-socials" aria-label="Social links">
        <a
          href="https://github.com/isakibul"
          target="_blank"
          rel="noopener noreferrer"
          className="profile-social-btn"
          aria-label="GitHub"
          title="GitHub"
        >
          <Icon name="github" />
        </a>
        <a
          href="https://leetcode.com/u/isakibul/"
          target="_blank"
          rel="noopener noreferrer"
          className="profile-social-btn"
          aria-label="LeetCode"
          title="LeetCode"
        >
          <Icon name="leetcode" />
        </a>
        <a
          href="https://www.linkedin.com/in/isakibul/"
          target="_blank"
          rel="noopener noreferrer"
          className="profile-social-btn"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <Icon name="linkedin-in" />
        </a>
        <a
          href="https://www.instagram.com/_itsakib_/"
          target="_blank"
          rel="noopener noreferrer"
          className="profile-social-btn"
          aria-label="Instagram"
          title="Instagram"
        >
          <Icon name="instagram" />
        </a>
        <a
          href="mailto:isakibul108@gmail.com"
          className="profile-social-btn"
          aria-label="Email"
          title="isakibul108@gmail.com"
        >
          <Icon name="envelope" />
        </a>
      </div>
    </aside>
  );
}
