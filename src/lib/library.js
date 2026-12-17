import papers from '../data/papers.json'
import models from '../data/models.json'
import innovations from '../data/innovations.json'
import paths from '../data/paths.json'
import aspects from '../data/aspects.json'
const notes=import.meta.glob('../content/papers/*.md',{eager:true,query:'?raw',import:'default'})
export {papers,models,innovations,paths,aspects}
export const paperAspects=p=>[p.primaryAspect,...p.secondaryAspects]
export const aspectTitle=id=>aspects.find(a=>a.id===id)?.title||id
export const labels={done:'已讨论',reading:'学习中',pending:'待学习'}
export const note=id=>notes['../content/papers/'+id+'.md']||'# 暂无笔记'
export const matches=(x,q)=>JSON.stringify(x).toLowerCase().includes(q.trim().toLowerCase())
export const progress=p=>({done:p.milestones.filter(x=>x.status==='done').length,total:p.milestones.length})
export const sections=[['overview','研究总览'],['papers','论文知识库'],['models','数学模型库'],['innovation','创新方法库'],['map','技术路线图'],['progress','学习进度'],['writing','论文写作的语言技巧']]
