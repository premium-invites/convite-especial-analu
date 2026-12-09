// Node 18+. Executar na raiz do convite: node ferramentas/verificar-album.mjs
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
export const isValidId = id => typeof id === 'string' && id.length <= 35 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) && id !== 'cliente-exemplo-2027';
export function checkAlbum(config,sql){
  const ids=[...config.matchAll(/^\s*eventoId\s*:\s*(['"])([^'"\r\n]*)\1\s*,?\s*(?:\/\/.*)?$/gm)];
  const values=[...sql.matchAll(/^\s*v_evento\s+text\s*:=\s*'([^'\r\n]*)'\s*;/gm)];
  if(ids.length!==1 || values.length!==1) throw Error('Não foi possível identificar um único eventoId e v_evento. Preserve a estrutura do Master.');
  const id=ids[0][2], db=values[0][1];
  if(!isValidId(id)||!isValidId(db)) throw Error('ID inválido ou de exemplo. Use até 35 caracteres: a-z, 0-9 e hífens simples. Nunca use barras.');
  if(id!==db) throw Error(`Identificadores diferentes: config = ${id}; SQL = ${db}. Corrija antes de publicar.`);
  return id;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  try { const id=checkAlbum(readFileSync('album/config.js','utf8'),readFileSync('supabase/CRIAR-ALBUM-TESTE.sql','utf8'));console.log('OK: IDs idênticos e válidos: '+id); }
  catch(err){console.error('ERRO ALBUM-ID: '+err.message);process.exitCode=1;}
}
