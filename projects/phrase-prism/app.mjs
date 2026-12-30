const $=q=>document.querySelector(q)
import {solve} from './model.mjs'
const fields=["compound","context","refs"]
let result
function esc(text){const t=document.createElement('span');t.textContent=String(text);return t.innerHTML}
function draw(){
 try{
 result=solve(...fields.map(id=>$('#'+id).value))
 $('#headline').textContent=result.title
 $('#output').innerHTML='<div class="dial">'+Array.from({length:6},(_,i)=>'<b class="'+(result.value!==null&&Math.round(result.value)===i?'hot':'')+'">'+i+'</b>').join('')+'</div><div class="row"><span>Figurative</span><span>Literal</span></div>'+result.rows.slice(0,4).map(r=>'<p><b>'+r.n+'</b> &nbsp; '+esc(r.words)+'<br><small>'+r.hits.length+' context matches</small></p>').join('')
 $('#export').disabled=false
 }catch(e){$('#headline').textContent='Check the input';$('#output').textContent=e.message;$('#export').disabled=true}
}
for(const id of fields)$('#'+id).oninput=draw
$('#reset').onclick=()=>{
 for(const id of fields){const field=$('#'+id);field.value=field.tagName==='SELECT'?field.options[0].value:field.defaultValue}
 draw()
}
$('#change').onclick=()=>{$('#context').value='A glass ceiling blocks workplace promotion to executive roles.';draw()}
$('#export').onclick=()=>{
 const a=document.createElement('a');a.download='phrase-prism.json'
 a.href=URL.createObjectURL(new Blob([JSON.stringify(result,null,2)],{type:'application/json'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
draw()
