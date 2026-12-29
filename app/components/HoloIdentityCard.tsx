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

      <div className="profile-availability">
        <span className="status-dot" aria-hidden="true" />
        <span>Available for new projects</span>
      </div>

      <a
        href="https://hirenova.isakibul.online/"
        target="_blank"
        rel="noopener noreferrer"
        className="profile-shipping"
      >
        <span className="profile-shipping-icon" aria-hidden="true">
          <Icon name="rocket" />
        </span>
        <span className="profile-shipping-body">
          <span className="profile-shipping-eyebrow">NOW SHIPPING</span>
          <span className="profile-shipping-title">
            HirenNova <span className="profile-shipping-ver">live</span>
          </span>
        </span>
        <Icon name="arrow-right" className="profile-shipping-arrow" />
      </a>
    </aside>
  );
}
