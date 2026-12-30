import { chapters, records } from './catalog.ts'

// Editorial coordinates on a 100 × 66 plate. The fourth value is depth,
// not importance. A parent of zero attaches a branch to its chapter heading.
type Site = [id:number, x:number, y:number, depth:number, parent:number]
const sites: Site[] = [
  [1,16,19,1,0], [2,7,12,-1,1], [3,5,24,0,1], [4,15,30,-1,3],
  [5,26,25,0,1], [6,37,20,1,5], [7,46,12,-1,6], [8,35,6,0,7],

  [9,28,45,1,0], [10,18,42,-1,9], [11,9,37,0,10], [12,5,49,1,10],
  [13,13,55,-1,12], [14,22,60,0,13], [15,31,55,-1,9], [16,39,61,1,15],
  [17,44,51,0,15], [18,37,43,-1,17], [19,46,37,1,18], [20,38,31,0,19],
  [21,53,57,-1,17], [22,60,62,0,21],

  [23,72,30,1,0], [24,60,25,0,23], [25,81,20,1,23], [26,93,15,0,25],
  [27,85,6,-1,26], [28,73,10,0,25], [29,60,7,1,28], [30,55,16,-1,29],
  [31,50,24,0,24], [32,56,34,-1,24], [33,64,41,1,32], [34,55,47,0,33],
  [35,66,53,-1,33], [36,76,60,1,35], [37,86,54,0,36], [38,94,59,-1,37],
  [39,94,45,1,37], [40,83,39,-1,39], [41,88,30,0,40], [42,96,25,-1,41]
]

const headings = [[23,9],[27,34],[69,21]] as const
export const hubs = chapters.map((chapter,i) => {
  const [x,y] = headings[i]!
  return {chapter,x,y,z:0}
})
export const stars = records.map(record => {
  const site = sites.find(([id])=>id===record.id)
  if(!site) throw new Error(`Missing constellation position for DHK-${record.id}`)
  const [,x,y,z,parent] = site
  return {record,x,y,z,parent}
})
export const branches = stars.map(star => {
  const parent = star.parent === 0
    ? hubs.find(h=>h.chapter===star.record.chapter)
    : stars.find(s=>s.record.id===star.parent)
  if(!parent) throw new Error(`Missing branch for DHK-${star.record.id}`)
  return {star,parent}
})
