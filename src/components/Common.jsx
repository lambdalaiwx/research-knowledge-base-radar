import React from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import {labels,progress} from '../lib/library.js'
export const Status=({status})=><span className={'status '+status}>{labels[status]||status}</span>
export const Heading=({title,subtitle})=><header><div className="eyebrow">RESEARCH / KNOWLEDGE BASE</div><h1>{title}</h1><p className="muted">{subtitle}</p></header>
export function ProgressBar({paper}){const {done,total}=progress(paper);return <div><div className="split muted small"><span>已讨论阶段</span><span>{done} / {total}</span></div><progress value={done} max={total||1}/></div>}
export const PaperLink=({id,children})=><a href={'#/papers/'+id}>{children||id}</a>
export const Note=({content})=><article className="markdown"><Markdown remarkPlugins={[remarkGfm,remarkMath]} rehypePlugins={[rehypeKatex]}>{content}</Markdown></article>
export const Search=({value,onChange})=><input type="search" aria-label="搜索" placeholder="搜索标题、编号、关键词…" value={value} onChange={e=>onChange(e.target.value)}/>
export const Empty=()=><p className="panel muted">没有匹配的条目。</p>
