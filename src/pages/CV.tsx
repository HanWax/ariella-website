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
          <a href="/cv.pdf" download className="btn">
            <span>Download PDF</span>
            <span style={{ fontSize: "1rem" }}>&darr;</span>
          </a>
        </div>

        <div className="pdf-embed pdf-embed--native fade-in fade-in-delay-3">
          <iframe src="/cv.pdf" title="Ariella Kristal CV" />
        </div>
        <div className="pdf-embed pdf-embed--mobile fade-in fade-in-delay-3">
          <iframe
            src="https://docs.google.com/gview?embedded=true&url=https://ariella-website.vercel.app/cv.pdf"
            title="Ariella Kristal CV"
          />
        </div>
      </section>
    </div>
  );
}
