import { useFadeIn } from "../hooks/useFadeIn.ts";

export default function Research() {
  const ref = useFadeIn();

  return (
    <div ref={ref}>
      <section className="section">
        <div className="fade-in">
          <span className="section__label">Academic Work</span>
        </div>
        <h2 className="fade-in fade-in-delay-1 section__title">Research</h2>
        <p
          className="fade-in fade-in-delay-2"
          style={{
            maxWidth: "600px",
            fontSize: "1.05rem",
            lineHeight: 1.85,
            marginBottom: "2.5rem",
          }}
        >
          A visualization of my academic research statement as a word cloud,
          reflecting the themes and concepts central to my work.
        </p>

        <div className="wordcloud-container fade-in fade-in-delay-3">
          <img
            src="/research-wordcloud.jpg"
            alt="Research word cloud showing key themes: commitment, people, strategies, self-control, organizations, goals, willpower, biases"
          />
          <div className="wordcloud-fade" />
        </div>
      </section>

      <hr className="divider" />

      {/* Research themes */}
      <section className="section fade-in fade-in-delay-4">
        <span className="section__label">Key Themes</span>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.25rem",
            marginTop: "1.5rem",
          }}
        >
          {[
            {
              title: "Choice Architecture",
              text: "How environments can be structured to help people achieve their goals.",
            },
            {
              title: "Goal Pursuit & Self-Control",
              text: "Why people hesitate to adopt effective, evidence-based strategies.",
            },
            {
              title: "Behavioral Policy",
              text: "Applying behavioral science to public policy through field experiments.",
            },
          ].map((item) => (
            <div className="card" key={item.title}>
              <h3 style={{ fontSize: "1.1rem", marginBottom: "0.6rem" }}>
                {item.title}
              </h3>
              <p style={{ fontSize: "0.88rem" }}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
