import { Icon } from "@/app/components/Icon";

export interface SkillItem {
  name: string;
  icon: string;
}

const EXTRA_ITEMS: SkillItem[] = [
  { name: "API Architecture", icon: "server" },
  { name: "Applied AI", icon: "wand-magic-sparkles" },
  { name: "Distributed Systems", icon: "network-wired" },
];

export function ProtocolTicker({ skills }: { skills: SkillItem[] }) {
  const items: SkillItem[] = [...skills, ...EXTRA_ITEMS];

  return (
    <div className="minimal-marquee" aria-label="Core technology stack">
      <div className="marquee-viewport">
        <div className="marquee-track">
          {[...items, ...items].map((item, i) => (
            <span key={`${item.name}-${i}`} className="marquee-item">
              <Icon name={item.icon} className="marquee-icon" />
              <span className="marquee-label">{item.name}</span>
              <span className="marquee-dot" aria-hidden="true">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
