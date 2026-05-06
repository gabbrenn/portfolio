const experiences = [
  {
    period: "2024 — 2026",
    role: "IT Technician — System Monitoring & Maintenance",
    company: "Afrisinc Ltd",
    responsibilities: [
      "Served as IT focal point; resolved hardware, software, and network issues with minimal downtime",
      "Administered desktops, printers, and servers including patches and security updates",
      "Monitored LAN infrastructure and managed user accounts, permissions, and access controls",
      "Maintained IT asset inventory and document management systems for data protection and recovery",
      "Configured wireless devices and provided remote and on-site end-user support",
    ],
  },
  {
    period: "2022 — 2023",
    role: "IT Support Technician",
    company: "Universal Quality Investment Ltd (UNQI)",
    responsibilities: [
      "Diagnosed and resolved hardware, software, and TCP/IP network issues for all staff",
      "Performed PC repairs, upgrades, and configuration; managed licensing and software compliance",
      "Maintained network connectivity, responded to support requests, and tracked IT assets",
    ],
  },
];

const education = [
  {
    level: "University Level",
    degree: "Advanced Diploma in Information Technology (A1)",
    institution: "Rwanda Polytechnic — IPRC Kigali",
    period: "2023 — 2025",
  },
  {
    level: "Advanced Level",
    degree: "Diploma in Software Development",
    institution: "ACODES Mushishiro TVET School",
    period: "2019 — 2022",
  },
];

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="reveal"
      style={{
        padding: "6rem 4rem",
        borderTop: "1px solid var(--border)",
        position: "relative",
        zIndex: 1,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5rem",
        }}
      >
        {/* ── LEFT: Professional Experience ─────────────────── */}
        <div>
          <div style={{ marginBottom: "2.5rem" }}>
            <div className="section-label">Work History</div>
            <h2
              style={{
                fontSize: "2.2rem",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "var(--text)",
              }}
            >
              Professional Experience
            </h2>
          </div>

          {/* Timeline */}
          <div style={{ position: "relative", paddingLeft: "1.75rem" }}>
            {/* Vertical gradient line */}
            <div
              style={{
                position: "absolute",
                left: 0, top: 0, bottom: 0,
                width: 1,
                background: "linear-gradient(to bottom, var(--accent), var(--accent2), transparent)",
              }}
            />

            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="exp-item"
                style={{
                  position: "relative",
                  padding: "1.75rem",
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 6,
                  marginBottom: "1.25rem",
                  transition: "border-color 0.3s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor = "var(--accent2)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")
                }
              >
                {/* Glowing timeline dot */}
                <div
                  style={{
                    position: "absolute",
                    left: "-2.35rem",
                    top: "1.75rem",
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: "var(--accent)",
                    border: "2px solid var(--bg)",
                    boxShadow: "0 0 10px var(--accent)",
                  }}
                />

                {/* Period badge */}
                <span
                  style={{
                    display: "inline-block",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    color: "var(--accent)",
                    letterSpacing: "0.1em",
                    background: "rgba(0,229,255,0.07)",
                    border: "1px solid rgba(0,229,255,0.2)",
                    borderRadius: 2,
                    padding: "0.15rem 0.5rem",
                    marginBottom: "0.65rem",
                  }}
                >
                  {exp.period}
                </span>

                <h3
                  style={{
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "var(--white)",
                    marginBottom: "0.2rem",
                    lineHeight: 1.3,
                  }}
                >
                  {exp.role}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    color: "var(--muted)",
                    marginBottom: "1rem",
                    letterSpacing: "0.04em",
                  }}
                >
                  {exp.company}
                </p>

                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                  {exp.responsibilities.map((item, i) => (
                    <li
                      key={i}
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.82rem",
                        color: "#9090b0",
                        lineHeight: 1.65,
                        paddingLeft: "1rem",
                        position: "relative",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          color: "var(--accent)",
                          fontWeight: 700,
                        }}
                      >
                        ›
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Education ──────────────────────────────── */}
        <div>
          <div style={{ marginBottom: "2.5rem" }}>
            <div className="section-label">Academics</div>
            <h2
              style={{
                fontSize: "2.2rem",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "var(--text)",
              }}
            >
              Education
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {education.map((edu, i) => (
              <div
                key={i}
                className="edu-card"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 6,
                  padding: "1.75rem",
                  transition: "border-color 0.3s, transform 0.3s",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                {/* Top accent bar */}
                <div
                  style={{
                    position: "absolute",
                    top: 0, left: 0, right: 0,
                    height: 2,
                    background: "linear-gradient(90deg, var(--accent), var(--accent2))",
                  }}
                />

                <span
                  style={{
                    display: "inline-block",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.6rem",
                    color: "var(--accent)",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    background: "rgba(0,229,255,0.07)",
                    border: "1px solid rgba(0,229,255,0.2)",
                    borderRadius: 2,
                    padding: "0.15rem 0.5rem",
                    marginBottom: "0.75rem",
                  }}
                >
                  {edu.level}
                </span>

                <h3
                  style={{
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "var(--white)",
                    marginBottom: "0.3rem",
                    lineHeight: 1.35,
                  }}
                >
                  {edu.degree}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.85rem",
                    color: "var(--muted)",
                    marginBottom: "0.5rem",
                  }}
                >
                  {edu.institution}
                </p>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    color: "var(--accent2)",
                    letterSpacing: "0.08em",
                  }}
                >
                  {edu.period}
                </span>
              </div>
            ))}

            {/* Languages card */}
            <div
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: 6,
                padding: "1.75rem",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0, left: 0, right: 0,
                  height: 2,
                  background: "linear-gradient(90deg, var(--accent3), var(--accent2))",
                }}
              />
              <div className="section-label" style={{ marginBottom: "1rem" }}>Languages</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                {[
                  { lang: "Kinyarwanda", level: "Native" },
                  { lang: "English", level: "Fluent" },
                  { lang: "French", level: "Basic" },
                ].map((l) => (
                  <div
                    key={l.lang}
                    style={{
                      padding: "0.4rem 0.9rem",
                      background: "rgba(0,229,255,0.06)",
                      border: "1px solid rgba(0,229,255,0.15)",
                      borderRadius: 4,
                    }}
                  >
                    <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--white)" }}>
                      {l.lang}
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--muted)", marginLeft: "0.5rem" }}>
                      {l.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #experience { padding: 4rem 2rem !important; }
          #experience > div { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
};

export default ExperienceSection;
