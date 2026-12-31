import {useEffect,useRef,useState} from 'react'
export default function SlidePreview({html,num}:{html:string;num?:string}){
 const ref=useRef<HTMLDivElement>(null),[z,setZ]=useState(0)
 useEffect(()=>{const o=new ResizeObserver(([e])=>setZ(Math.min(e.contentRect.width/1280,e.contentRect.height/720)));o.observe(ref.current!);return()=>o.disconnect()},[])
 return <div ref={ref} className="relative h-full w-full overflow-hidden"><div className="absolute left-1/2 top-1/2" style={{width:1280,height:720,transform:`translate(-50%,-50%) scale(${z})`}}>
  <div className="slide"><div dangerouslySetInnerHTML={{__html:html}}/>{num&&<span className="num">{num}</span>}</div></div></div>
}
