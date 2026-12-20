import {readCards} from './fields.js';
import {card} from './art.js';

// Only placeholders in ADAM Lab's display rules opt in. Keep the preset's native
// rendering if a message is incomplete or the source cannot be matched.
const marker='[data-archives-adam]';
const mounted=new WeakMap();
const viewport=new IntersectionObserver(entries=>{
 for(const {target:message,isIntersecting} of entries){
  for(const target of message.querySelectorAll(marker)){
  const art=mounted.get(target);
  if(art)art.shadowRoot.querySelector('.at').toggleAttribute('data-offscreen',!isIntersecting);
  else if(isIntersecting) mount(target);
  }
 }
},{rootMargin:'180px'});
function mount(target){
 if(!target.isConnected||mounted.has(target))return;
 const message=target.closest('#chat .mes[mesid]');
 if(!message||!target.closest('.mes_text')||target.closest('pre,code'))return;
 const id=message.getAttribute('mesid');
 if(!/^\d+$/.test(id))return;
 try{
  const source=globalThis.SillyTavern?.getContext?.().chat?.[Number(id)];
  if(!source||source.is_user||source.is_system||typeof source.mes!=='string')return;
  const kind=target.dataset.archivesAdam;
  const entries=readCards(source.mes,kind);
  const peers=[...message.querySelectorAll(marker)].filter(e=>e.dataset.archivesAdam===kind);
  if(entries.length!==peers.length)return;
  const data=entries[peers.indexOf(target)];
  if(!data)return;
  const art=card(kind,data);
  if(kind==='clock'){
   // Scene File uses this direct child and its summary for its drawer grid.
   // Leave the native toggle, classes, order and open state intact.
   const drawer=target.querySelector(':scope > details');
   const summary=drawer?.querySelector(':scope > summary');
   const body=summary?.nextElementSibling;
   if(!body||body.tagName!=='DIV')return;
   body.replaceChildren(art);
   body.style.padding='0';
   body.style.margin='0';
   body.style.border='0';
   for(const badge of summary.querySelectorAll('span')){
    if(badge.textContent.trim()==='ASTROLABE')badge.textContent='BATHYSPHERE';
   }
  }else{
   target.style.cssText='display:block;width:100%;min-width:0;flex:1 0 100%;box-sizing:border-box';
   target.replaceChildren(art);
  }
  mounted.set(target,art);
 }catch(error){
  console.warn('[Archives Terminal] Kept the original card.',error.name);
 }
}
function visit(node,fn){
 if(node.nodeType!==1)return;
 if(node.matches(marker))fn(node);
 node.querySelectorAll(marker).forEach(fn);
}
function start(){
 const chat=document.getElementById('chat');
 if(!chat)return;
 // Old HUD wrappers may be display:contents and have no intersection box.
 const attach=node=>{
  const message=node.closest('.mes[mesid]');
  if(!message)return;
  viewport.unobserve(message);
  viewport.observe(message);
 };
 const detach=node=>{
  const message=node.closest('.mes[mesid]');
  if(message&&!message.isConnected)viewport.unobserve(message);
 };
 const changes=new MutationObserver(records=>{
   for(const record of records){
    record.removedNodes.forEach(node=>visit(node,detach));
    record.addedNodes.forEach(node=>visit(node,attach));
   }
 });
 changes.observe(chat,{childList:true,subtree:true});
 visit(chat,attach);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
else start();
