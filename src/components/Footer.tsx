const Footer = () => {
  return (
    <footer
      style={{
        padding: "2rem 4rem",
        borderTop: "1px solid var(--border)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "relative",
        zIndex: 1,
      }}
    >
      <span
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "0.7rem",
          color: "var(--muted)",
          letterSpacing: "0.08em",
        }}
      >
        © 2026 Vladimir Brenn Gabiro. All rights reserved.
      </span>
      <span
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "0.7rem",
          color: "var(--muted)",
        }}
      >
        Built for{" "}
        <span style={{ color: "var(--accent)" }}>VBG</span>
        {" "}// IT Portfolio
      </span>

      <style>{`
        @media (max-width: 900px) {
          footer {
            padding: 1.5rem 2rem !important;
            flex-direction: column !important;
            gap: 0.5rem !important;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
