import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { createServer as createHttpServer } from 'node:http';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';

let child, base, dataDir, mockProvider, mockPort, providerAuthorization;
async function freePort(){const s=createServer();s.listen(0,'127.0.0.1');await once(s,'listening');const p=s.address().port;await new Promise(r=>s.close(r));return p}
async function req(path,method='GET',data,cookie){const res=await fetch(base+path,{method,headers:{...(data?{'content-type':'application/json'}:{}),...(cookie?{cookie}: {})},body:data?JSON.stringify(data):undefined});const json=await res.json();return {res,json,cookie:res.headers.get('set-cookie')?.split(';')[0]}}
async function register(email){const r=await req('/api/register','POST',{name:'Test Trader',email,password:'mot-de-passe-test-2026'});assert.equal(r.res.status,201);return r.cookie}

before(async()=>{
 dataDir=await mkdtemp(join(tmpdir(),'dev-trade-test-'));mockPort=await freePort();mockProvider=createHttpServer(async(req,res)=>{providerAuthorization=req.headers.authorization;for await(const _ of req){};res.writeHead(200,{'content-type':'application/json'});res.end(JSON.stringify({output_text:JSON.stringify({instrument:'TEST',market_type:'stocks',side:'long',entry_price:'100',exit_price:'110',stop_loss:null,take_profit:null,quantity:'1',opened_at:'2026-01-01T10:00:00Z',closed_at:'2026-01-01T11:00:00Z',fees:'0',currency:'USD',gross_pnl:'10',net_pnl:'10',confidence:{instrument:.99,market_type:.9,side:.99,entry_price:.99,exit_price:.99,stop_loss:.2,take_profit:.2,quantity:.99,opened_at:.9,closed_at:.9,fees:.5,currency:.99,gross_pnl:.8,net_pnl:.8},source_notes:'mock provider result'})}));});mockProvider.listen(mockPort,'127.0.0.1');await once(mockProvider,'listening');const port=await freePort();base=`http://127.0.0.1:${port}`;
 child=spawn(process.execPath,['server.mjs'],{cwd:process.cwd(),env:{...process.env,PORT:String(port),DATA_DIR:dataDir,AI_PROVIDER_URL:`http://127.0.0.1:${mockPort}/v1/responses`,AI_API_KEY:'test-secret-not-real',AI_MODEL:'mock-vision'},stdio:'ignore'});
 for(let i=0;i<60;i++){try{if((await fetch(base+'/api/health')).ok)break}catch{}await new Promise(r=>setTimeout(r,100));}
 assert.equal((await fetch(base+'/api/health')).status,200);
});
after(async()=>{if(child){child.kill();await once(child,'exit').catch(()=>{})}if(mockProvider){mockProvider.close();await once(mockProvider,'close').catch(()=>{})}if(dataDir)await rm(dataDir,{recursive:true,force:true});});

test('authentification, isolation, trades, calculs et import CSV',async()=>{
 const cookieA=await register(`trader-a-${Date.now()}@example.test`),cookieB=await register(`trader-b-${Date.now()}@example.test`);
 let r=await req('/api/accounts','GET',null,cookieA);assert.equal(r.res.status,200);const account=r.json.accounts[0];
 r=await req('/api/strategies','POST',{name:'Test stratégie',description:'Test'},cookieA);assert.equal(r.res.status,201);const strategy=r.json.strategy;
 const trade={account_id:account.id,strategy_id:strategy.id,market:'STOCKS',instrument:'TEST',side:'LONG',status:'CLOSED',opened_at:'2026-01-01T10:00:00.000Z',closed_at:'2026-01-01T11:00:00.000Z',entry_price:'100',exit_price:'110',quantity:'2',multiplier:'1',fees:'1',currency:'USD',notes:'unit test'};
 r=await req('/api/trades','POST',trade,cookieA);assert.equal(r.res.status,201);const tid=r.json.trade.id;assert.equal(r.json.trade.gross_pnl,'20.00000000');assert.equal(r.json.trade.net_pnl,'19.00000000');
 r=await req('/api/stats','GET',null,cookieA);assert.equal(r.json.count,1);assert.equal(r.json.win_rate,100);assert.equal(r.json.net_pnl,'19.00000000');assert.equal(r.json.gross_profit,'20.00000000');
 r=await req('/api/stats?market=CRYPTO','GET',null,cookieA);assert.equal(r.json.count,0);r=await req('/api/stats?market=STOCKS&days=all','GET',null,cookieA);assert.equal(r.json.count,1);
 r=await req('/api/trades','GET',null,cookieB);assert.equal(r.json.trades.length,0);
 r=await req(`/api/trades/${tid}`,'DELETE',null,cookieB);assert.equal(r.res.status,404);
 const csv='market,instrument,side,status,opened_at,closed_at,entry_price,exit_price,quantity,fees,currency\nSTOCKS,CSV1,LONG,CLOSED,2026-01-02T10:00:00Z,2026-01-02T11:00:00Z,10,11,1,0,USD';
 r=await req('/api/import/preview','POST',{csv},cookieA);assert.equal(r.res.status,200);assert.equal(r.json.count,1);
 r=await req('/api/import/commit','POST',{csv,filename:'trades.csv'},cookieA);assert.equal(r.res.status,200);assert.equal(r.json.imported,1);assert.equal(r.json.errors.length,0);
 r=await req('/api/trades','GET',null,cookieA);assert.equal(r.json.trades.length,2);
 r=await req('/api/logout','POST',{},cookieA);assert.equal(r.res.status,200);r=await req('/api/trades','GET');assert.equal(r.res.status,401);
});

