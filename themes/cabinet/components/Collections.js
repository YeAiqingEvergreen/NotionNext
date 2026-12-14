import SmartLink from '@/components/SmartLink'
import { Reveal } from '../../evergreen/components/Motion'
import { plateFor, plates, image, photo } from '../config'

export function Heading({ title, english, children, level: Tag = 'h1' }) {
  return (
    <Reveal as='header' className='cab-heading'>
      <Tag>
        <span lang='en'>{english}</span>
        {title}
      </Tag>
      {children}
    </Reveal>
  )
}

export function Framed({ src, frame, focus }) {
  return (
    <span className={'cab-frame cab-' + frame}>
      <span className='cab-window'>
        <img
          loading='lazy'
          src={src}
          alt=''
          style={{ objectPosition: focus }}
        />
      </span>
      <img loading='lazy' alt='' src={image(frame)} className='cab-gilt' />
    </span>
  )
}

export function CollectionPhoto({ name }) {
  const [, file, frame, focus] = plateFor(name)
  return <Framed frame={frame} focus={focus} src={photo(file)} />
}

export function CollectionGrid({ categories, emptyCategories = [] }) {
  const options = new Map(categories?.map(c => [c.name, c]))
  for (const name of emptyCategories) {
    if (plates.has(name) && !options.has(name))
      options.set(name, { name, count: 0 })
  }
  const names = [...new Set([...plates.keys(), ...options.keys()])].filter(n =>
    options.has(n)
  )
  return (
    <Reveal stagger className='cab-wall'>
      {names.map((name, i) => (
        <SmartLink
          className='cab-portrait'
          key={name}
          href={'/category/' + encodeURIComponent(name)}
        >
          <CollectionPhoto name={name} />
          <span className='cab-caption'>{name}</span>
          <i lang='en'>{plateFor(name)[0]}</i>
          <small>
            Fig. {String(i + 1).padStart(2, '0')}　/　{options.get(name).count}{' '}
            篇
          </small>
        </SmartLink>
      ))}
    </Reveal>
  )
}
