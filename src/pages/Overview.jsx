import React from 'react'
import {papers,models,innovations} from '../lib/library.js'
import {Heading,Status,ProgressBar,PaperLink} from '../components/Common.jsx'

const readingTypes=[
  ['理论基础','定义、数学模型、基本假设、适用边界'],
  ['领域综述','研究脉络、技术分类、代表性成果'],
  ['方法论文','研究问题、方法、原创贡献及证据'],
  ['实验研究','评价指标、实验结论、可信度与限制']
]
const reviewFields=[
  ['Problem','研究问题'],['Prior work','已有研究'],['Model','数学模型与假设'],
  ['Method','方法与已有技术的区别'],['Contribution','作者声称的贡献'],
  ['Evidence','实验证据与评价指标'],['Limitation','结论边界'],['Level','发表平台与论证质量']
]
const levels=[
  ['L1','初筛：摘要与结论'],['L2','泛读：整体逻辑与主要证据'],
  ['L3','选择性精读：关键模型与实验'],['L4','独立推导或公开民用教学复现']
]
export default function Overview(){
  return <>
    <Heading title="研究总览" subtitle="从论文阅读到可追溯的知识网络。"/>
    <div className="stats">{[['收录论文',papers.length],['阅读中',papers.filter(x=>x.status==='reading').length],['数学条目',models.length],['创新方法',innovations.length]].map(([label,n])=><div className="panel stat" key={label}><span>{label}</span><strong>{String(n).padStart(2,'0')}</strong></div>)}</div>
    {papers.filter(p=>p.status==='reading').map(p=><section className="panel resume" key={p.id}><div className="split"><div className="eyebrow">CONTINUE READING / {p.id}</div><Status status={p.status}/></div><h2>{p.title}</h2><p>{p.checkpoint}</p><ProgressBar paper={p}/><PaperLink id={p.id}>继续阅读 ↗</PaperLink></section>)}
    <section className="panel"><div className="eyebrow">STAGE 02 / 问题驱动</div><h2>第二阶段 · 应用研究与科研论证</h2><p>第一轮经典理论学习已归档。后续根据阅读目的选择文献类型及深度，理解研究问题、数学假设、原创贡献与实验证据；不以读完全部理论为开始实践的前提。</p><div className="pipeline">{['理解问题','阅读原文','辨析模型','评价贡献','核对证据','记录断点'].map((x,i)=><div key={x}><small>0{i+1}</small>{x}</div>)}</div></section>
    <section className="panel"><h2>文献分类与阅读层级</h2>{readingTypes.map(([t,d])=><p key={t}><strong>{t}：</strong>{d}</p>)}<hr/>{levels.map(([t,d])=><p key={t}><strong>{t}：</strong>{d}</p>)}</section>
    <section className="panel"><h2>应用型论文分析卡片</h2>{reviewFields.map(([t,d])=><p key={t}><strong>{t}：</strong>{d}</p>)}</section>
    <section className="panel"><h2>科研认识检查</h2><ul><li>区分样本规模、数据多样性和泛化能力。</li><li>数学模型包含基本假设，需理解其适用边界。</li><li>首次使用成熟技术不自动构成原创贡献。</li><li>区分工程价值、学术新颖性与证据充分性。</li><li>区分作者主张、已验证结果与尚未验证的设想。</li></ul><p>当前阅读断点：P001–P003 已完成第一轮选择性阅读；下一篇由学习者提供。个人评价与未公开项目资料不纳入公开知识库。</p></section>
  </>
}
