import test from 'node:test'
import assert from 'node:assert/strict'
import {buildCatalog} from '../src/catalog.ts'
import fixtures from '../src/chapters.json' with {type:'json'}
import {branches,hubs,stars} from '../src/sky.ts'

test('every fragment follows an acyclic branch to its own chapter', () => {
  const parents = new Map(branches.map(({star,parent})=>[star,parent]))
  assert.equal(new Set(stars.map(s=>`${s.x},${s.y}`)).size,stars.length)
  for(const star of stars) {
    const visited = new Set()
    let node = star
    while(parents.has(node)) {
      assert(!visited.has(node),`Cycle at DHK-${node.record.id}`)
      visited.add(node)
      node = parents.get(node)
    }
    assert(hubs.includes(node))
    assert.equal(node.chapter,star.record.chapter)
  }
})

test('reordering does not reassign viewpoints, media or chapter counts', () => {
  const original = buildCatalog(fixtures)
  const reordered = buildCatalog(fixtures.map(c=>({...c,ids:c.ids.toReversed()})))
  const identity = ({id,label,video,poster}) => ({id,label,video,poster})
  assert.deepEqual(reordered.perspectives.map(identity), original.perspectives.map(identity))
  assert.deepEqual(reordered.chapters.map(c=>c.count), original.chapters.map(c=>c.count))
  for(const item of reordered.perspectives) {
    assert.equal(reordered.records[item.position],item)
    assert.notEqual(original.records[item.position].id,item.id)
  }
})

test('invalid catalog edits cannot silently break the link set', () => {
  assert.throws(()=>buildCatalog([...fixtures,fixtures[0]]),/Duplicate/)
  assert.throws(()=>buildCatalog(fixtures.slice(0,2)),/Missing comparison/)
})
