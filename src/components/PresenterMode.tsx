import {useEffect,useState} from 'react'
import SlidePreview from './SlidePreview'
export default function PresenterMode({pages,notes,start,num,onExit}:{pages:string[];notes:string[];start:number;num:boolean;onExit:()=>void}){
 const [i,setI]=useState(start),[sec,setSec]=useState(0),[on,setOn]=useState(true),[show,setShow]=useState(false)
 const go=(d:number)=>setI(v=>Math.max(0,Math.min(pages.length-1,v+d)))
 useEffect(()=>{if(!on)return;const t=setInterval(()=>setSec(s=>s+1),1000);return()=>clearInterval(t)},[on])
 useEffect(()=>{document.documentElement.requestFullscreen?.().catch(()=>{})
  const key=(e:KeyboardEvent)=>{if([' ','ArrowRight','PageDown'].includes(e.key)){e.preventDefault();go(1)}if(['ArrowLeft','PageUp'].includes(e.key))go(-1);if(e.key==='n')setShow(s=>!s);if(e.key==='Escape')onExit()}
  addEventListener('keydown',key);return()=>{removeEventListener('keydown',key);if(document.fullscreenElement)document.exitFullscreen()}},[])
 return <div className="fixed inset-0 z-20 flex flex-col bg-black">
  <div className="min-h-0 flex-1" onClick={()=>go(1)}><SlidePreview html={pages[i]} num={num?`${i+1} / ${pages.length}`:undefined}/></div>
  {show&&<div className="max-h-40 overflow-auto whitespace-pre-wrap bg-slate-900 p-4">{notes[i]||'(Không có ghi chú)'}</div>}
  <div className="h-1 bg-cyan-400" style={{width:`${(i+1)/pages.length*100}%`}}/>
  <div className="flex items-center gap-2 p-2" onKeyDown={e=>e.key===' '&&e.preventDefault()}>
   <b className="tabular-nums">{String(sec/60|0).padStart(2,'0')}:{String(sec%60).padStart(2,'0')}</b>
   <button className="btn" onClick={()=>setOn(!on)}>{on?'Tạm dừng':'Tiếp tục'}</button><button className="btn" onClick={()=>setSec(0)}>Đặt lại</button>
   <button className="btn" onClick={()=>setShow(!show)}>Ghi chú (N)</button><button className="btn ml-auto" onClick={onExit}>Thoát (Esc)</button></div></div>
}
