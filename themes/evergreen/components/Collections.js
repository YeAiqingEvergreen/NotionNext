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

export function Plate({ name }) {
  return (
    <img
      className="eg-plate"
      src={'/evergreen/' + plateFor(name)[1] + '.svg'}
      alt=""
      width="240"
      height="116"
    />
  )
}

export function CollectionGrid({ categories = [] }) {
  return (
    <Reveal stagger className="eg-grid">
      {categories?.map(({ name, count }, index) => (
        <SmartLink
          className="eg-card"
          key={name}
          href={'/category/' + encodeURIComponent(name)}
        >
          <div className="eg-card-meta">
            <span>COLL. {String(index + 1).padStart(2, '0')}</span>
            <span>{count} 篇</span>
          </div>
          <Plate name={name} />
          <h3>{name}</h3>
          <i lang="en">{plateFor(name)[0]}</i>
          <span className="eg-access">
            查阅馆藏 <span aria-hidden="true">⟶</span>
          </span>
        </SmartLink>
      ))}
    </Reveal>
  )
}
