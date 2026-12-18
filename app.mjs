import {library,lookup} from './library.mjs'
const $=id=>document.getElementById(id)
const el=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n}
let model, index, last=[],busy=false,version=0
async function semantic(text){
 const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2')
 env.allowLocalModels=false
 model??=await pipeline('feature-extraction','Xenova/all-MiniLM-L6-v2',{dtype:'q8',device:'wasm'})
 const encode=async x=>(await model(x,{pooling:'mean',normalize:true})).tolist()
 index??=await encode(library.flatMap(n=>[n.q,n.alt]))
 const [v]=await encode([text])
 const sim=row=>row.reduce((s,x,i)=>s+x*v[i],0)
 const scores=library.map((n,i)=>({n,s:Math.max(sim(index[2*i]),sim(index[2*i+1]))})).sort((a,b)=>b.s-a.s)
 return scores[0].s>=.53&&scores[0].s-scores[1].s>=.04?[scores[0].n]:[]
}
function button(text,action){const b=el('button',text);b.onclick=action;return b}
function display(note,box){
 const card=el('article',''), link=el('a','GNU manual · '+note.cmd+' ↗')
 link.href=note.url;link.target='_blank';link.rel='noopener'
 const copy=button('Copy',async()=>{try{await navigator.clipboard.writeText(note.command);copy.textContent='Copied'}catch{copy.textContent='Select text to copy'}})
 const line=el('div','');line.className='command';line.append(el('code',note.command),copy)
 card.append(el('h3',note.q),line,el('p',note.explanation),link,el('small',' · Local manual: man '+note.cmd))
 if(note.cmd==='df'||note.cmd==='du')card.append(button('Compare df and du',()=>ask('Compare df and du')))
 box.append(card)
}
async function ask(raw){
 const q=raw.trim()
 if(!q||busy)return
 const current=++version
 busy=true;$('send').disabled=true;$('question').value=''
 const box=el('div',''),user=el('p',q);user.className='user'
 box.append(user);$('results').append(box)
 const follow=/^(why|explain|what does that mean|show again|source)[?.! ]*$/i.test(q)
 let hits=follow?last:lookup(q),mode=follow?'Previous answer': 'Direct match'
 if(hits===null&&$('ai').checked){
   $('status').textContent='Finding the closest example with MiniLM… First use downloads model files.'
   try{hits=await semantic(q);mode='MiniLM similarity · check that the example fits'}catch{mode='AI unavailable';hits=[]}
 }
 if(current!==version)return
 last=hits||[]
 if(last.length){
   box.append(el('small',mode))
   if(last.length===2)box.append(el('p','df measures free space on the filesystem. du measures how much space a folder uses.'))
   last.forEach(n=>display(n,box))
 }else box.append(el('p',(mode==='AI unavailable'?'AI search could not load. ':'')+'No matching command. Try a question from the library. I can check disk space but cannot clean up, modify files or manage accounts.'))
 $('status').textContent='';busy=false;$('send').disabled=false
 $('results').scrollTop=box.offsetTop
 $('question').focus({preventScroll:true})
}
$('lookup').onsubmit=e=>{e.preventDefault();ask($('question').value)}
$('clear').onclick=()=>{version++;busy=false;$('status').textContent='';$('send').disabled=false;last=[];$('results').replaceChildren();$('question').value='';$('question').focus()}
document.querySelectorAll('.quick button').forEach((b,i)=>b.onclick=()=>ask([library[0].q,library[1].q,'Compare df and du'][i]))
function group(g){
 for(const b of $('tabs').children)b.setAttribute('aria-pressed',String(b.textContent===g))
 $('examples').replaceChildren()
 for(const item of library.filter(n=>n.group===g)){
  for(const q of [item.q,item.alt])$('examples').append(button(q,()=>{ask(q);$('lookup').closest('.box').scrollIntoView({block:'nearest'})}))
 }
}
for(const g of new Set(library.map(n=>n.group)))$('tabs').append(button(g,()=>group(g)))
group('Disk')
