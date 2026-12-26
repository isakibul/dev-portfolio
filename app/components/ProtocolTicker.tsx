import { Icon } from "@/app/components/Icon";

export interface SkillItem {
  name: string;
  icon: string;
}

const EXTRA_ITEMS: SkillItem[] = [
  { name: "API Architecture", icon: "server" },
  { name: "Applied AI", icon: "wand-magic-sparkles" },
  { name: "Distributed Systems", icon: "network-wired" },
  { name: "Open For Roles", icon: "rocket" },
];

export function ProtocolTicker({ skills }: { skills: SkillItem[] }) {
  const items: SkillItem[] = [...skills, ...EXTRA_ITEMS];

  return (
    <div className="protocol-ticker" aria-label="Core technology stack stream">
      <div className="ticker-track">
        {[...items, ...items].map((item, i) => (
          <span key={`${item.name}-${i}`} className="ticker-item">
            <span className="ticker-pill">
              <span className="ticker-icon">
                <Icon name={item.icon} />
              </span>
              <span className="ticker-label">{item.name}</span>
            </span>
            <span className="ticker-sep" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
