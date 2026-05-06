import { useState } from "react";
import { certificates } from "@/config/projects";
import { ExternalLink, Calendar, ZoomIn } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const CertificatesSection = () => {
  const [selected, setSelected] = useState<typeof certificates[0] | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  return (
    <section
      id="education"
      className="reveal"
      style={{
        padding: "6rem 4rem",
        background: "var(--surface)",
        borderTop: "1px solid var(--border)",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Section header */}
      <div style={{ marginBottom: "3rem" }}>
        <div className="section-label">Credentials</div>
        <h2
          style={{
            fontSize: "2.2rem",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: "var(--text)",
            marginBottom: "0.75rem",
          }}
        >
          Certifications
        </h2>
        <p style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "var(--muted)", maxWidth: 500 }}>
          Professional certifications that validate my technical skills and expertise.
          Click any card to view the full certificate.
        </p>
      </div>

      {/* Certificate cards grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1.5rem",
        }}
      >
        {certificates.map((cert) => (
          <div
            key={cert.id}
            onClick={() => setSelected(cert)}
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: 6,
              overflow: "hidden",
              cursor: "pointer",
              transition: "border-color 0.3s, transform 0.3s, box-shadow 0.3s",
              position: "relative",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "var(--accent)";
              el.style.transform = "translateY(-4px)";
              el.style.boxShadow = "0 12px 40px rgba(0,229,255,0.1)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "var(--border)";
              el.style.transform = "translateY(0)";
              el.style.boxShadow = "none";
            }}
          >
            {/* Image thumbnail */}
            <div
              style={{
                width: "100%",
                aspectRatio: "16 / 10",
                background: "var(--bg)",
                overflow: "hidden",
                position: "relative",
              }}
            >
              {!imgErrors[cert.id] ? (
                <img
                  src={cert.imageUrl}
                  alt={cert.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "top",
                    display: "block",
                    transition: "transform 0.5s ease",
                  }}
                  onError={() =>
                    setImgErrors((p) => ({ ...p, [cert.id]: true }))
                  }
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.transform = "scale(1.05)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.transform = "scale(1)")
                  }
                />
              ) : (
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--muted)",
                    gap: "0.5rem",
                  }}
                >
                  <span style={{ fontSize: "2.5rem" }}>🎓</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.08em" }}>
                    Certificate
                  </span>
                </div>
              )}

              {/* Hover overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(0,229,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: 0,
                  transition: "opacity 0.3s",
                }}
                className="cert-overlay"
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "rgba(0,0,0,0.6)",
                    border: "1px solid var(--accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent)",
                  }}
                >
                  <ZoomIn size={16} />
                </div>
              </div>
            </div>

            {/* Card footer */}
            <div style={{ padding: "1.1rem 1.25rem" }}>
              {/* Green dot */}
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "var(--accent3)",
                  boxShadow: "0 0 7px var(--accent3)",
                  marginBottom: "0.55rem",
                }}
              />

              <h3
                style={{
                  fontSize: "0.88rem",
                  fontWeight: 700,
                  color: "var(--white)",
                  lineHeight: 1.35,
                  marginBottom: "0.25rem",
                }}
              >
                {cert.name}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.62rem",
                  color: "var(--muted)",
                  letterSpacing: "0.05em",
                  marginBottom: "0.5rem",
                }}
              >
                {cert.issuer}
              </p>
              {cert.date && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.62rem",
                    color: "var(--accent)",
                  }}
                >
                  <Calendar size={10} />
                  {cert.date}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen modal */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent
          style={{
            maxWidth: 820,
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 6,
            padding: 0,
            overflow: "hidden",
          }}
        >
          <DialogTitle className="sr-only">{selected?.name}</DialogTitle>
          {selected && (
            <>
              <div style={{ width: "100%", maxHeight: "68vh", overflow: "auto" }}>
                <img
                  src={selected.imageUrl}
                  alt={selected.name}
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
              <div
                style={{
                  padding: "1.25rem 1.5rem",
                  borderTop: "1px solid var(--border)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                  background: "var(--bg)",
                }}
              >
                <div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--white)", marginBottom: "0.2rem" }}>
                    {selected.name}
                  </h3>
                  <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--muted)" }}>
                    {selected.issuer}{selected.date && ` · ${selected.date}`}
                  </p>
                </div>
                {selected.verifyUrl && selected.verifyUrl !== "#" && (
                  <a
                    href={selected.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      padding: "0.5rem 1.1rem",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.68rem",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      textDecoration: "none",
                      border: "1px solid var(--accent)",
                      color: "var(--accent)",
                      borderRadius: 3,
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.background = "rgba(0,229,255,0.1)")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.background = "transparent")
                    }
                  >
                    <ExternalLink size={12} /> Verify
                  </a>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* CSS for overlay and responsive */}
      <style>{`
        .cert-overlay { pointer-events: none; }
        div:hover > div > .cert-overlay { opacity: 1 !important; }

        @media (max-width: 900px) {
          #education { padding: 4rem 2rem !important; }
          #education > div:nth-child(2) { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          #education > div:nth-child(2) { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default CertificatesSection;
