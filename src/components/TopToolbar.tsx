import {Play,Download,Upload} from 'lucide-react'
import {themes,fonts,ThemeId,FontId} from '../data/themes'
interface P{theme:ThemeId;font:FontId;num:boolean;ready:boolean;setTheme:(t:ThemeId)=>void;setFont:(f:FontId)=>void;setNum:(n:boolean)=>void;onFile:(f?:File)=>void;onPresent:()=>void;onExport:()=>void}
export default function TopToolbar(p:P){
 return <header className="flex flex-wrap items-center gap-2 border-b border-slate-700 p-2"><h1 className="mr-auto font-bold text-cyan-400">MarkDeck</h1>
  <select aria-label="Theme" className="btn" value={p.theme} onChange={e=>p.setTheme(e.target.value as ThemeId)}>{Object.entries(themes).map(([k,v])=><option key={k} value={k}>{v.name}</option>)}</select>
  <select aria-label="Font" className="btn" value={p.font} onChange={e=>p.setFont(e.target.value as FontId)}>{Object.keys(fonts).map(k=><option key={k} value={k}>{k==='theme'?'Font theo theme':k}</option>)}</select>
  <label><input type="checkbox" checked={p.num} onChange={e=>p.setNum(e.target.checked)}/> Số trang</label>
  <label className="btn"><Upload size={14}/>Nhập .md<input type="file" accept=".md,.txt" hidden onChange={e=>{p.onFile(e.target.files?.[0]);e.target.value=''}}/></label>
  <button className="btn" disabled={!p.ready} onClick={p.onExport}><Download size={14}/>Xuất</button><button className="btn" disabled={!p.ready} onClick={p.onPresent}><Play size={14}/>Trình chiếu</button></header>
}
