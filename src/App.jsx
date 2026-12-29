import {useState} from 'react'
import {motion,useScroll,useMotionValue} from 'framer-motion'
import {Share2,Map,Camera,Clapperboard,TrendingUp,Megaphone,BarChart3,Palette,Instagram,Youtube,Heart,Send,Menu,Sparkles,Mail,MessageCircle} from 'lucide-react'
const I={Share2,Map,Camera,Clapperboard,TrendingUp,Megaphone,BarChart3,Palette,Instagram,Youtube,Heart,Send,Menu,Sparkles,Mail,MessageCircle}
import * as C from './data/content'
import Work,{Bars} from './components/Work'
import {Reveal,Count,Upload} from './components/ui'
const nav=['About','Services','Work','Process','Showreel','Analytics','Contact']
const flow=['Research','Strategy','Planning','Shooting','Editing','Publishing','Analytics','Growth']
function Compare(){
 const [x,set]=useState(50)
 return <div className="mt-8"><h3 className="mb-3">Before and after editing</h3>
  <div className="relative aspect-video max-w-3xl">
   <Upload src="media/After.png" label="Upload after frame (right side)" className="absolute inset-0"/>
      <div className="absolute inset-0 bg-[#0d1530] rounded-[1.25rem]" style={{clipPath:`inset(0 ${100-x}% 0 0)`}}><Upload src="media/Before.png" label="Upload before frame (left side)" className="h-full"/></div>
  </div>
  <input type="range" value={x} onChange={e=>set(+e.target.value)} aria-label="Compare before and after" className="w-full max-w-3xl mt-3 accent-cyan-300"/></div>}
