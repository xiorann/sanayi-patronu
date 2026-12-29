// ekonomi botu: arayüzsüz, dikkatli bir oyuncu gibi oynar
const fs=require('fs');let src=fs.readFileSync(__dirname+'/core.js','utf8').replace('/*ILCE*/{}',()=>fs.readFileSync(__dirname+'/ilce.json','utf8')).replace('/*MAH*/{}',()=>fs.readFileSync(__dirname+'/mah.json','utf8')).replace('/*PROV*/[]',()=>fs.readFileSync(__dirname+'/prov.json','utf8'));
src='const toast=()=>{},snd=()=>{},dlg=()=>{};'+src+';globalThis.X={P,ILID,make,tapV,gain1,hire1,flow,C,MK,ST,eco,hafta,mkF,est,setupC,placeC,fresh,day,month,value,open_,need,capM,lim,rate,tl,S:()=>S,set:s=>{S=s},hqc,num,LIC:MK,RV,TRFEE,START,inv,jobNet,takeJob,toptan,stk,capP,prods,stM,jobTr,buyRaw,kadC,ekh,rawC,rawD,newDep,depF,DS,depC,okD,giveTs,trip,move,hire,eurPay,ayS,EV,WT}';(0,eval)(src);
const X=globalThis.X,{P,C,tl}=X;
if(process.argv[2]=='t'){X.set(X.fresh());for(const k in P){const row=[];for(const r of['k','t']){const l=Object.values(C).filter(c=>c.r==r).map(c=>{const e=X.est(c.id,k,0);return[e.net,c.ad,X.setupC(c.id,k,0),e.net/e.sale]}).sort((a,b)=>b[0]-a[0]);const m=l[l.length>>1];row.push(`${l[0][1]} ${(l[0][3]*100).toFixed(0)}% ${X.ayS(l[0][2]/l[0][0])} | orta ${(m[3]*100).toFixed(0)}% ${X.ayS(m[2]/m[0])} | kötü ${(l[l.length-1][3]*100).toFixed(0)}%`)}console.log(k.padEnd(9),'ham',P[k].raw.toFixed(2),tl(X.setupC('konya',k,0)).padEnd(9),'KIB',row[0],' TR',row[1])}process.exit()}
if(process.argv[2]=='i'){X.set(X.fresh());const r=[];for(const k in X.ILID)for(const c of X.ILID[k])for(const p of['makarna','tisort','oto','bal']){const e=X.est(c,p,0);r.push([X.setupC(c,p,0)/e.net,c,p,(e.net/e.sale*100).toFixed(0)+'%',C[c].san?'san':C[c].kir?'kır':''])}for(const p of['makarna','tisort','oto','bal']){const l=r.filter(x=>x[2]==p&&x[0]>0&&C[x[1]].r=='t').sort((a,b)=>a[0]-b[0]);console.log(p,[0,1,2,l.length>>2,l.length>>1,l.length*3>>2,l.length-1].map(i=>l[i][1]+' '+l[i][4]+' '+l[i][3]+' '+l[i][0].toFixed(0)+'ay').join(' | '))}for(const c of X.ILID.ankara.slice(0,25))console.log(c,C[c].rent,Math.round(C[c].wg*51500),C[c].log.toFixed(2),X.est(c,'makarna',0).net|0);process.exit()}
// günde 3 kez bakar, iyi fiyatlı işi alır, depo dolarsa toptancıya verir
globalThis.sell=(S,smart)=>{for(const f of X.open_()){if(X.rawD(f)<2){if(X.rawC(f,15)<S.cash*.5)X.buyRaw(f,15);else if(X.rawC(f,3)<S.cash+X.ekh())X.buyRaw(f,3)}if(!X.depF(f).length)X.newDep(f.c,0,'tas')}for(let k=0;k<3;k++){for(const o of S.os.filter(o=>!o.on).sort((a,b)=>X.jobNet(b)/b.q-X.jobNet(a)/a.q)){const full=X.stk(o.p)/X.capP(o.p);if(X.stk(o.p)>=o.q&&X.jobNet(o)>0&&(o.pf>1.0||full>.4||!smart))X.takeJob(o)}if(k<2){X.flow(.33);S.fr+=.33}}for(const p of X.prods())if(X.stk(p)/X.capP(p)>.9)X.toptan(p,.4)};
if(process.argv[2]=='x')process.exit();
const runs=[];for(let r=0;r<6;r++){X.set(X.fresh());const log=[];let min=1e9,bust=0,S=X.S();const smart=r<4;
 const go=(c,p)=>{const co=X.placeC(c,p,0);S.cash-=co;const f=Object.assign(X.mkF(c,p,0),{id:S.nid++,b:{st:0,on:0,t:0},paid:co});f.w=0;S.fs.push(f);log.push(`${S.d}.gün ${C[c].ad} ${P[p].ad}`)};
 for(let d=0;d<30*24+1;d++){
  for(const f of S.fs)if(f.b&&!f.b.on){const o=X.ST[f.b.st][2],i=f.b.st==2?1:0,c=o[i][1](f);if(S.cash>c){S.cash-=c;f.paid+=c;f.b.on=1;f.b.t=o[i][2];const e=o[i][4];if(e.self)f.b.self=1;if(e.q)f.q=e.q;if(e.m)f.mo=e.m}}
  if(d%10==0){const pend=S.fs.some(f=>f.b);if(!pend){let b=null;for(const c in C)if(C[c].r=='k'||S.tr)for(const p in P){if(X.open_().filter(f=>f.p==p).length>=2)continue;const s=X.setupC(c,p,0);if(s>S.cash*(smart?.78:.97))continue;const e=X.est(c,p,0);const q=e.net/s*(s>S.cash*.1?1:.3);if(e.net>0&&(!b||q>b[0]))b=[q,c,p]}
    if(r>=4&&!S.fs.length){const cs=Object.keys(C).filter(c=>C[c].r=='k');b=[1,cs[r%6],r==4?'makarna':'tisort'];if(X.setupC(b[1],b[2],0)>S.cash)b[2]='gazoz'}
    if(b)go(b[1],b[2]);else if(!S.tr&&S.cash>X.TRFEE*2&&S.fs.length>1){S.cash-=X.TRFEE;S.tr=1;S.lic.t=1;log.push(Math.round(S.d/30)+'.ay TÜRKİYE')}}
   for(const f of X.open_()){const n=X.hire(f);if(n&&S.cash>n){S.cash-=n;f.w=X.need(f)}}
   for(const k of['de','gb','us'])if(S.fs.length>2&&!S.lic[k]&&S.cash>X.MK[k][8]*3){S.cash-=X.MK[k][8];S.lic[k]=1}
   for(const k of['paz','arge','sat'])if(S.cash>X.hqc(k)*4){S.cash-=X.hqc(k);S.hq[k]++}
   for(const k in S.w)if(S.w[k]){S.cash+=S.w[k]*S.kr[k];S.w[k]=0}
   if(S.ev!==null){X.EV[S.ev][3][2]();S.ev=null}}
  sell(S,smart);X.day();min=Math.min(min,S.cash);if(S.bust){bust=S.d;break}
  if([12,24,36,60,120,180,240].includes(S.d/30))log.push(`[${S.d/360}y ${tl(X.value())} ${S.fs.length}f aylık ${tl(S.last?.net||0)}]`)}
 console.log(r,smart?'dikkatli':'gelişigüzel','en düşük kasa',tl(min),bust?'İFLAS '+bust/30:'','\n  ',log.slice(0,34).join(' > '))}
