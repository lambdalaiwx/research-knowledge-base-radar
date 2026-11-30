import React from 'react'
import {sections} from '../lib/library.js'
export default function Sidebar({page}){return <aside className="sidebar"><div className="brand"><span className="logo">R</span><div><strong>Research Atlas</strong><small>科研知识库 / V0.1</small></div></div><nav aria-label="主导航">{sections.map(([key,label],i)=><a key={key} href={'#/'+key} aria-current={page===key?'page':undefined} className={page===key?'active':''}><span>{String(i+1).padStart(2,'0')}</span>{label}</a>)}</nav><div className="side-footer">知识沉淀 · 持续迭代</div></aside>}