export default function App(){
 const {scrollYProgress}=useScroll(),[open,setOpen]=useState(false)
 const mx=useMotionValue(-500),my=useMotionValue(-500),c=C.contact
 return <motion.div initial={{opacity:0}} animate={{opacity:1}} onPointerMove={e=>{mx.set(e.clientX-160);my.set(e.clientY-160)}}>
  <motion.div aria-hidden style={{x:mx,y:my}} className="fixed top-0 left-0 size-80 rounded-full bg-blue-500/15 blur-3xl pointer-events-none"/>
  <header className="fixed top-0 inset-x-0 z-20 bg-[#060b1a]/85 backdrop-blur pt-[env(safe-area-inset-top)]">
   <motion.div style={{scaleX:scrollYProgress}} className="h-1 origin-left bg-cyan-300"/>
   <nav className="max-w-6xl mx-auto flex justify-between items-center px-5 py-3"><a href="#top" className="num font-extrabold">Faizan Jeelani</a>
    <button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}><I.Menu/></button>
    <div className={(open?'flex':'hidden')+' md:flex absolute md:static top-full inset-x-0 bg-[#060b1a] md:bg-transparent flex-col md:flex-row gap-5 p-5 md:p-0 text-sm'}>{nav.map(n=><a key={n} href={'#'+n.toLowerCase()} onClick={()=>setOpen(false)} className="hover:text-cyan-300">{n}</a>)}</div></nav></header>
  <main id="top" className="relative max-w-6xl mx-auto px-5 [&>section]:py-20">
   <section className="min-h-screen grid lg:grid-cols-[1.3fr_1fr] gap-12 items-center !pt-28">
    <div><h1 className="text-6xl md:text-8xl font-extrabold leading-[.95]">{'Syed Faizan Jeelani'.split(' ').map((w,i)=><motion.span key={w} className="block" initial={{opacity:0,y:50}} animate={{opacity:1,y:0}} transition={{delay:i*.15}}>{w}</motion.span>)}</h1>
     <p className="mt-6 text-cyan-300 font-semibold">Social Media Manager | Digital Marketer | Content Creator</p>
     <p className="num text-2xl mt-3">Turning Content Into Growth. Turning Ideas Into Impact.</p>
     <p className="mt-4 text-slate-300 max-w-xl">I help brands grow their digital presence through strategic content planning, creative video production, social media management and data-driven marketing strategies.</p>
     <div className="mt-7 flex flex-wrap gap-3"><a className="btn solid" href="#work">Explore My Work</a><a className="btn" href="#contact">Let’s Work Together</a></div></div>
    <div className="relative glass p-7">
     {[I.Instagram,I.Youtube,I.Heart,I.Send].map((Ic,i)=><motion.span key={i} aria-hidden animate={{y:[0,-10,0]}} transition={{repeat:Infinity,duration:3+i}} className={'absolute glass p-3 text-cyan-300 '+['-top-5 left-4','-top-6 right-6','-bottom-5 left-10','-bottom-6 right-4'][i]}><Ic/></motion.span>)}
     <h3 className="mb-4">@pilibhit_zone: 5X in 8 months</h3><Bars p={C.projects[1]}/></div></section>
   <section id="about"><h2>About me</h2><Reveal><p className="text-xl max-w-3xl text-slate-200">I’m a social media manager and content creator with 1.5 years of freelance experience, managing 6 paying client accounts across biking, travel, entertainment and city-based niches. I work from research and scripting through shooting, editing, publishing and analysis. My results include taking one page from 0 to 12K followers in 2 months and another from 10K to 50K in 8 months.</p></Reveal>
    <p className="mt-6 text-cyan-300">Social media strategy, Instagram growth, content planning, video editing, video shooting, Reels production, content marketing, Meta Ads, audience engagement, analytics and brand building.</p></section>
   <section id="services"><h2>Services and expertise</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{C.services.map(([ic,t,d],i)=>{const Ic=I[ic];return <Reveal key={t} d={i%4*.08}><motion.div whileHover={{y:-8}} className="glass p-6 h-full hover:border-cyan-300 group"><Ic className="text-cyan-300 mb-4 transition group-hover:rotate-12 group-hover:scale-125"/><h3>{t}</h3><p className="text-sm text-slate-400 mt-2">{d}</p></motion.div></Reveal>})}</div></section>
   <Work/>
   <section id="process"><h2>What I did behind the growth</h2><p className="text-slate-300 mb-8 max-w-2xl">I was involved in the whole process, not only uploading posts. Each case study above lists my responsibilities.</p>
    <ol className="grid grid-cols-2 md:grid-cols-4 gap-3">{flow.map((f,i)=><li key={f}><Reveal d={i*.1}><div className="glass p-5"><span className="num text-cyan-300">{i+1}</span><h3>{f}</h3></div></Reveal></li>)}</ol></section>
   <section id="showreel"><h2>From Idea to Screen</h2><div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{C.videos.map(v=><motion.div key={v.title} whileHover={{y:-8}}><Upload video src={v.src} poster={v.poster} label={v.title} className="aspect-[9/16]"/><p className="mt-2 text-sm">{v.title}</p></motion.div>)}</div><Compare/></section>
   <section id="analytics"><h2>Growth and analytics</h2>
    <div className="grid md:grid-cols-3 gap-4">{[[67,0,'K+','Followers gained across these 3 accounts'],[24.5,1,' Lakh+','Organic reach on @ridewithjeelani'],[6,0,'','Paying client accounts managed']].map(([v,d,s,l])=><div key={l} className="glass p-6"><p className="text-5xl font-extrabold text-cyan-300"><Count to={v} dec={d} suffix={s}/></p><p className="mt-2 text-slate-300">{l}</p></div>)}</div>
    <div className="grid md:grid-cols-3 gap-4 mt-4">{C.projects.map(p=><div key={p.handle} className="glass p-5"><h3 className="mb-3">@{p.handle}</h3><Bars p={p}/></div>)}</div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">{C.metrics.map(([l,v])=><div key={l} className="glass p-5 border-dashed"><p className="num text-2xl">{v||'Add data'}</p><p className="text-sm text-slate-400">{l}</p></div>)}</div></section>
   <section><h2>Tools and skills</h2><ul className="flex flex-wrap gap-3">{C.tools.map(t=><motion.li whileHover={{scale:1.08}} key={t} className="glass px-4 py-3 flex gap-2"><I.Sparkles size={18} className="text-cyan-300"/>{t}</motion.li>)}</ul></section>
   <section><h2>Experience and education</h2><div className="grid md:grid-cols-2 gap-4">
    <div className="glass p-6"><h3>Freelance Social Media Manager and Digital Marketing Professional</h3><p className="text-cyan-300 my-2">2024 – 2026</p><p>Managed 6 paying clients across biking, travel, entertainment and city-based content niches.</p></div>
    <div className="glass p-6"><h3>B.Tech, Electronics and Communication Engineering</h3><p className="text-cyan-300 my-2">2019 – 2023</p><p>Jamia Hamdard University, New Delhi</p></div></div></section>
   <section id="contact" className="text-center"><h2>Have a Brand? Let’s Make It Grow.</h2><p>Syed Faizan Jeelani<br/>{c.email}<br/>{c.phone}</p>
    <div className="mt-8 flex flex-wrap justify-center gap-3"><a className="btn solid" href={'mailto:'+c.email}><I.Mail size={18}/>Email Me</a><a className="btn" href={c.whatsapp} target="_blank" rel="noreferrer"><I.MessageCircle size={18}/>WhatsApp</a>
     {[['Instagram',c.instagram],['LinkedIn',c.linkedin]].map(([l,u])=>u?<a key={l} className="btn" href={u} target="_blank" rel="noreferrer">{l}</a>:<span key={l} className="btn border-dashed opacity-60">{l}: link coming soon</span>)}</div></section>
  </main></motion.div>}
