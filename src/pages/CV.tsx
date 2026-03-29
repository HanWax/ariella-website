import { useFadeIn } from "../hooks/useFadeIn.ts";

export default function CV() {
  const ref = useFadeIn();

  return (
    <div ref={ref}>
      <section className="section">
        <div className="fade-in">
          <span className="section__label">Academic Record</span>
        </div>
        <h2 className="fade-in fade-in-delay-1 section__title">
          Curriculum Vitae
        </h2>

        <div
          className="fade-in fade-in-delay-2"
          style={{ display: "flex", gap: "1rem", marginBottom: "2.5rem" }}
        >
          <a href="/kristal-cv.pdf" download className="btn">
            <span>Download PDF</span>
            <span style={{ fontSize: "1rem" }}>&darr;</span>
          </a>
        </div>

        <div className="pdf-embed fade-in fade-in-delay-3">
          <iframe src="/kristal-cv.pdf" title="Ariella Kristal CV" />
        </div>
      </section>
    </div>
  );
}
