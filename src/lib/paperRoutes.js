// Keep category navigation in the hash so links can be bookmarked and history works.
export const paperListHref = (aspect='all') => aspect==='all' ? '#/papers' : '#/papers/aspect/'+encodeURIComponent(aspect)
export const paperDetailHref = (id,aspect='all') => paperListHref(aspect)+'/'+encodeURIComponent(id)
export function parsePaperRoute(parts,validAspects){
  if(parts[1]==='aspect'){
    if(!validAspects.includes(parts[2]) || parts.length>4) return {id:null,aspect:'all',invalid:true}
    return {id:parts[3]||null,aspect:parts[2],invalid:false}
  }
  return {id:parts[1]||null,aspect:'all',invalid:parts.length>2}
}
