import test from 'node:test'
import assert from 'node:assert/strict'
import {buildCatalog} from '../src/catalog.ts'
import fixtures from '../src/chapters.json' with {type:'json'}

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
