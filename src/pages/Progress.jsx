import React from 'react'
import {papers} from '../lib/library.js'
import {Heading,Status,ProgressBar,PaperLink} from '../components/Common.jsx'
export default function Progress(){return <><Heading title="学习进度" subtitle="真实记录已讨论、学习中、待学习的阶段。"/>{papers.map(p=><section className="panel" key={p.id}><div className="split"><h2><PaperLink id={p.id}>{p.id} · {p.title}</PaperLink></h2><Status status={p.status}/></div><ProgressBar paper={p}/><ol className="milestones">{p.milestones.map(m=><li key={m.title}>{m.title}<Status status={m.status}/></li>)}</ol><div className="checkpoint"><div className="eyebrow">NEXT / 阅读断点</div><p>{p.checkpoint}</p></div></section>)}</>}
