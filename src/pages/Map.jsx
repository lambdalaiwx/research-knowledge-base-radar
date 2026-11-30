import React from 'react'
import {models,paths,papers} from '../lib/library.js'
import {Heading,Status,PaperLink} from '../components/Common.jsx'
export default function Map(){return <><Heading title="技术路线图" subtitle="按通用数学知识的学习顺序组织，非原文技术图。"/><section className="panel"><div className="map-root">数学与系统基础</div><div className="map-line"/><div className="map-grid">{paths.map(g=><div key={g.title} className="map-group"><h3>{g.title}</h3>{g.ids.map(id=>{const m=models.find(x=>x.id===id);return m?<a className="map-node" href={'#/models/'+id} key={id}>{m.title}<Status status={m.status}/></a>:null})}</div>)}</div></section><section className="panel"><h2>关联论文</h2>{papers.map(p=><p key={p.id}><PaperLink id={p.id}>{p.id} · {p.title}</PaperLink></p>)}</section></>}
