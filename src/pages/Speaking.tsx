import { useFadeIn } from "../hooks/useFadeIn.ts";

const topics = [
  {
    num: "01",
    title: "The Science of Better Decision-Making",
    subtitle:
      "Why knowing about cognitive and social biases isn\u2019t enough \u2014 and what actually works.",
    tags: ["Decision-making", "Cognitive bias"],
  },
  {
    num: "02",
    title: "Applying Behavioral Science to Recruitment & Promotion",
    subtitle:
      "Debiasing talent management processes including hiring, performance evaluation, and HR systems.",
    tags: ["Unconscious bias", "HR"],
  },
  {
    num: "03",
    title: "Negotiations 101",
    subtitle:
      "Evidence-based strategies for more effective negotiation outcomes.",
    tags: ["Negotiations", "Strategy"],
  },
];

const expertise = [
  "Behavioral science",
  "Behavior change",
  "Decision-making",
  "Goal achievement",
  "Self-control & productivity",
  "Unconscious bias",
  "Talent management",
  "Negotiations",
];

export default function Speaking() {
  const ref = useFadeIn();

  return (
    <div ref={ref}>
      {/* Intro with photo */}
      <section className="section">
        <div className="fade-in">
          <span className="section__label">Engagements</span>
        </div>
        <h2 className="fade-in fade-in-delay-1 section__title">
          Speaking & Consulting
        </h2>

        <div className="speaking-hero">
          <div>
            <p
              className="fade-in fade-in-delay-2"
              style={{
                fontSize: "1.05rem",
                lineHeight: 1.85,
                marginBottom: "1rem",
              }}
            >
              As a behavioral scientist educated at Harvard and Yale, I apply
              academic research to practical solutions for decision-making and
              behavior change. I work with government agencies, nonprofits, and
              commercial organizations to help overcome the{" "}
              <em style={{ color: "var(--accent)", fontStyle: "normal" }}>
                intention-action gap
              </em>
              .
            </p>
            <p className="fade-in fade-in-delay-2">
              I also write a Psychology Today column called{" "}
              <a
                href="https://www.psychologytoday.com/us/contributors/ariella-kristal-phd"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontStyle: "italic" }}
              >
                Success by Design
              </a>
              .
            </p>
          </div>

          <div className="speaking-photo fade-in fade-in-delay-3">
            <img
              src="/ariella-speaking.jpg"
              alt="Ariella Kristal presenting at Columbia Business School"
            />
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* Topics */}
      <section className="section">
        <div className="fade-in">
          <span className="section__label">Featured Topics</span>
        </div>
        <div style={{ display: "grid", gap: "1.25rem", marginTop: "1.5rem" }}>
          {topics.map((topic, i) => (
            <div
              className={`card fade-in fade-in-delay-${i + 1}`}
              key={topic.title}
              style={{
                display: "grid",
                gridTemplateColumns: "auto 1fr auto",
                alignItems: "start",
                gap: "1.5rem",
              }}
            >
              <span className="topic-number">{topic.num}</span>
              <div>
                <h3 style={{ marginBottom: "0.5rem", fontSize: "1.2rem" }}>
                  {topic.title}
                </h3>
                <p style={{ fontSize: "0.9rem" }}>{topic.subtitle}</p>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "0.5rem",
                  flexWrap: "wrap",
                  justifyContent: "flex-end",
                  paddingTop: "0.5rem",
                }}
              >
                {topic.tags.map((tag) => (
                  <span
                    className="badge"
                    key={tag}
                    style={{ fontSize: "0.68rem" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* Expertise */}
      <section className="section">
        <div className="fade-in">
          <span className="section__label">Areas of Expertise</span>
        </div>
        <div
          className="fade-in fade-in-delay-1"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.6rem",
            marginTop: "1.25rem",
          }}
        >
          {expertise.map((item, i) => (
            <span
              className={i % 3 === 0 ? "badge" : "badge badge--sage"}
              key={item}
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* Contact CTA */}
      <section className="section fade-in fade-in-delay-2">
        <div className="cta-block">
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.5rem",
              fontWeight: 400,
              marginBottom: "0.75rem",
            }}
          >
            Interested in working together?
          </h3>
          <p style={{ marginBottom: "1.5rem", fontSize: "0.95rem" }}>
            For speaking or consulting inquiries
          </p>
          <a href="mailto:akristal@ucla.edu" className="btn">
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
}
