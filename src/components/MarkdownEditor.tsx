import {useRef} from 'react'
const snippets:[string,string][]=[['Tiêu đề','## Tiêu đề'],['Code','```ts\nconst x = 1\n```'],['Bảng','| A | B |\n|---|---|\n| 1 | 2 |'],['Mermaid','```mermaid\nsequenceDiagram\n  A->>B: Xin chào\n```'],['Slide mới','---\n## Slide mới'],['Ghi chú','<!-- note: ghi chú -->']]
export default function MarkdownEditor({value,onChange,onCursor,area}:{value:string;onChange:(v:string)=>void;onCursor:(line:number)=>void;area:React.RefObject<HTMLTextAreaElement|null>}){
 const gutter=useRef<HTMLPreElement>(null)
 const insert=(s:string)=>{const t=area.current!;t.focus();t.setRangeText('\n'+s+'\n',t.selectionStart,t.selectionEnd,'end');onChange(t.value)}
 return <div className="flex min-h-0 flex-col border-r border-slate-700">
  <div className="flex flex-wrap gap-1 p-2">{snippets.map(([n,s])=><button key={n} className="btn" onClick={()=>insert(s)}>{n}</button>)}</div>
  <div className="flex min-h-0 flex-1 font-mono text-sm leading-6">
   <pre ref={gutter} className="m-0 overflow-hidden px-2 text-right text-slate-500">{value.split('\n').map((_,i)=>i+1).join('\n')+'\n\n'}</pre>
   <textarea ref={area} aria-label="Markdown" wrap="off" spellCheck={false} value={value} className="flex-1 resize-none bg-transparent outline-none"
    onChange={e=>onChange(e.target.value)} onScroll={e=>{gutter.current!.scrollTop=e.currentTarget.scrollTop}}
    onSelect={e=>onCursor(e.currentTarget.value.slice(0,e.currentTarget.selectionStart).split('\n').length-1)}/>
  </div></div>
}
