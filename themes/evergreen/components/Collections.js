import { Reveal } from './Motion'
import SmartLink from '@/components/SmartLink'
import { plateFor } from '../config'

export function Heading({
  title,
  english,
  children,
  level: HeadingTag = 'h1'
}) {
  return (
    <Reveal as="header" className="eg-heading">
      <div>
        <HeadingTag>{title}</HeadingTag>
        {english && <i lang="en">{english}</i>}
      </div>
      {children}
    </Reveal>
  )
}

export function CollectionPhoto({ name }) {
  const plate = plateFor(name)[1]
  const image = plate === 'sprig' ? 'herbarium' : plate
  return (
    <img
      className="eg-collection-photo"
      src={'/evergreen/editorial/' + image + '.webp'}
      alt=""
      width="400"
      height="400"
      loading="lazy"
    />
  )
}

export function CollectionGrid({ categories = [] }) {
  return (
    <Reveal stagger className="eg-grid">
      {categories?.map(({ name, count }) => (
        <SmartLink
          className="eg-card"
          key={name}
          href={'/category/' + encodeURIComponent(name)}
        >
          <div className="eg-card-photo">
            <CollectionPhoto name={name} />
          </div>
          <div className="eg-card-caption">
            <span className="eg-card-meta">{count} 篇</span>
            <h3>{name}</h3>
            {plateFor(name)[0] && <i lang="en">{plateFor(name)[0]}</i>}
            <span className="eg-access" aria-hidden="true">
              ⟶
            </span>
          </div>
        </SmartLink>
      ))}
    </Reveal>
  )
}