test('les valeurs financières invalides sont refusées',async()=>{
 const cookie=await register(`trader-c-${Date.now()}@example.test`);const r=await req('/api/trades','POST',{market:'MOON',instrument:'X',side:'LONG',status:'CLOSED',opened_at:'x',closed_at:'x',entry_price:'NaN',exit_price:'Infinity',quantity:'-Infinity',fees:'0',currency:'USD'},cookie);assert.equal(r.res.status,400);
 const acc=await req('/api/accounts','POST',{name:'Fake currency',currency:'ZZZ',initial_balance:'0'},cookie);assert.equal(acc.res.status,400);
});

test('une modification invalide conserve le trade et les devises ne sont pas additionnées',async()=>{
 const cookie=await register(`trader-d-${Date.now()}@example.test`),baseTrade={market:'STOCKS',instrument:'SAFE',side:'LONG',status:'CLOSED',opened_at:'2026-02-01T10:00:00Z',closed_at:'2026-02-01T11:00:00Z',entry_price:'10',exit_price:'12',quantity:'1',multiplier:'1',fees:'0',currency:'USD'};
 let r=await req('/api/trades','POST',baseTrade,cookie);assert.equal(r.res.status,201);const id=r.json.trade.id;
 r=await req(`/api/trades/${id}`,'PUT',{...baseTrade,entry_price:'bad'},cookie);assert.equal(r.res.status,400);
 r=await req('/api/trades','GET',null,cookie);assert.equal(r.json.trades.length,1);assert.equal(r.json.trades[0].entry_price,'10');
 r=await req('/api/trades','POST',{...baseTrade,instrument:'EURO',currency:'EUR'},cookie);assert.equal(r.res.status,201);
 r=await req('/api/stats','GET',null,cookie);assert.equal(r.json.multi_currency,true);assert.equal(r.json.net_pnl,null);assert.deepEqual(Object.keys(r.json.by_currency).sort(),['EUR','USD']);assert.equal(r.json.by_currency.USD.net_pnl,'2.00000000');
});

test('les fichiers PWA sont servis avec une politique de sécurité',async()=>{
 const page=await fetch(base+'/');assert.equal(page.status,200);assert.match(page.headers.get('content-security-policy')||'',/default-src 'self'/);assert.match(await page.text(),/DEV TRADE/);
 const manifest=await fetch(base+'/manifest.json');assert.equal(manifest.status,200);assert.match(manifest.headers.get('content-type')||'',/manifest\+json/);
 const worker=await fetch(base+'/sw.js');assert.equal(worker.status,200);assert.match(await worker.text(),/startsWith\('\/api\/'\)/);
});

test('la saisie IA exige le consentement et reste un brouillon avant validation humaine',async()=>{
 const cookie=await register(`trader-ai-${Date.now()}@example.test`);let r=await req('/api/ai/status','GET',null,cookie);assert.equal(r.json.extraction.status,'configured');assert.equal(JSON.stringify(r.json).includes('test-secret-not-real'),false);
 const image='data:image/png;base64,iVBORw0KGgo=';r=await req('/api/ai/extract','POST',{image_data:image,consent:false},cookie);assert.equal(r.res.status,400);
 r=await req('/api/ai/extract','POST',{image_data:image,consent:true},cookie);assert.equal(r.res.status,201);assert.equal(r.json.human_validation_required,true);assert.equal(providerAuthorization,'Bearer test-secret-not-real');const draft=r.json;
 r=await req('/api/ai/confirm','POST',{draft_id:draft.draft_id,trade:{market:'STOCKS',instrument:'TEST',side:'LONG',status:'CLOSED',opened_at:'2026-01-01T10:00:00Z',closed_at:'2026-01-01T11:00:00Z',entry_price:'100',exit_price:'110',quantity:'1',multiplier:'1',fees:'0',currency:'USD'}},cookie);assert.equal(r.res.status,201);assert.equal(r.json.trade.net_pnl,'10.00000000');
 r=await req('/api/ai/confirm','POST',{draft_id:draft.draft_id,trade:{}},cookie);assert.equal(r.res.status,404);
});

test('assistant analytique exige consentement et un echantillon minimum',async()=>{
 const cookie=await register(`trader-analysis-${Date.now()}@example.test`);let r=await req('/api/ai/analyze','POST',{consent:false},cookie);assert.equal(r.res.status,400);r=await req('/api/ai/analyze','POST',{consent:true},cookie);assert.equal(r.res.status,422);
});
