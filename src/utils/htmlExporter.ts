import {slideCss,themeVars,ThemeId,FontId} from '../data/themes'
const esc=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
export function buildHtml(title:string,pages:{html:string;notes:string}[],theme:ThemeId,font:FontId,num:boolean){
 const vars=Object.entries(themeVars(theme,font)).map(([a,b])=>a+':'+b).join(';')
 return `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(title)}</title><style>
:root{${vars}}body{margin:0;background:#000;overflow:hidden}${slideCss}
section{position:fixed;left:50%;top:50%;display:none}section.on{display:block}
#bar{position:fixed;left:0;bottom:0;height:5px;background:var(--ac)}aside{display:none;position:fixed;bottom:12px;left:12px;right:12px;background:#222;color:#fff;padding:12px;font:16px sans-serif;white-space:pre-wrap}
@page{size:1280px 720px;margin:0}@media print{body{overflow:visible}section{display:block;position:static;transform:none!important;break-after:page}#bar,aside{display:none!important}}</style>
${pages.map((p,i)=>`<section data-n="${esc(p.notes)}"><div class="slide">${p.html}${num?`<span class="num">${i+1} / ${pages.length}</span>`:''}</div></section>`).join('')}
<div id="bar"></div><aside></aside><script>
const s=document.querySelectorAll('section'),a=document.querySelector('aside');let i=0
function go(j){i=Math.max(0,Math.min(s.length-1,j));s.forEach((e,k)=>e.classList.toggle('on',k==i));bar.style.width=(i+1)/s.length*100+'%';a.textContent=s[i].dataset.n||'(Không có ghi chú)'}
function fit(){const z=Math.min(innerWidth/1280,innerHeight/720);s.forEach(e=>e.style.transform='translate(-50%,-50%) scale('+z+')')}
onkeydown=e=>{if([' ','ArrowRight','PageDown'].includes(e.key)){e.preventDefault();go(i+1)}if(['ArrowLeft','PageUp'].includes(e.key))go(i-1);if(e.key=='n')a.style.display=a.style.display=='block'?'none':'block'}
onclick=()=>go(i+1);onresize=fit;fit();go(0)
</script>`
}
export function download(name:string,text:string,type:string){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
