import React, {useState} from 'react'
import entries from '../data/writing.json'
import {Heading, PaperLink, Search, Empty} from '../components/Common.jsx'
import {matches} from '../lib/library.js'

const categories = [...new Set(entries.map(item => item.category))]

function WritingCard({item, detail}) {
  return <article className="panel writing-card">
    <div className="split">
      <span className="eyebrow">{item.id} · {item.category}</span>
      <span className="small muted">
        {item.paperIds.map(id => <PaperLink key={id} id={id}/>)} · {item.location}
      </span>
    </div>
    <h2>{detail ? item.title : <a href={'#/writing/'+item.id}>{item.title}</a>}</h2>
    <div className="checkpoint">
      <strong lang="en">{item.pattern}</strong>
      <div>{item.meaning}</div>
    </div>
    {item.excerpt && <p className="small muted">原文短语　<q lang="en">{item.excerpt}</q></p>}
    <dl>
      <dt>初稿</dt><dd lang="en">{item.before}</dd>
      <dt className="revision">建议改写</dt><dd lang="en">{item.after}</dd>
    </dl>
    <p className="writing-tip">{item.tip}</p>
  </article>
}

export default function Writing({id}) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const rows = entries.filter(item => id ? item.id === id :
    (!category || item.category === category) && matches(item, query))
  return <>
    <Heading title="论文写作的语言技巧" subtitle="从原文短语学习如何把主张写得准确。初稿与改写均为教学例句。"/>
    {id ? <a href="#/writing">← 全部写作技巧</a> :
      <div className="toolbar writing-toolbar">
        <Search value={query} onChange={setQuery}/>
        <select aria-label="写作场景" value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">全部写作场景</option>
          {categories.map(name => <option key={name}>{name}</option>)}
        </select>
        <span className="muted small" role="status">共 {rows.length} 条</span>
      </div>}
    <div className={id ? 'writing-detail' : 'knowledge-grid'}>
      {rows.length ? rows.map(item => <WritingCard key={item.id} item={item} detail={!!id}/>) : <Empty/>}
    </div>
  </>
}
