const t=(name:string,bg:string,fg:string,accent:string,code:string,font:string)=>({name,bg,fg,accent,code,font})
export const themes={
 'dark-cyber':t('Dark Cyber','#0d1117','#e6edf3','#39d0d8','#161b22','system-ui,sans-serif'),
 'minimal-light':t('Minimal Light','#ffffff','#1f2328','#0969da','#f3f5f7','system-ui,sans-serif'),
 'academic-serif':t('Academic Serif','#fbfaf6','#222222','#7a1f2b','#efece3','Georgia,serif'),
 'ocean-slate':t('Ocean Slate','#17293a','#e8f1f8','#6cc4f5','#0f1d2b','system-ui,sans-serif'),
 'sunset-warm':t('Sunset Warm','#2d1b2e','#ffeedd','#ff9e64','#201221','system-ui,sans-serif'),
}
export type ThemeId=keyof typeof themes
export const fonts={theme:'',sans:'system-ui,sans-serif',serif:'Georgia,serif',mono:'ui-monospace,monospace'}
export type FontId=keyof typeof fonts
export const themeVars=(id:ThemeId,f:FontId)=>{const x=themes[id];return{'--bg':x.bg,'--fg':x.fg,'--ac':x.accent,'--code':x.code,'--font':fonts[f]||x.font}}
export const slideCss=`
.slide{width:1280px;height:720px;box-sizing:border-box;padding:56px 72px;position:relative;overflow:hidden;background:var(--bg);color:var(--fg);font:28px/1.45 var(--font);text-align:left;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.slide h1,.slide h2,.slide th{font-weight:700}.slide h1{font-size:2.1em;line-height:1.15;margin:0 0 .5em;color:var(--ac)}.slide h2{font-size:1.5em;margin:0 0 .6em;color:var(--ac)}
.slide p,.slide ul,.slide ol,.slide pre,.slide table{margin:0 0 .7em}.slide ul{list-style:disc;padding-left:1.3em}.slide ol{list-style:decimal;padding-left:1.3em}
.slide pre{background:var(--code);padding:18px 22px;border-radius:8px;font-size:.75em;white-space:pre-wrap}.slide code{font-family:ui-monospace,monospace}
.slide table{border-collapse:collapse;width:100%}.slide th,.slide td{border:1px solid color-mix(in srgb,var(--fg) 25%,transparent);padding:8px 14px}.slide th{background:var(--code)}
.slide .mm{display:flex;justify-content:center}.slide .mm svg{max-height:420px;height:auto}.slide img{max-width:100%}.slide blockquote{border-left:5px solid var(--ac);margin:0;padding-left:20px}
.slide .hljs-keyword,.slide .hljs-built_in,.slide .hljs-title{color:var(--ac)}.slide .hljs-string,.slide .hljs-number{color:color-mix(in srgb,var(--ac) 55%,var(--fg))}.slide .hljs-comment{opacity:.55;font-style:italic}
.slide math[display=block]{margin:.6em 0;font-size:1.3em}.num{position:absolute;right:28px;bottom:18px;font-size:18px;opacity:.6}`
