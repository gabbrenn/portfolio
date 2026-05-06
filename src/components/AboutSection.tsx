const AboutSection = () => {
  return (
    <section
      id="about"
      className="reveal"
      style={{
        padding: "6rem 4rem",
        display: "grid",
        gridTemplateColumns: "1fr 2fr",
        gap: "6rem",
        borderTop: "1px solid var(--border)",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Left: label + title */}
      <div>
        <div className="section-label">About Me</div>
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "2.8rem",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            color: "var(--text)",
          }}
        >
          Keeping Systems Running
        </h2>
      </div>

      {/* Right: paragraphs */}
      <div>
        {[
          "I'm an IT professional holding an Advanced Diploma (A1) in Information Technology from Rwanda Polytechnic — IPRC Kigali, with additional certifications in Software Engineering and Java from globally recognized institutions.",
          "My work spans desktop support, LAN/WAN network administration, user account management, hardware maintenance, and software development. Whether it's resolving critical network issues or building internal tools to digitize workflows, I bring both technical depth and a service-first mindset.",
          "I believe great IT work is invisible — systems just work, users stay productive, and infrastructure scales gracefully. That's the standard I hold myself to every day.",
        ].map((text, i) => (
          <p
            key={i}
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "0.85rem",
              lineHeight: 1.9,
              color: "#9090b0",
              marginBottom: "1.5rem",
            }}
          >
            {text}
          </p>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          #about {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
            padding: 4rem 2rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutSection;
