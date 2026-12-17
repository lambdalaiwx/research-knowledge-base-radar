import React from 'react'
import {papers,models,innovations,aspects,paperAspects} from '../lib/library.js'
import {paperListHref} from '../lib/paperRoutes.js'
import {Heading,Status,ProgressBar,PaperLink} from '../components/Common.jsx'

const reviewFields=[
  ['Problem','研究问题'],['Prior work','已有研究'],['Model','数学模型与假设'],
  ['Method','方法与已有技术的区别'],['Contribution','作者声称的贡献'],
  ['Evidence','实验证据与评价指标'],['Limitation','结论边界'],['Level','发表平台与论证质量']
]
const contributionFields=[
  [
    "Problem",
    "作者定义了什么研究问题？"
  ],
  [
    "Assumption",
    "研究建立在哪些假设之上？"
  ],
  [
    "Prior Work",
    "哪些知识和方法已经存在？"
  ],
  [
    "Contribution",
    "作者声称的原创贡献是什么？"
  ],
  [
    "Evidence",
    "哪些证据支持作者的主张？"
  ],
  [
    "Limitation",
    "哪些结论尚未得到证明？"
  ],
  [
    "Reproducibility",
    "实验描述是否充分、可核查？"
  ]
]
const levels=[
  ['L1','初筛：摘要与结论'],['L2','泛读：整体逻辑与主要证据'],
  ['L3','选择性精读：关键模型与实验'],['L4','独立推导或公开民用教学复现']
]
export default function Overview(){
  return <>
    <Heading title="研究总览" subtitle="从论文阅读到可追溯的知识网络。"/>
    <div className="stats">{[['收录论文',papers.length],['阅读中',papers.filter(x=>x.status==='reading').length],['数学条目',models.length],['创新方法',innovations.length]].map(([label,n])=><div className="panel stat" key={label}><span>{label}</span><strong>{String(n).padStart(2,'0')}</strong></div>)}</div>
    <div className="split study-links">
      <a href="#/writing">论文写作的语言技巧 →</a>
      <PaperLink id="P026">P026 · RadarML 精读笔记 →</PaperLink>
    </div>
    {papers.filter(p=>p.status==='reading').map(p=><section className="panel resume" key={p.id}><div className="split"><div className="eyebrow">CONTINUE READING / {p.id}</div><Status status={p.status}/></div><h2>{p.title}</h2><p>{p.checkpoint}</p><ProgressBar paper={p}/><PaperLink id={p.id}>继续阅读 ↗</PaperLink></section>)}
    <section className="panel"><div className="eyebrow">READING FRAMEWORK / 问题驱动</div><h2>文献学习方法</h2><p>理论、领域现状、方法与实验是并行的阅读侧重，不是先后阶段。按问题选择文献，可随时回到基础理论。文献主分类、辅助分类、阅读层级和进度分别记录。</p><div className="pipeline">{['理解问题','阅读原文','辨析模型','评价贡献','核对证据','记录断点'].map((x,i)=><div key={x}><small>0{i+1}</small>{x}</div>)}</div></section>
    <section className="panel"><h2>四个文献侧重方面</h2><p className="muted small">点击任意卡片，查看该侧重下的全部关联论文。主、辅助分类均计入关联篇数，因此各分类计数不可相加作为总数。</p><div className="aspect-grid">{aspects.map(a=><a className="aspect-tile aspect-link" href={paperListHref(a.id)} key={a.id} aria-label={a.title+"：查看关联论文"}><span className="eyebrow">{a.english}</span><h3>{a.title}</h3><p>{a.description}</p><strong>{papers.filter(p=>p.primaryAspect===a.id).length} 主分类 · {papers.filter(p=>paperAspects(p).includes(a.id)).length} 关联篇</strong><span className="aspect-cta">查看论文 <span aria-hidden="true">→</span></span></a>)}</div></section><section className="panel"><h2>独立阅读层级</h2>{levels.map(([t,d])=><p key={t}><strong>{t}：</strong>{d}</p>)}</section>
    <section className="panel"><h2>应用型论文分析卡片</h2>{reviewFields.map(([t,d])=><p key={t}><strong>{t}：</strong>{d}</p>)}</section>
    <section className="panel"><div className="eyebrow">CONTRIBUTION REVIEW</div><h2>学术贡献分析卡片</h2><p>与原有数学模型学习卡片互补，重点用于现代公开文献的学术论证评价。</p>{contributionFields.map(([t,d])=><p key={t}><strong>{t}：</strong>{d}</p>)}<p className="muted small">区分作者主张、原文证据和阅读者判断；记录原文位置，证据不足时标记待核查，不把未验证内容当作结论。</p></section>
    <section className="panel"><h2>科研认识检查</h2><ul><li>区分样本规模、数据多样性和泛化能力。</li><li>数学模型包含基本假设，需理解其适用边界。</li><li>首次使用成熟技术不自动构成原创贡献。</li><li>区分工程价值、学术新颖性与证据充分性。</li><li>区分作者主张、已验证结果与尚未验证的设想。</li></ul><p>各篇阅读断点见<a href="#/progress">学习进度</a>。仅归档可公开文献，其他阅读报告本地保存。个人评价与未公开项目资料不纳入公开知识库。</p></section>
  </>
}
