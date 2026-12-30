import fixtures from './chapters.json' with { type: 'json' }

const street = {fr:'Depuis la rue', ar:'من الشارع'}
const windowView = {fr:'À la fenêtre', ar:'من النافذة'}
const rooftop = {fr:'Sur le toit', ar:'من السطح'}
const comparison = new Map([[25,street],[23,windowView],[24,rooftop]])

export function buildCatalog(source: typeof fixtures) {
  let start = 0
  const chapters = source.map(({ids,...labels}) => {
    const chapter = {...labels, ids, start, count:ids.length}
    start += ids.length
    return chapter
  })
  const records = chapters.flatMap(chapter => chapter.ids.map((id,offset) => ({
    id, chapter, position:chapter.start+offset,
    label:comparison.get(id) ?? [street,windowView,rooftop][(id-1)%3]!,
    poster:`/demo/${id-1}.jpg`, video:`/demo/${id-1}.mp4`
  })))
  const byId = new Map(records.map(record => [record.id, record]))
  if(byId.size !== records.length) throw new Error('Duplicate DHK identifier in catalog')
  const perspectives = Array.from(comparison.keys(), id => {
    const record = byId.get(id)
    if(!record) throw new Error(`Missing comparison fragment DHK-${id}`)
    return record
  })
  return {chapters,records,perspectives}
}

export const {chapters,records,perspectives} = buildCatalog(fixtures)
