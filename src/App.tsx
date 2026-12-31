import {useEffect,useMemo,useRef,useState} from 'react'
import {parseDeck} from './utils/slideParser'
import {renderSlide} from './utils/render'
import {buildHtml,download} from './utils/htmlExporter'
import {themes,themeVars,slideCss,ThemeId,FontId} from './data/themes'
import {sampleDeck} from './data/sampleDeck'
import TopToolbar from './components/TopToolbar'
import MarkdownEditor from './components/MarkdownEditor'
import SlidePreview from './components/SlidePreview'
import ThumbnailStrip from './components/ThumbnailStrip'
import PresenterMode from './components/PresenterMode'
import ExportModal from './components/ExportModal'
const load=(k:string,d:string)=>{try{return localStorage.getItem('md-'+k)??d}catch{return d}}
export default function App(){
 const [src,setSrc]=useState(()=>load('src',sampleDeck)),[theme,setTheme]=useState(()=>load('theme','dark-cyber') as ThemeId),[font,setFont]=useState(()=>load('font','theme') as FontId),[num,setNum]=useState(()=>load('num','1')==='1')
 const [active,setActive]=useState(0),[pages,setPages]=useState<string[]>([]),[modal,setModal]=useState(false),[present,setPresent]=useState(false)
 const area=useRef<HTMLTextAreaElement>(null),deck=useMemo(()=>parseDeck(src),[src])
 const meta=deck.meta.theme
 useEffect(()=>{if(meta&&meta in themes)setTheme(meta as ThemeId)},[meta])
 useEffect(()=>{try{Object.entries({src,theme,font,num:num?'1':'0'}).forEach(([k,v])=>localStorage.setItem('md-'+k,v))}catch{}},[src,theme,font,num])
 const [fresh,setFresh]=useState(false)
 useEffect(()=>{let live=true;setFresh(false);const t=setTimeout(async()=>{const r:string[]=[];for(const s of deck.slides){r.push(await renderSlide(s.body,theme,font));if(!live)return}setPages(r);setFresh(true)},200);return()=>{live=false;clearTimeout(t)}},[deck,theme,font])
 const i=Math.min(active,deck.slides.length-1),title=deck.meta.title||'MarkDeck'
 const pick=(n:number)=>{setActive(n);const t=area.current!,pos=src.split('\n').slice(0,deck.slides[n].line).join('\n').length+1;t.focus();t.setSelectionRange(pos,pos)}
 const file=async(f?:File)=>{if(f&&confirm('Thay bản nháp hiện tại bằng '+f.name+'?')){setSrc(await f.text());setActive(0)}}
 const label=(n:number)=>num?`${n+1} / ${pages.length}`:undefined
 return <><style>{slideCss}</style>
  <div className="app flex h-dvh flex-col" style={themeVars(theme,font) as React.CSSProperties} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();file(e.dataTransfer.files[0])}}>
   <TopToolbar {...{theme,font,num,setFont,setNum}} setTheme={t=>{setTheme(t);setSrc(s=>s.replace(/^(---\r?\n(?:(?!---).*\n)*?theme: *)[\w-]+/,'$1'+t))}} ready={fresh} onFile={file} onPresent={()=>setPresent(true)} onExport={()=>setModal(true)}/>
   <main className="grid min-h-0 flex-1 grid-rows-2 md:grid-cols-2 md:grid-rows-1">
    <MarkdownEditor value={src} onChange={setSrc} area={area} onCursor={l=>setActive(Math.max(0,deck.slides.filter(s=>s.line<=l).length-1))}/>
    <div className="min-h-0 p-4"><SlidePreview html={pages[i]||''} num={label(i)}/></div></main>
   <ThumbnailStrip pages={pages} active={i} onPick={pick}/>
   {modal&&<ExportModal onClose={()=>setModal(false)} onMd={()=>download('deck.md',src,'text/markdown')} onPdf={()=>{setModal(false);setTimeout(()=>print(),100)}}
    onHtml={()=>download('deck.html',buildHtml(title,pages.map((html,n)=>({html,notes:deck.slides[n].notes})),theme,font,num),'text/html')}/>}
   {present&&<PresenterMode pages={pages} notes={deck.slides.map(s=>s.notes)} start={i} num={num} onExit={()=>setPresent(false)}/>}
  </div>
  <div className="print" style={themeVars(theme,font) as React.CSSProperties}>{pages.map((h,n)=><div className="slide" key={n}><div dangerouslySetInnerHTML={{__html:h}}/>{num&&<span className="num">{label(n)}</span>}</div>)}</div></>
}
