export interface Slide{body:string;notes:string;line:number}
export interface Deck{meta:Record<string,string>;slides:Slide[]}
export function parseDeck(src:string):Deck{
 const lines=src.replace(/\r/g,'').split('\n'),meta:Record<string,string>={}
 let start=0
 if(lines[0]==='---'){const end=lines.indexOf('---',1),head=lines.slice(1,end)
  if(end>0&&head.every(l=>!l.trim()||/^[\w-]+:/.test(l))){head.forEach(l=>{const i=l.indexOf(':');if(i>0)meta[l.slice(0,i)]=l.slice(i+1).trim()});start=end+1}}
 const slides:Slide[]=[];let body:string[]=[],notes:string[]=[],fence='',noting=false,comment=false,line=start
 const push=(next:number)=>{slides.push({body:body.join('\n'),notes:notes.join('\n').trim(),line});body=[];notes=[];noting=false;comment=false;line=next}
 for(let i=start;i<lines.length;i++){let l=lines[i]
  const f=l.match(/^\s*(`{3,}|~{3,})/)?.[1]
  if(!fence&&l.trim()==='---'){push(i+1);continue}
  if(noting){notes.push(l);continue}
  if(comment){const e=l.indexOf('-->');notes.push(e<0?l:l.slice(0,e));comment=e<0;continue}
  if(f){if(!fence)fence=f;else if(f.startsWith(fence))fence=''}
  if(!fence){
   if(/^Note:/i.test(l)){noting=true;notes.push(l.slice(5));continue}
   const m=l.match(/<!--\s*note:(.*?)(-->|$)/i)
   if(m){notes.push(m[1]);comment=!m[2];l=l.replace(m[0],'')}}
  body.push(l)}
 push(lines.length)
 return{meta,slides}
}
