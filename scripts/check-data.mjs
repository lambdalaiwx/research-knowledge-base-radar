import {readFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const load=f=>JSON.parse(readFileSync(new URL('../src/data/'+f+'.json',import.meta.url),'utf8'))
const papers=load('papers'),models=load('models'),innovations=load('innovations'),paths=load('paths')
const aspects=load('aspects'),aspectIds=new Set(aspects.map(a=>a.id))
assert.equal(aspectIds.size,aspects.length)
for(const p of papers){assert.ok(aspectIds.has(p.primaryAspect),p.id+' missing primary aspect');assert.ok(Array.isArray(p.secondaryAspects));assert.equal(new Set(p.secondaryAspects).size,p.secondaryAspects.length);for(const a of p.secondaryAspects){assert.ok(aspectIds.has(a));assert.notEqual(a,p.primaryAspect)}assert.ok(typeof p.aspectReason==='string'&&p.aspectReason.trim().length>0)}
for(const group of [papers,models,innovations]){assert.equal(new Set(group.map(x=>x.id)).size,group.length);for(const x of group)assert.ok(['done','reading','pending'].includes(x.status))}
for(const p of papers){assert.ok(existsSync(new URL('../src/content/papers/'+p.id+'.md',import.meta.url)));for(const id of p.models)assert.ok(models.some(x=>x.id===id));for(const id of p.innovations)assert.ok(innovations.some(x=>x.id===id));for(const m of p.milestones)assert.ok(['done','reading','pending'].includes(m.status))}
for(const x of [...models,...innovations])for(const id of x.paperIds)assert.ok(papers.some(p=>p.id===id))
for(const g of paths)for(const id of g.ids)assert.ok(models.some(m=>m.id===id))
console.log('Data checks passed')
