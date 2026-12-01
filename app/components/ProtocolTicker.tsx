export interface SkillItem {
  name: string;
  icon: string;
}

export function ProtocolTicker({ skills }: { skills: SkillItem[] }) {
  const items = [
    ...skills.map((s) => s.name),
    "API Architecture",
    "Applied AI",
    "Distributed Systems",
    "Open For Roles",
  ];

  return (
    <div className="protocol-ticker" aria-label="Core technology stack stream">
      <div className="ticker-track">
        {[...items, ...items].map((label, i) => (
          <span key={`${label}-${i}`} className="ticker-item">
            <span className="ticker-dot" aria-hidden="true" />
            <span>{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
