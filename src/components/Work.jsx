import {useState} from 'react'
import {motion,AnimatePresence} from 'framer-motion'
import {Check} from 'lucide-react'
import {projects} from '../data/content'
import {Upload,Count} from './ui'
export const Bars=({p})=><div className="flex items-end gap-6 h-48" role="img" aria-label={p.headline}>
 {[['Before',p.from],['After',p.to]].map(([l,v],i)=><div key={l} className="flex-1 h-full flex flex-col justify-end text-center">
  <b className="num text-2xl">{v}{v?'K':''}{i?p.plus:''}</b>
  <motion.div initial={{height:0}} whileInView={{height:`${Math.max(v/p.to*70,2)}%`}} viewport={{once:true}} transition={{duration:1.2}} className={'rounded-t-xl my-2 '+(i?'bg-gradient-to-t from-blue-600 to-cyan-300':'bg-white/20')}/>
  <span className="text-sm text-slate-400">{l}</span></div>)}
</div>
export default function Work(){
 const [n,set]=useState(0),p=projects[n]
 return <section id="work"><h2>Client case studies</h2>
  <div className="flex flex-wrap gap-3 mb-6">{projects.map((q,i)=><button key={q.handle} aria-pressed={i===n} onClick={()=>set(i)} className={'btn '+(i===n?'solid':'')}>@{q.handle}</button>)}</div>
  <AnimatePresence mode="wait"><motion.article key={n} initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}} className="glass p-5 md:p-10">
   <div className="grid md:grid-cols-2 gap-10 items-center">
    <div><p className="num text-4xl md:text-5xl font-extrabold">{p.headline}</p><p className="mt-3 text-cyan-300">In {p.time}. {p.extra}.</p>
     <a className="btn mt-6" href={'https://instagram.com/'+p.handle} target="_blank" rel="noreferrer">View @{p.handle}</a></div>
    <Bars p={p}/></div>
   <div className="grid md:grid-cols-3 gap-4 my-8">{[['Content strategy',p.strategy],['Reel performance',p.reels],['Audience and engagement',p.audience]].map(([a,b])=><div key={a} className="glass p-5"><h3>{a}</h3><p className="mt-2 text-sm text-slate-400">{b}</p></div>)}</div>
   <h3 className="mb-3">Instagram Insights screenshots</h3>
   <div className="grid sm:grid-cols-3 gap-4">{['Follower growth','Reach and engagement','Reel performance'].map((l,i)=><Upload key={l} src={p.shots[i]} label={'Upload: '+l}/>)}</div>
   <h3 className="mt-8 mb-3">My role on this account</h3>
   <ul className="flex flex-wrap gap-2">{p.role.map(r=><li key={r} className="glass px-3 py-2 text-sm flex gap-2 items-center hover:border-cyan-300"><Check size={14} className="text-cyan-300"/>{r}</li>)}</ul>
  </motion.article></AnimatePresence></section>}
