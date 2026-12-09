// Execute: node tests/test-album-codecs.mjs (Node 18+). Nao acessa a rede.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../album/index.html',import.meta.url),'utf8');
const script=[...html.matchAll(/<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
new Function(script);
const core=script.slice(script.indexOf('function encodedFormat('),script.indexOf('async function compose(){'));
const context={Blob,Uint8Array,Set};vm.createContext(context);vm.runInContext(core,context);
const bytes={
 'image/webp':Uint8Array.from([82,73,70,70,4,0,0,0,87,69,66,80]),
 'image/jpeg':Uint8Array.from([255,216,255,224,0,8,74,70,73,70]),
 'image/png':Uint8Array.from([137,80,78,71,13,10,26,10,0,0,0,0])
};
function canvas(resolver){const calls=[];return {calls,toBlob(cb,mime){calls.push(mime);cb(resolver(mime))}};}
const blob=(actual,label=actual)=>new Blob([bytes[actual]],{type:label});
let cv=canvas(mime=>blob(mime));
let result=await context.encodeCanvas(cv);assert.equal(result.type,'image/webp');assert.equal(context.encodedFormat(result).ext,'webp');assert.equal(cv.calls.length,1);
cv=canvas(mime=>blob(mime==='image/webp'?'image/png':mime));
result=await context.encodeCanvas(cv);assert.equal(result.type,'image/jpeg');assert.equal(context.encodedFormat(result).ext,'jpg');assert.deepEqual(cv.calls,['image/webp','image/jpeg']);
cv=canvas(()=>blob('image/png'));
result=await context.encodeCanvas(cv);assert.equal(result.type,'image/png');assert.equal(context.encodedFormat(result).ext,'png');
cv=canvas(mime=>blob('image/jpeg','image/webp'));
result=await context.encodeCanvas(cv);assert.equal(result.type,'image/jpeg');assert.equal(await context.actualImageMime(result),'image/jpeg');
cv=canvas(()=>blob('image/webp',''));
result=await context.encodeCanvas(cv);assert.equal(result.type,'image/webp');
await assert.rejects(context.encodeCanvas(canvas(()=>null)),/Não foi possível/);
await assert.rejects(context.encodeCanvas(canvas(()=>new Blob(['invalid'],{type:'image/webp'}))),/Não foi possível/);
assert.throws(()=>context.encodedFormat({type:'image/gif'}),/não suportado/);
console.log('OK: WebP real; Safari PNG→JPEG; fallback PNG; MIME incorreto/vazio; assinatura invalida; canvas sem retorno.');
