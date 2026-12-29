// A project picture. When the card or link around it is engaged, it is outlined like a selected layer.
export default function Screenshot({ src, alt }) {
  return (
    <span className="select">
      <span className="block overflow-hidden rounded-card border border-mist">
        <img src={src} alt={alt} width="1200" height="750" loading="lazy" className="block aspect-[16/10] w-full object-cover object-top" />
      </span>
    </span>
  )
}
