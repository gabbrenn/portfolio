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

const certifications = [
  {
    name: "IT Specialist in Java",
    issuer: "Certiport / Pearson VUE",
  },
  {
    name: "Software Engineer Certification",
    issuer: "ALX Africa",
  },
  {
    name: "Computing Skills for Business",
    issuer: "Professional Certificate",
  },
];

const EducationSection = () => {
  return (
    <section
      id="education"
      className="reveal"
      style={{
        padding: "6rem 4rem",
        background: "var(--surface)",
        borderTop: "1px solid var(--border)",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "6rem",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Left: Education */}
      <div>
        <div className="section-label">Academics</div>
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "2.8rem",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            color: "var(--text)",
            marginBottom: "2rem",
          }}
        >
          Education
        </h2>

        {education.map((edu, i) => (
          <div
            key={i}
            className="edu-card"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              padding: "2rem",
              borderRadius: 4,
              marginBottom: "1.2rem",
              transition: "border-color 0.3s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.borderColor = "var(--accent)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")
            }
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.65rem",
                color: "var(--accent)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "0.5rem",
              }}
            >
              {edu.level}
            </div>
            <div
              style={{
                fontSize: "0.95rem",
                fontWeight: 700,
                color: "var(--white)",
                marginBottom: "0.3rem",
                fontFamily: "'Syne', sans-serif",
              }}
            >
              {edu.degree}
            </div>
            <div
              style={{
                fontSize: "0.8rem",
                color: "var(--muted)",
                marginBottom: "0.2rem",
              }}
            >
              {edu.institution}
            </div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.7rem",
                color: "var(--muted)",
              }}
            >
              {edu.period}
            </div>
          </div>
        ))}
      </div>

      {/* Right: Certifications */}
      <div>
        <div className="section-label">Credentials</div>
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "2.8rem",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            color: "var(--text)",
            marginBottom: "2rem",
          }}
        >
          Certifications
        </h2>

        {certifications.map((cert, i) => (
          <div
            key={i}
            className="cert-item slide-hover"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              padding: "1.2rem 1.5rem",
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: 4,
              marginBottom: "1rem",
              transition: "border-color 0.3s, transform 0.3s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.borderColor = "var(--accent3)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")
            }
          >
            {/* Green dot */}
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "var(--accent3)",
                flexShrink: 0,
                boxShadow: "0 0 8px var(--accent3)",
              }}
            />
            <div>
              <div
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: "var(--white)",
                  marginBottom: "0.2rem",
                  fontFamily: "'Syne', sans-serif",
                }}
              >
                {cert.name}
              </div>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "0.65rem",
                  color: "var(--muted)",
                  letterSpacing: "0.08em",
                }}
              >
                {cert.issuer}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          #education {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
            padding: 4rem 2rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default EducationSection;
