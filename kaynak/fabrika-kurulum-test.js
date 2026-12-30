const {chromium}=require('./tarayici'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch();try{for(const width of [320,390]){
const ctx=await b.newContext({viewport:{width,height:760},serviceWorkers:'block'}),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));const html=fs.readFileSync(__dirname+'/index.html','utf8');
await ctx.route('**/*',r=>r.request().url()==='http://oyun.test/'?r.fulfill({contentType:'text/html;charset=utf-8',body:html}):r.abort());await p.goto('http://oyun.test/');
const r=await p.evaluate(()=>{menu='';drawMenu();step=()=>{};S=fresh();S.named=1;S.tut=0;S.tr=1;S.cash=510e9;const c='ankara.akyurt.balikhisar',d='ankara.akyurt.bugduz';yurt(c);yurt(d);cid=c;tab='map';S.fs=['gazoz','lokum','kapi'].map((p,i)=>Object.assign(mkF(c,p,0),{id:i+1,b:null,w:5}));S.nid=4;fid=1;render();const r=[];
for(const k of ['devbat','etir']){const before=S.fs.length,old=S.cash;act('kur');r.push(!wiz&&/3 fabrika sınırı/.test($('#toast').textContent));wiz={p:k,own:0,s:3};render();act('wok');r.push(S.fs.length===before&&S.cash===old&&/3 fabrika sınırı/.test($('#toast').textContent));wiz=''}
cid=d;for(const k of ['devbat','etir']){act('tab:map');cid=d;act('kur');act('wp:'+k);if(wiz.s===2)act('wo:0');const n=S.fs.length;act('wok');r.push(S.fs.length===n+1&&S.fs.at(-1).p===k)}return r});
assert.ok(r.every(Boolean),JSON.stringify(r));assert.deepEqual(errs,[]);console.log(width+'px: limit uyarısı, değişmeyen kasa ve iki yeni fabrika OK');await ctx.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
