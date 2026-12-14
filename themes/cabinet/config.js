export { default } from '../evergreen/config'

const art = '/cabinet/'
const photos = '/evergreen/editorial/'
export const image = name => art + name + '.webp'
export const photo = name => photos + name + '.webp'

export const desk = {
  wide: image('office'),
  narrow: image('office-narrow'),
  portrait: photo('herbarium'),
  detail: photo('pen-detail'),
  study: photo('drawer'),
  journal: photo('folio'),
  watch: image('pocket-watch'),
  seal: image('wax'),
  flower: image('rose'),
  morpho: image('morpho')
}

// Caption, photograph, frame, focal point. The catalogue itself comes from Notion.
const altar = ['Relics of the Altar', 'ruins', 'arch', '50% 43%']
export const plates = new Map([
  ['帷幕之内', ['Behind the Curtain', 'curtain', 'rococo', '50% 50%']],
  ['水下花园', ['The Sunken Garden', 'garden', 'oval', '51% 50%']],
  ['尘封书柜', ['The Dusty Bookshelf', 'library', 'walnut', '40% 50%']],
  ['诗文残章', ['Fragments of Verse', 'manuscript', 'oval', '61% 50%']],
  ['祭坛遗骸', altar],
  ['祭坛遗迹', altar],
  ['布告殿堂', ['The Bulletin Hall', 'scroll', 'rococo', '60% 40%']]
])
export const plateFor = name =>
  plates.get(name) || ['Collection', 'herbarium', 'walnut', 'center']
