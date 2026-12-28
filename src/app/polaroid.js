/* eslint-disable @next/next/no-img-element */
export default function Polaroid({ src, note, alt = "" }) {
  return (
    <figure className="polaroid">
      <img src={src} alt={alt} draggable={false} />
      <figcaption>{note}</figcaption>
    </figure>
  );
}
