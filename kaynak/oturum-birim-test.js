// Gerçek ui.js içindeki oturum işlevleri, zaman ve depolama taklit edilerek sınanır.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const ui=fs.readFileSync(__dirname+'/ui.js','utf8');
const source=ui.slice(ui.indexOf('const OT_MS='),ui.indexOf('function away(s)'));
let n=1000000,store=new Map(),listeners={},elements={},saved=0,away=0;
const $=k=>elements[k]??=( {hidden:k==='#otkontrol',focus(){},value:'',textContent:'',inert:false} );
const c=vm.createContext({Date:{now:()=>n},performance:{timeOrigin:0,now:()=>n},sessionStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},menu:'',acc:3,S:{at:n,cash:1000},GS:50,$,document:{activeElement:null},save:()=>saved++,render:()=>{},away:s=>away+=s,addEventListener:(k,f)=>listeners[k]=f,crypto:require('node:crypto').webcrypto,Number,Uint32Array,Math});
const run=s=>vm.runInContext(s,c);run(source);
run('otBasla()');const first=run('otD');assert.equal(first,n+45*60e3);
n=first-1;assert.equal(run('otKontrol()'),false);c.Date.now=()=>n+7*864e5;assert.equal(run('otKontrol()'),false);c.Date.now=()=>n;n=first;assert.equal(run('otKontrol()'),true);
assert.equal(run('acc'),0);assert.equal($('#otkontrol').hidden,false);assert.equal($('#app').inert,true);assert.equal(saved,1);assert.equal(c.S.cash,1000);
$('#otinput').value='abcd';run('otDogrula()');assert.ok($('#othata').textContent);assert.equal(run('otD'),first);
run('otD=0;otKod="";otBasla();otKontrol()');assert.equal(run('otD'),first);assert.equal($('#otkontrol').hidden,false);
$('#otinput').value=run('otKod');run('otDogrula()');assert.equal(run('otD'),n+45*60e3);assert.equal($('#otkontrol').hidden,true);assert.equal($('#app').inert,false);
c.S.at=n;n+=50*60e3;run('catchUp()');assert.equal(away,45*60);assert.equal($('#otkontrol').hidden,false);
$('#otinput').value=run('otKod');run('otDogrula()');assert.equal(c.S.at,n);run('catchUp()');assert.equal(away,45*60);
// Gerçek kapatıp açma: tarayıcı oturum deposu ortadan kalkar, eski kayıt kalır.
run('otBitir()');store.clear();n+=2*60*60e3;run('otBasla()');assert.equal(run('otD'),n+45*60e3);assert.equal(run('otKontrol()'),false);
assert.equal(c.S.cash,1000);run('otBitir()');assert.equal(run('otD'),0);assert.equal(store.size,0);run('otBasla()');
for(let i=0;i<39;i++)assert.equal(run('otTekrar("tab:ure")'),false);
assert.equal(run('otTekrar("tab:ure")'),true);assert.ok($('#otmetin').textContent.includes('Çok hızlı'));assert.equal(run('otD'),n);assert.equal(c.S.cash,1000);
console.log('OK 45 dakika sınırı, kilit, yanlış/doğru kod, yenileme, çevrimdışı süre kesimi, kapatıp açma, menüden çıkma, tekrar şüphesi ve kayıt koruması');
