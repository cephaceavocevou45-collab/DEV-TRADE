import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import worker from '../cloudflare/worker.mjs';

function d1Mock(db){
  const prepare=sql=>({bind:(...args)=>({first:async()=>db.prepare(sql).get(...args)||null,all:async()=>({results:db.prepare(sql).all(...args)}),run:async()=>({success:true,meta:{changes:Number(db.prepare(sql).run(...args).changes)}})})});
  return {prepare,batch:async statements=>{db.exec('BEGIN');try{const results=[];for(const statement of statements)results.push(await statement.run());db.exec('COMMIT');return results}catch(e){db.exec('ROLLBACK');throw e}}};
}
async function setup(){const db=new DatabaseSync(':memory:');db.exec('PRAGMA foreign_keys=ON');db.exec(await readFile(new URL('../cloudflare/migrations/0001_initial.sql',import.meta.url),'utf8'));return {db,DB:d1Mock(db),ASSETS:{fetch:async req=>new Response(`asset:${new URL(req.url).pathname}`)}}}
async function call(env,path,method='GET',data,cookie){const res=await worker.fetch(new Request(`https://dev-trade.test${path}`,{method,headers:{...(data?{'content-type':'application/json','origin':'https://dev-trade.test'}:{}),...(cookie?{cookie}: {})},body:data?JSON.stringify(data):undefined}),env);let json={};try{json=await res.json()}catch{}return {res,json,cookie:res.headers.get('set-cookie')?.split(';')[0]}}

test('Worker Cloudflare: actifs statiques et healthcheck',async()=>{const env=await setup();const health=await call(env,'/api/health');assert.equal(health.res.status,200);assert.equal(health.json.database,'cloudflare-d1');const asset=await worker.fetch(new Request('https://dev-trade.test/'),env);assert.equal(await asset.text(),'asset:/')});

test('Worker Cloudflare: inscription, D1, calculs et isolation',async()=>{const env=await setup();let r=await call(env,'/api/register','POST',{name:'Trader One',email:'one@example.test',password:'mot-de-passe-solide-123'});assert.equal(r.res.status,201);const cookie=r.cookie;let a=await call(env,'/api/accounts','GET',null,cookie);assert.equal(a.json.accounts.length,1);const trade={account_id:a.json.accounts[0].id,market:'STOCKS',instrument:'TEST',side:'LONG',status:'CLOSED',opened_at:'2026-01-01T10:00:00Z',closed_at:'2026-01-01T11:00:00Z',entry_price:'100',exit_price:'110',quantity:'2',multiplier:'1',fees:'1',currency:'USD'};r=await call(env,'/api/trades','POST',trade,cookie);assert.equal(r.res.status,201);assert.equal(r.json.trade.net_pnl,'19.00000000');r=await call(env,'/api/stats','GET',null,cookie);assert.equal(r.json.count,1);assert.equal(r.json.net_pnl,'19.00000000');const other=await call(env,'/api/trades');assert.equal(other.res.status,401);env.db.close()});

test('Worker Cloudflare: rejette les mutations cross-origin',async()=>{const env=await setup();const registration=await worker.fetch(new Request('https://dev-trade.test/api/register',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:'Trader',email:'x@example.test',password:'mot-de-passe-solide-123'})}),env);const cookie=registration.headers.get('set-cookie').split(';')[0];const response=await worker.fetch(new Request('https://dev-trade.test/api/accounts',{method:'POST',headers:{cookie,origin:'https://evil.example','content-type':'application/json'},body:JSON.stringify({name:'bad'})}),env);assert.equal(response.status,403);env.db.close()});
