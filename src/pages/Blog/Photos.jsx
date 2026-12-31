//One photo fills the column, more sit two across
const Photos = ({ photos }) => (
  <div className={'blog-photos' + (photos.length > 1 ? ' pair' : '')}>
    {photos.map(({ src, alt, caption }) => (
      <figure key={src}>
        <img src={src} alt={alt} loading='lazy' />
        <figcaption>{caption}</figcaption>
      </figure>
    ))}
  </div>
)

export default Photos
