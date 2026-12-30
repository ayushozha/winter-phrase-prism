function bag(s){return new Set(s.toLowerCase().match(/\p{L}{3,}/gu)||[])}
export function solve(c,x,examples){
 if(!c.trim()||!x.toLowerCase().includes(c.toLowerCase()))throw Error('Use the compound in your sentence.')
 const context=bag(x.toLowerCase().replace(c.toLowerCase(),''))
 const rows=examples.trim().split('\n').map(line=>{
   const [n,words]=line.split('|').map(v=>v.trim())
   if(!/^[0-5]$/.test(n)||!words)throw Error('Each example needs a rating from 0 to 5 and some words.')
   const vocab=bag(words)
   const hits=[...vocab].filter(t=>context.has(t))
   return {n:+n,words,hits,score:hits.length/Math.sqrt(Math.max(vocab.size*context.size,1))}
 }).sort((a,b)=>b.score-a.score)
 const total=rows.reduce((s,r)=>s+r.score,0)
 const value=total?rows.reduce((s,r)=>s+r.n*r.score,0)/total:null
 return {title:value===null?'No comparable examples':'Estimate · '+value.toFixed(1)+' / 5',value,rows}
}
