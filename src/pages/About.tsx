import { useFadeIn } from "../hooks/useFadeIn.ts";

export default function About() {
  const ref = useFadeIn();

  return (
    <div ref={ref}>
      {/* Hero */}
      <section className="section" style={{ marginBottom: "4rem" }}>
        <div className="fade-in">
          <span className="section__label">Behavioral Scientist</span>
        </div>
        <h1 className="fade-in fade-in-delay-1" style={{ maxWidth: "800px" }}>
          Studying how people can make better decisions and achieve their goals
        </h1>
        <hr className="hero-rule fade-in fade-in-delay-2" />
      </section>

      {/* Bio + Photo */}
      <section className="about-grid section">
        <div>
          <p
            className="fade-in fade-in-delay-2"
            style={{
              fontSize: "1.1rem",
              lineHeight: 1.85,
              color: "var(--text-secondary)",
              marginBottom: "1.75rem",
            }}
          >
            I am interested in{" "}
            <em style={{ color: "var(--accent)", fontStyle: "normal", fontWeight: 400 }}>
              choice architecture
            </em>
            : how environments can be structured to help people achieve their
            goals. External strategies like commitment devices and defaults often
            outperform reliance on willpower alone.
          </p>

          <p className="fade-in fade-in-delay-3" style={{ marginBottom: "1.75rem" }}>
            My work spans psychology, economics, and organizational behavior,
            with a focus on goal pursuit and self-control. I am particularly
            interested in why people hesitate to adopt effective, evidence-based
            strategies.
          </p>

          <hr className="divider fade-in fade-in-delay-3" />

          <div className="fade-in fade-in-delay-4">
            <p style={{ marginBottom: "1.25rem" }}>
              I am currently a Visiting Assistant Professor at the{" "}
              <strong style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                Sy Syms School of Business at Yeshiva University
              </strong>{" "}
              and a research affiliate at{" "}
              <strong style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                UCLA Anderson School of Management
              </strong>.
            </p>
            <p style={{ marginBottom: "1.25rem" }}>
              I received my PhD in Organizational Behavior from{" "}
              <strong style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                Harvard Business School
              </strong>{" "}
              and previously held postdoctoral appointments at UCLA and Columbia
              Business School.
            </p>
            <p>
              Previously, I worked with the{" "}
              <strong style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                Behavioural Insights Team
              </strong>{" "}
              in London, applying behavioral science to public policy through
              field experiments and policy design.
            </p>
          </div>
        </div>

        <div className="fade-in fade-in-delay-3 about-photo-wrap">
          <div className="about-photo">
            <img src="/ariella-headshot.jpg" alt="Ariella Kristal" />
          </div>
          <div className="about-photo-accent" />
        </div>
      </section>

      {/* Affiliations */}
      <section className="fade-in fade-in-delay-5" style={{ marginTop: "1rem" }}>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <span className="badge">Harvard Business School</span>
          <span className="badge badge--sage">UCLA Anderson</span>
          <span className="badge">Yeshiva University</span>
          <span className="badge badge--sage">Columbia Business School</span>
          <span className="badge">Behavioural Insights Team</span>
        </div>
      </section>
    </div>
  );
}
