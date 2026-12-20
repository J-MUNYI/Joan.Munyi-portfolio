const timeline = [
  {
    role: "Software Developer",
    org: "Enkaare LLC",
    date: "May 2026 – November 2026",
    points: [
      "Work as a software developer in an agile team, building features for both web and mobile products.",
      "Take part in development sprints and turn Figma designs into responsive React and React Native screens, connecting them to backend APIs.",
      "Debug code, test builds and track down faults on web and mobile.",
    ],
  },
  {
    role: "Full stack Developer",
    org: "MERN Stack Development",
    date: "2025 – Present",
    points: [
      "Built and deployed full stack web applications using MongoDB, Express, React, and Node.js.",
      "Delivered a live client website for Agrifine Consulting from brief to deployment.",
      "Developed personal projects addressing real problems in finance, education, and sustainability.",
      "Applied best practices in REST API design, JWT authentication, and responsive UI development.",
    ],
  },
  {
    role: "Founder — szn.beads.ke",
    org: "Self-Employed · Nairobi, Kenya",
    date: "May 2024 – Present",
    points: [
      "Founded and operate a small business selling handmade beaded jewellery and other related accessories.",
      "Handle product design, inventory, pricing, Instagram content creation, and fulfilment.",
      "Built a loyal repeat customer base through consistent branding and personalised service.",
    ],
  },
  {
    role: "BSc. Computer Science",
    org: "KU - Mama Ngina University College",
    date: "2024 – Present",
    points: [
      "Coursework: Data Structures and Algorithms, Object Oriented Programming (Java), Web Development, System Analysis and Design, Software Testing and Quality Assurance, Database Systems (SQL), OS etc",
      "Actively building real projects outside class to extend academic knowledge.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="fade-up section-pad" style={{ padding: "6rem 2.5rem", maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ fontSize: "0.75rem", fontFamily: "'Inter', sans-serif", color: "var(--accent2)", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ width: 24, height: 1, background: "var(--accent2)", display: "inline-block" }} /> Experience
      </div>
      <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: "clamp(2rem,4vw,3rem)", color: "var(--text)", marginBottom: "1rem" }}>
        Where I've Been
      </h2>
      <p style={{ fontSize: "1rem", color: "var(--text2)", maxWidth: "500px", marginBottom: "3rem", lineHeight: 1.7 }}>
        A student developer and an entrepreneur. 
      </p>

      <div style={{ position: "relative", paddingLeft: "1.5rem" }}>
        <div style={{ position: "absolute", left: 0, top: 8, bottom: 8, width: 1, background: "color-mix(in srgb, var(--accent) 30%, transparent)" }} />
        {timeline.map((item, i) => (
          <div key={i} style={{ position: "relative", marginBottom: "2.5rem", paddingLeft: "1.5rem" }}>
            <div style={{ position: "absolute", left: "-1.5rem", top: 8, width: 9, height: 9, borderRadius: "50%", background: "var(--accent)", border: "2px solid var(--bg)", boxShadow: "0 0 0 3px color-mix(in srgb, var(--accent) 28%, transparent)" }} />
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text)" }}>{item.role}</span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "var(--text3)" }}>{item.date}</span>
            </div>
            <div style={{ fontSize: "0.88rem", color: "var(--accent)", marginBottom: "0.75rem" }}>{item.org}</div>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {item.points.map((pt, j) => (
                <li key={j} style={{ fontSize: "0.88rem", color: "var(--text2)", lineHeight: 1.65, padding: "0.25rem 0 0.25rem 1rem", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0, color: "var(--text3)" }}>—</span>
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
