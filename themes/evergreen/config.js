const altarPlate = ['Ruins of the Altar', 'ruins']

export const collectionPlates = new Map([
  ['帷幕之内', ['Behind the Curtain', 'curtain']],
  ['水下花园', ['The Submerged Garden', 'garden']],
  ['尘封书柜', ['The Dusty Bookshelf', 'library']],
  ['诗文残章', ['Literary Fragments', 'manuscript']],
  ['祭坛遗骸', altarPlate],
  ['祭坛遗迹', altarPlate],
  ['布告殿堂', ['The Bulletin Hall', 'scroll']]
])

export function plateFor(name) {
  return collectionPlates.get(name) || ['', 'sprig']
}

export default {
  EVERGREEN_ENGLISH_TITLE: "Evergreen's Office",
  EVERGREEN_MENU_ARCHIVE: true,
  EVERGREEN_MENU_CATEGORY: true,
  EVERGREEN_MENU_TAG: true
}
