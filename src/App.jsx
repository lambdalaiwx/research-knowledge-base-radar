import React,{useEffect,useState} from 'react'
import Sidebar from './components/Sidebar.jsx'
import Overview from './pages/Overview.jsx'
import Papers from './pages/Papers.jsx'
import Knowledge from './pages/Knowledge.jsx'
import Map from './pages/Map.jsx'
import Progress from './pages/Progress.jsx'
import {sections} from './lib/library.js'
const route=()=>location.hash.replace(/^#\/?/,'').split('/').filter(Boolean)
export default function App(){const [r,setR]=useState(route);useEffect(()=>{const f=()=>{setR(route());window.scrollTo(0,0)};window.addEventListener('hashchange',f);return()=>window.removeEventListener('hashchange',f)},[]);const page=sections.some(s=>s[0]===r[0])?r[0]:'overview',id=r[1];return <div className="layout"><Sidebar page={page}/><main key={page+'/'+(id||'')}>{page==='overview'?<Overview/>:page==='papers'?<Papers id={id}/>:page==='models'||page==='innovation'?<Knowledge kind={page} id={id}/>:page==='map'?<Map/>:<Progress/>}<footer>Research Atlas · V0.1 · 阶段性学习记录</footer></main></div>}
