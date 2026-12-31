import SlidePreview from './SlidePreview'
export default function ThumbnailStrip({pages,active,onPick}:{pages:string[];active:number;onPick:(i:number)=>void}){
 return <div className="flex h-28 shrink-0 gap-2 overflow-x-auto border-t border-slate-700 p-2">{pages.map((h,i)=>
  <button key={i} aria-label={'Slide '+(i+1)} onClick={()=>onPick(i)} className={'pointer-events-auto aspect-video h-full shrink-0 border-2 '+(i===active?'border-cyan-400':'border-slate-700')}><SlidePreview html={h}/></button>)}</div>
}
