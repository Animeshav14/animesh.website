export default function DiasporaArt() {
  return (
    <figure className="art art-poster">
      <a
        className="poster-thumb"
        href="/assets/shrestha_animesh_rimmes_poster.pdf"
        target="_blank"
        rel="noopener"
      >
        <span className="sr-only">Open the poster as a PDF (opens in new tab)</span>
        <picture>
          <source type="image/webp" srcSet="/assets/poster-thumb.webp" />
          <img
            src="/assets/poster-thumb.jpg"
            width="1080"
            height="702"
            loading="lazy"
            decoding="async"
            alt="The research poster: abstract, data, results with charts of visas, income, occupation and state of residence, conclusions, and references."
          />
        </picture>
      </a>
      <figcaption>
        Poster, Georgia State Undergraduate Research Conference, April 2025. Opens the full PDF.
      </figcaption>
    </figure>
  );
}
