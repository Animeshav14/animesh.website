export default function Portrait() {
  return (
    <figure className="portrait">
      <picture>
        <source
          type="image/webp"
          srcSet="/assets/portrait-480.webp 480w, /assets/portrait-960.webp 960w"
          sizes="(min-width: 60rem) 20rem, 8rem"
        />
        <img
          src="/assets/portrait-480.jpg"
          srcSet="/assets/portrait-480.jpg 480w, /assets/portrait-960.jpg 960w"
          sizes="(min-width: 60rem) 20rem, 8rem"
          width="480"
          height="600"
          alt="Animesh Shrestha, in sunglasses, on a bridge above a highway with the Atlanta skyline behind him."
        />
      </picture>
      <figcaption>Atlanta, looking toward downtown.</figcaption>
    </figure>
  );
}
