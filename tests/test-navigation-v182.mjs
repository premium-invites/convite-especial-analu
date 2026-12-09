// Teste de lógica com navegador/áudio simulados, sem acessar o Supabase.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const block=source.slice(source.indexOf('    const musicButton=q('),source.indexOf('    q(\'#infoDismiss\').onclick='));
const open=source.slice(source.indexOf('    function openURL('),source.indexOf('    function openWhatsApp('));
const code=block+'\n'+open+'\nObject.assign(globalThis,{startMusic,openURL,restoreNavigation,saveNavigation,getState:()=>({openingStarted,manualMusicPause,musicWanted,away,current})});';
const flush=()=>new Promise(r=>setImmediate(r));
function emitter(obj={}){const listeners=new Map();return Object.assign(obj,{addEventListener(name,fn){if(!listeners.has(name))listeners.set(name,[]);listeners.get(name).push(fn)},emit(name){for(const fn of listeners.get(name)||[])fn()}})}
function build({state=null,session={},nav={},current='principal',blocked=false,navType='navigate',edit=false}={}){
 const document=emitter({hidden:false}), window=emitter({}), path='/convite-teste/';
 const hist={state,replaceState(s){this.state=structuredClone(s)}};
 let assigned=[],newtabs=[],plays=0,pauses=0;
 const music=emitter({paused:true,ended:false,src:'musica.mp3',currentTime:15,duration:100,readyState:1,play(){plays++;if(blocked)return Promise.reject(Error('autoplay blocked'));this.paused=false;this.emit('play');return Promise.resolve()},pause(){pauses++;if(!this.paused){this.paused=true;this.emit('pause')}}});
 const el={textContent:'',classList:{active:false,add(){this.active=true},remove(){this.active=false}},setAttribute(){}};
 const prompt={...el,classList:{...el.classList}};
 const nodes={'#musicControl':el,'#musicPrompt':prompt,'#openCover':{},'#skipVideo':{}};
 const video=emitter({src:'video.mp4',pause(){},play(){return Promise.resolve()}});
 Object.assign(window,{location:{assign(url){assigned.push(url)}},open(url){newtabs.push(url)}});
 const ctx={window,document,history:hist,location:{pathname:path},sessionStorage:{setItem(k,v){session[k]=v},getItem(k){return session[k]??null}},performance:{getEntriesByType(){return [{type:navType}]}},C:{navegacao:nav},F:{musica:true,video:true},flags:{manual:true,dresscode:true,presentes:true},music,video,current,edit,audioEnabled:false,q:s=>nodes[s],show:id=>{ctx.current=id},safeURL:u=>u,toast(){},setTimeout(fn){ctx.timeout=fn},console:{warn(){}}};
 vm.createContext(ctx);vm.runInContext(code,ctx);
 return {ctx,document,window,hist,session,music,prompt,el,assigned,newtabs,get plays(){return plays},get pauses(){return pauses}};
}
const a=build();a.ctx.startMusic();await flush();assert.equal(a.music.paused,false);
a.ctx.openURL('https://wa.me/123');assert.deepEqual(a.assigned,['https://wa.me/123']);assert.equal(a.newtabs.length,0);assert.equal(a.music.paused,true);assert.equal(a.hist.state.premiumInvite.wanted,true);
a.document.hidden=true;a.document.emit('visibilitychange');assert.equal(a.music.paused,true);a.document.hidden=false;a.document.emit('visibilitychange');await flush();assert.equal(a.music.paused,false);assert.equal(a.plays,2);
a.el.onclick();assert.equal(a.music.paused,true);a.document.hidden=true;a.document.emit('visibilitychange');a.document.hidden=false;a.document.emit('visibilitychange');assert.equal(a.music.paused,true);assert.equal(a.plays,2);
const b=build({state:{premiumInvite:{path:'/convite-teste/',opened:true,screen:'presentes',wanted:true,manual:false,time:32}},blocked:true,current:'carta'});assert.equal(b.ctx.restoreNavigation(),true);await flush();assert.equal(b.ctx.current,'presentes');assert.equal(b.music.currentTime,32);assert.equal(b.prompt.classList.active,true);
const c=build({state:{premiumInvite:{path:'/convite-teste/',opened:true,screen:'principal',wanted:true,manual:true,time:24}},current:'carta'});assert.equal(c.ctx.restoreNavigation(),true);assert.equal(c.plays,0);assert.equal(c.ctx.current,'principal');
const d=build({nav:{retomarMusicaAoVoltar:false}});d.ctx.startMusic();d.ctx.openURL('https://maps.google.com');d.window.emit('focus');await flush();assert.equal(d.plays,1);assert.equal(d.music.paused,true);assert.equal(d.prompt.classList.active,true);
const e=build({nav:{abrirLinksNaMesmaAba:false}});e.ctx.startMusic();e.ctx.openURL('https://example.com');assert.equal(e.newtabs.length,1);assert.equal(e.music.paused,true);
const f=build({session:a.session,current:'carta'});assert.equal(f.ctx.restoreNavigation(),false);assert.equal(f.ctx.current,'carta');assert.equal(f.plays,0);
const g=build({session:a.session,current:'carta',navType:'back_forward'});assert.equal(g.ctx.restoreNavigation(),true);assert.equal(g.ctx.current,'principal');assert.equal(g.plays,0);
const h=build({nav:{repetirAnimacaoAoVoltar:true},state:a.hist.state,current:'carta'});assert.equal(h.ctx.restoreNavigation(),false);
const i=build({edit:true});i.ctx.startMusic();i.document.hidden=true;i.document.emit('visibilitychange');assert.equal(i.plays,0);assert.equal(i.hist.state,null);
console.log('OK: mesma aba, pausa imediata, retorno, pausa manual, restauração e autoplay bloqueado, opções, nova navegação e editor (simulação).');
