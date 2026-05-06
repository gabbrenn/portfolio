const contactItems = [
  {
    label: "Email",
    value: "gabvlagimirbrenn@gmail.com",
    href: "mailto:gabvlagimirbrenn@gmail.com",
  },
  {
    label: "Phone",
    value: "(+250) 786 077 754",
    href: "tel:+250786077754",
  },
  {
    label: "Alternate",
    value: "(+250) 723 594 361",
    href: "tel:+250723594361",
  },
  {
    label: "Location",
    value: "Kigali, Rwanda",
    href: null,
  },
];

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="reveal"
      style={{
        padding: "6rem 4rem",
        borderTop: "1px solid var(--border)",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "6rem",
        alignItems: "center",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Left: heading */}
      <div>
        <div className="section-label">Let's Connect</div>
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "3.5rem",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            marginBottom: "1.5rem",
            color: "var(--text)",
          }}
        >
          Ready to
          <br />
          <span className="gradient-text">Work Together?</span>
        </h2>
        <p
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "0.82rem",
            lineHeight: 1.8,
            color: "#9090b0",
          }}
        >
          Whether you need reliable IT support, network infrastructure work, or
          software development — I'm available and open to new opportunities.
          Based in Kigali, Rwanda.
        </p>
      </div>

      {/* Right: contact cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {contactItems.map((item) => {
          const Tag = item.href ? "a" : ("div" as "a" | "div");
          return (
            <Tag
              key={item.label}
              {...(item.href ? { href: item.href } : {})}
              className="contact-item slide-hover"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1.2rem",
                padding: "1.2rem 1.5rem",
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: 4,
                textDecoration: "none",
                color: "var(--text)",
                transition: "border-color 0.3s, transform 0.3s",
                cursor: item.href ? undefined : "default",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor = "var(--accent)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")
              }
            >
              <div>
                <div
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "0.62rem",
                    color: "var(--muted)",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    marginBottom: "0.25rem",
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    color: "var(--white)",
                    fontFamily: "'Syne', sans-serif",
                  }}
                >
                  {item.value}
                </div>
              </div>
            </Tag>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 900px) {
          #contact {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
            padding: 4rem 2rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default ContactSection;
