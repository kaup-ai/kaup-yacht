// Match source file numbers, not carousel offsets. The cover may change
// independently and some brochure pages are withheld from display.
const views = {
  exterior: { zh: '外观', en: 'Exterior' },
  deck: { zh: '甲板', en: 'Deck' },
  helm: { zh: '驾驶区', en: 'Helm' },
  interior: { zh: '内饰', en: 'Interior' },
  saloon: { zh: '会客区', en: 'Saloon' },
  cabins: { zh: '客舱与卫浴', en: 'Cabins & heads' },
  profile: { zh: '侧视图', en: 'Profile' },
  plans: { zh: '布置图', en: 'Plans' },
  details: { zh: '细节', en: 'Details' },
  colors: { zh: '其他配色', en: 'Colours' },
  seats: { zh: '座位', en: 'Seating' },
  machinery: { zh: '动力设备', en: 'Machinery' },
}
type View = keyof typeof views
type Chapter = [start: number, end: number, key: View]
const chapters: Record<string, Chapter[]> = {
  'ow-s90': [
    [1, 5, 'exterior'],
    [6, 7, 'deck'],
    [8, 12, 'interior'],
    [13, 14, 'helm'],
    [15, 30, 'cabins'],
    [31, 31, 'profile'],
    [32, 35, 'plans'],
  ],
  'ow-s60': [
    [1, 2, 'exterior'],
    [5, 6, 'exterior'],
    [8, 11, 'exterior'],
    [54, 54, 'exterior'],
    [7, 7, 'helm'],
    [12, 22, 'deck'],
    [23, 31, 'saloon'],
    [32, 38, 'cabins'],
    [39, 49, 'interior'],
    [3, 4, 'plans'],
    [50, 53, 'plans'],
  ],
  'ow-x62': [
    [2, 2, 'exterior'],
    [3, 4, 'saloon'],
    [5, 9, 'cabins'],
    [10, 10, 'exterior'],
    [11, 16, 'plans'],
  ],
  'ow-53': [
    [2, 5, 'exterior'],
    [6, 7, 'saloon'],
    [8, 11, 'cabins'],
    [12, 15, 'plans'],
    [16, 16, 'exterior'],
  ],
  'xigang-115': [
    [1, 1, 'exterior'],
    [2, 2, 'helm'],
    [3, 3, 'saloon'],
    [4, 5, 'cabins'],
    [6, 6, 'interior'],
    [7, 7, 'deck'],
  ],
  'haifa-qw620': [
    [1, 4, 'exterior'],
    [5, 6, 'helm'],
    [7, 8, 'details'],
    [9, 13, 'colors'],
    [14, 16, 'seats'],
    [17, 18, 'details'],
  ],
  'grandsea-hd-2400': [
    [1, 1, 'exterior'],
    [2, 2, 'seats'],
  ],
  'grandsea-hd-190a': [
    [1, 1, 'exterior'],
    [2, 2, 'helm'],
  ],
  'grandsea-hd-f40b': [
    [1, 1, 'exterior'],
    [2, 2, 'helm'],
  ],
  'haifa-w420e-ob': [
    [1, 1, 'machinery'],
    [2, 2, 'helm'],
    [3, 3, 'exterior'],
  ],
  'haifa-w420e-io': [
    [1, 1, 'exterior'],
    [2, 2, 'machinery'],
    [3, 3, 'exterior'],
  ],
}
export function galleryView(id: string, src: string) {
  const index = Number(src.match(/-(\d+)\.webp$/)?.[1])
  const key = chapters[id]?.find(([first, last]) => first <= index && index <= last)?.[2]
  if (key) return { key, name: views[key] }
}
export function galleryJumps(id: string, images: string[]) {
  if (images.length < 7) return []
  return Object.entries(views).flatMap(([key, name]) => {
    const index = images.findIndex((src) => galleryView(id, src)?.key === key)
    return index < 0 ? [] : [{ key, name, index }]
  })
}
