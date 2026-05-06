const skills = [
  {
    name: "Networking",
    tags: ["TCP/IP", "LAN/WAN", "Troubleshooting", "Wireless Config"],
  },
  {
    name: "Hardware Support",
    tags: ["PC/Laptop Repair", "Printers", "Scanners", "Upgrades"],
  },
  {
    name: "Systems Admin",
    tags: ["User Accounts", "Permissions", "Security Patches", "Deployment"],
  },
  {
    name: "Software Dev",
    tags: ["Java", "System Design", "Digitization", "Doc Management"],
  },
  {
    name: "Tools & Software",
    tags: ["MS Office Suite", "Remote Desktop", "Email Systems", "Asset Tracking"],
  },
  {
    name: "Languages",
    tags: ["Kinyarwanda", "English", "French (Basic)"],
  },
];

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="reveal"
      style={{
        padding: "5rem 4rem",
        background: "var(--surface)",
        borderTop: "1px solid var(--border)",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "3rem" }}>
        <div className="section-label">Capabilities</div>
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "2.4rem",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            color: "var(--text)",
          }}
        >
          Technical Skills
        </h2>
      </div>

      {/* Grid — 3 cols, compact */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1rem",
        }}
      >
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="skill-card"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              padding: "1.2rem 1.4rem",
              borderRadius: 4,
              position: "relative",
              overflow: "hidden",
              transition: "border-color 0.3s, transform 0.3s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "var(--accent)";
              el.style.transform = "translateY(-3px)";
              const bar = el.querySelector(".skill-top-bar") as HTMLElement;
              if (bar) bar.style.transform = "scaleX(1)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "var(--border)";
              el.style.transform = "translateY(0)";
              const bar = el.querySelector(".skill-top-bar") as HTMLElement;
              if (bar) bar.style.transform = "scaleX(0)";
            }}
          >
            {/* Animated top bar */}
            <div
              className="skill-top-bar"
              style={{
                position: "absolute",
                top: 0, left: 0, right: 0,
                height: 2,
                background: "linear-gradient(90deg, var(--accent), var(--accent2))",
                transform: "scaleX(0)",
                transformOrigin: "left",
                transition: "transform 0.4s ease",
              }}
            />

            <div
              style={{
                fontSize: "0.9rem",
                fontWeight: 700,
                marginBottom: "0.7rem",
                color: "var(--white)",
                fontFamily: "'Syne', sans-serif",
              }}
            >
              {skill.name}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
              {skill.tags.map((tag) => (
                <span key={tag} className="skill-tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          #skills { padding: 4rem 2rem !important; }
          #skills > div:last-child { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          #skills > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default SkillsSection;
