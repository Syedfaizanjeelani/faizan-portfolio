import {useEffect,useRef,useState} from 'react'
import {motion,useInView,animate} from 'framer-motion'
import {ImagePlus,Play} from 'lucide-react'
export const Reveal=({children,className='',d=0})=><motion.div className={className} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.6,delay:d}}>{children}</motion.div>
export function Count({to,dec=0,suffix=''}){
 const ref=useRef(),seen=useInView(ref,{once:true}),[v,set]=useState(0)
 useEffect(()=>{if(seen){const a=animate(0,to,{duration:1.6,onUpdate:set});return()=>a.stop()}},[seen])
 return <span ref={ref} className="num">{v.toFixed(dec)}{suffix}</span>}
export function Upload({src,label,video,poster,className='aspect-[4/5]'}){
 const [file,set]=useState(src),[thumb,setThumb]=useState(poster)
 const pick=fn=>e=>e.target.files[0]&&fn(URL.createObjectURL(e.target.files[0]))
 return <div className={'glass relative overflow-hidden group '+className}>
  {file?(video?<video src={file} poster={thumb} controls playsInline className="w-full h-full object-cover"/>:<img src={file} alt={label} className="w-full h-full object-cover transition duration-500 group-hover:scale-105"/>)
  :<label className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center cursor-pointer text-sm text-slate-300 focus-within:ring-2 ring-cyan-300" style={thumb?{background:`url(${thumb}) center/cover`}:{}}>
    {video?<Play className="size-12 p-3 rounded-full bg-blue-600 text-white transition group-hover:scale-125"/>:<ImagePlus className="text-cyan-300"/>}
    {label}<input type="file" accept={video?'video/*':'image/*'} className="sr-only" onChange={pick(set)}/></label>}
  {video&&!file&&<label className="absolute bottom-3 inset-x-3 text-center text-xs underline cursor-pointer">Add thumbnail<input type="file" accept="image/*" className="sr-only" onChange={pick(setThumb)}/></label>}
 </div>}
