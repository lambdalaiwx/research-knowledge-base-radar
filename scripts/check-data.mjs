import {readFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import {paperListHref,paperDetailHref,parsePaperRoute} from '../src/lib/paperRoutes.js'
const load=f=>JSON.parse(readFileSync(new URL('../src/data/'+f+'.json',import.meta.url),'utf8'))
const papers=load('papers'),models=load('models'),innovations=load('innovations'),paths=load('paths')
const aspects=load('aspects'),aspectIds=new Set(aspects.map(a=>a.id))
assert.equal(aspectIds.size,aspects.length)
for(const p of papers){assert.ok(aspectIds.has(p.primaryAspect),p.id+' missing primary aspect');assert.ok(Array.isArray(p.secondaryAspects));assert.equal(new Set(p.secondaryAspects).size,p.secondaryAspects.length);for(const a of p.secondaryAspects){assert.ok(aspectIds.has(a));assert.notEqual(a,p.primaryAspect)}assert.ok(typeof p.aspectReason==='string'&&p.aspectReason.trim().length>0)}
for(const group of [papers,models,innovations]){assert.equal(new Set(group.map(x=>x.id)).size,group.length);for(const x of group)assert.ok(['done','reading','pending'].includes(x.status))}
for(const p of papers){assert.ok(existsSync(new URL('../src/content/papers/'+p.id+'.md',import.meta.url)));for(const id of p.models)assert.ok(models.some(x=>x.id===id));for(const id of p.innovations)assert.ok(innovations.some(x=>x.id===id));for(const m of p.milestones)assert.ok(['done','reading','pending'].includes(m.status))}
for(const x of [...models,...innovations])for(const id of x.paperIds)assert.ok(papers.some(p=>p.id===id))
for(const g of paths)for(const id of g.ids)assert.ok(models.some(m=>m.id===id))
// Category navigation and legacy paper links must both resolve correctly.
const validAspects=[...aspectIds]
const parts=href=>href.replace(/^#\/?/,'').split('/').filter(Boolean)
assert.deepEqual(parsePaperRoute(parts(paperListHref()),validAspects),{id:null,aspect:'all',invalid:false})
for(const aspect of validAspects){
  assert.deepEqual(parsePaperRoute(parts(paperListHref(aspect)),validAspects),{id:null,aspect,invalid:false})
  for(const p of papers.filter(p=>p.primaryAspect===aspect||p.secondaryAspects.includes(aspect))){
    assert.deepEqual(parsePaperRoute(parts(paperDetailHref(p.id,aspect)),validAspects),{id:p.id,aspect,invalid:false})
  }
}
for(const p of papers)assert.deepEqual(parsePaperRoute(parts(paperDetailHref(p.id)),validAspects),{id:p.id,aspect:'all',invalid:false})
assert.equal(parsePaperRoute(['papers','aspect','invalid'],validAspects).invalid,true)
console.log('Data and paper navigation checks passed')
// Writing cards must remain reachable from stable URLs and point to real papers.
const writing=load('writing')
assert.ok(writing.length)
assert.equal(new Set(writing.map(w=>w.id)).size,writing.length)
for(const w of writing){
  assert.match(w.id,/^W\d{3}$/)
  for(const key of ['title','category','pattern','meaning','before','after','tip','location'])
    assert.ok(w[key]?.trim(),w.id+' missing '+key)
  assert.ok(w.paperIds.length && w.paperIds.every(id=>papers.some(p=>p.id===id)),w.id)
}
for(const p of papers){
  const note=readFileSync(new URL('../src/content/papers/'+p.id+'.md',import.meta.url),'utf8')
  for(const [,id] of note.matchAll(/#\/writing\/(W\d+)/g))
    assert.ok(writing.some(w=>w.id===id&&w.paperIds.includes(p.id)),p.id+' missing '+id)
}
console.log('Writing cards and paper references checked')
