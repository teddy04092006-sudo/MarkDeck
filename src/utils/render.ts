import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js/lib/common'
import mermaid from 'mermaid'
import * as katexPlugin from '@vscode/markdown-it-katex'
import {themes,themeVars,ThemeId,FontId} from '../data/themes'
const md=new MarkdownIt({linkify:true,highlight:(c,l)=>l&&hljs.getLanguage(l)?hljs.highlight(c,{language:l}).value:''})
let k:any=katexPlugin;while(typeof k!=='function')k=k.default
md.use(k,{output:'mathml',throwOnError:false})
let n=0,queue:Promise<unknown>=Promise.resolve()
async function run(body:string,theme:ThemeId,font:FontId){
 const box=document.createElement('div');box.className='slide'
 Object.entries(themeVars(theme,font)).forEach(([a,b])=>box.style.setProperty(a,b))
 box.innerHTML=md.render(body)
 const x=themes[theme]
 mermaid.initialize({startOnLoad:false,securityLevel:'strict',theme:'base',themeVariables:{background:x.bg,primaryColor:x.code,primaryTextColor:x.fg,textColor:x.fg,lineColor:x.accent,primaryBorderColor:x.accent}})
 for(const code of box.querySelectorAll('code.language-mermaid')){const d=document.createElement('div');d.className='mm'
  const id='mm'+n++
  try{d.innerHTML=(await mermaid.render(id,code.textContent||'')).svg}catch(e){d.textContent='Lỗi Mermaid: '+(e as Error).message;document.getElementById('d'+id)?.remove()}
  code.parentElement!.replaceWith(d)}
 const wrap=document.createElement('div');wrap.style.cssText='position:fixed;left:-9999px;top:0'
 const inner=document.createElement('div');inner.style.display='flow-root';inner.append(...box.childNodes);box.append(inner);wrap.append(box);document.body.append(wrap)
 let z=1;while(inner.getBoundingClientRect().height>608&&z>.4){z-=.05;inner.style.zoom=String(z)}
 wrap.remove();return box.innerHTML
}
export function renderSlide(body:string,theme:ThemeId,font:FontId):Promise<string>{
 const p=queue.then(()=>run(body,theme,font));queue=p.catch(()=>{});return p
}
