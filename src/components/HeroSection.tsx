import { useEffect } from "react";

const HeroSection = () => {
  // Init scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        alignItems: "center",
        padding: "8rem 4rem 4rem",
        gap: "4rem",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* ── Left: text ─────────────────────────────────── */}
      <div>
        {/* Tag */}
        <div
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "0.75rem",
            color: "var(--accent)",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginBottom: "1.5rem",
            display: "flex",
            alignItems: "center",
            gap: "0.8rem",
          }}
        >
          <span style={{ display: "inline-block", width: 24, height: 1, background: "var(--accent)" }} />
          Available for opportunities
        </div>

        {/* Name */}
        <h1
          style={{
            fontSize: "clamp(3rem, 5vw, 4.5rem)",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            marginBottom: "0.5rem",
            fontFamily: "'Syne', sans-serif",
            color: "var(--text)",
          }}
        >
          Vladimir
          <br />
          Brenn
          <br />
          <span className="gradient-text">Gabiro</span>
        </h1>

        {/* Sub-title */}
        <p
          style={{
            fontSize: "0.95rem",
            fontWeight: 600,
            color: "var(--muted)",
            letterSpacing: "0.08em",
            marginBottom: "2rem",
            textTransform: "uppercase",
            fontFamily: "'Syne', sans-serif",
          }}
        >
          IT Officer · Network &amp; Systems · Software Dev
        </p>

        {/* Description */}
        <p
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "0.85rem",
            lineHeight: 1.8,
            color: "#9090b0",
            maxWidth: 460,
            marginBottom: "2.5rem",
          }}
        >
          IT professional with proven experience in desktop support, network
          administration, and software development. Based in Kigali, Rwanda —
          building reliable, secure, and efficient digital infrastructure.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
          <a
            href="#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.85rem 1.8rem",
              fontFamily: "'Space Mono', monospace",
              fontSize: "0.78rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              textDecoration: "none",
              borderRadius: 2,
              background: "var(--accent)",
              color: "var(--bg)",
              fontWeight: 700,
              transition: "background 0.25s, transform 0.25s, box-shadow 0.25s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#fff";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(0,229,255,0.4)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--accent)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            ↗ Get In Touch
          </a>
          <a
            href="#experience"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.85rem 1.8rem",
              fontFamily: "'Space Mono', monospace",
              fontSize: "0.78rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              textDecoration: "none",
              borderRadius: 2,
              border: "1px solid var(--border)",
              color: "var(--text)",
              transition: "border-color 0.25s, color 0.25s, transform 0.25s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
              (e.currentTarget as HTMLElement).style.color = "var(--accent)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              (e.currentTarget as HTMLElement).style.color = "var(--text)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            View Experience
          </a>
        </div>

        {/* Stats strip */}
        {/* <div
          style={{
            display: "flex",
            gap: "2rem",
            paddingTop: "2rem",
            borderTop: "1px solid var(--border)",
          }}
        >
          {[
            { num: "3+", label: "Years Experience" },
            { num: "2+", label: "Companies" },
            { num: "3+", label: "Certifications" },
          ].map((s) => (
            <div key={s.label}>
              <span
                style={{
                  fontSize: "1.8rem",
                  fontWeight: 800,
                  color: "var(--accent)",
                  display: "block",
                  lineHeight: 1,
                  fontFamily: "'Syne', sans-serif",
                }}
              >
                {s.num}
              </span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "0.62rem",
                  color: "var(--muted)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginTop: "0.3rem",
                  display: "block",
                }}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div> */}
      </div>

      {/* ── Right: avatar with real photo ─────────────── */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
        }}
      >
        <div style={{ position: "relative", width: 320, height: 320 }}>
          {/* Spinning outer ring with dot */}
          <div
            style={{
              position: "absolute",
              inset: -20,
              borderRadius: "50%",
              border: "1px solid var(--accent)",
              opacity: 0.4,
              animation: "spin 20s linear infinite",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -4,
                left: "50%",
                width: 8,
                height: 8,
                background: "var(--accent)",
                borderRadius: "50%",
                transform: "translateX(-50%)",
                boxShadow: "0 0 8px var(--accent)",
              }}
            />
          </div>

          {/* Dashed counter-spin ring */}
          <div
            style={{
              position: "absolute",
              inset: -40,
              borderRadius: "50%",
              border: "1px dashed var(--accent2)",
              opacity: 0.25,
              animation: "spin 35s linear infinite reverse",
            }}
          />

          {/* Photo circle */}
          <div
            style={{
              width: 320,
              height: 320,
              borderRadius: "50%",
              border: "2px solid var(--border)",
              overflow: "hidden",
              position: "relative",
              background: "var(--card)",
            }}
          >
            <img
              src="/Alx-headshots-51.jpg"
              alt="Vladimir Brenn Gabiro"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top center",
                display: "block",
              }}
            />
          </div>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 900px) {
          #home {
            grid-template-columns: 1fr !important;
            padding: 8rem 2rem 4rem !important;
          }
          #home > div:last-child { display: none; }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
