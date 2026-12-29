// hammadde üretimi denetimi: mal dengesi, para dengesi, tahmin ile gerçek, iki fabrikaya paylaşım
const fs=require('fs');let s=fs.readFileSync(__dirname+'/core.js','utf8').replace('/*ILCE*/{}',()=>fs.readFileSync(__dirname+'/ilce.json','utf8')).replace('/*MAH*/{}',()=>fs.readFileSync(__dirname+'/mah.json','utf8')).replace('/*PROV*/[]',()=>fs.readFileSync(__dirname+'/prov.json','utf8'));
s='const toast=()=>{},snd=()=>{},dlg=()=>{};'+s+`;ktDay=kzDay=()=>{};
const mk=(c,p,x)=>Object.assign(mkF(c,p,0),{id:S.nid++,b:null},x);const step=()=>{for(let i=0;i<20;i++){flow(.05);S.fr+=.05}newDay();S.ev=null;S.os=[]};let bad=0;const chk=(n,ok,x)=>{if(!ok){bad++;console.log('HATA',n,x||'')}};const sum=[];
for(const p in P){
 // 1) para ve mal dengesi: yalnız alan, fabrika hammaddeyi harcamasın diye her gün ölç
 S=fresh();S.tut=0;S.cash=1e15;S.fs=[mk('konya.karatay',p)];S.fs[0].w=P[p].w;newRw('konya.karatay',p,2,0);const a=S.rw[0],f=S.fs[0],pr=rW(p)*mv(f);f.yo=1;f.po=1;
 let made=0,got=0;const G=rGive;let out=0,used=0,idle=0,day0=0,buy=0,harv=0;
 for(let d=0;d<120;d++){const ready=!(a.b>0);const s0=a.st+a.gr+(a.dp||0),h0=f.hm;f.td={};const v0=ready?rV(a)/30:0;const full=a.st+a.gr>=rCap(a);step();f.st=0;const m=(f.yd.made||0);const gv=(f.hm-h0+m)*pr,mk1=a.st+a.gr+(a.dp||0)-s0+gv;out+=mk1;used+=gv;if(ready){day0++;if(full)idle++;chk(p+' üretim fazla',mk1<v0*1.02+1,[mk1,v0])}if(f.hm<dayR(f)*.5&&ready&&a.st<1)buy++;if(f.why=='Hammadde bitti'||f.hm<1){f.hm+=dayR(f)*2;f.hc+=dayR(f)*2*mP(f)}}
 const e=rEst('konya.karatay',p,2,0);sum.push([p,'gün',day0,'dolu',idle,'üretim/tahmin',(out/(e.v/30*day0)).toFixed(2),'fabrikaya/ihtiyaç',(used/(e.nd/30*day0)).toFixed(2),'işçi',a.w,rNd(a.c,p,2)].join(' '));
 // 2) iki fabrika, küçük alan: paylaşım
 S=fresh();S.tut=0;S.cash=1e15;S.fs=[mk('konya.karatay',p),mk('konya.karatay',p)];for(const q of S.fs)q.w=P[p].w,q.yo=1,q.po=1;newRw('konya.karatay',p,1,0);S.rw[0].b=0;S.rw[0].w=9999;const g=[0,0];for(let d=0;d<60;d++){step();S.fs.forEach((q,i)=>{g[i]+=q.yd.made||0;q.st=0})}if(Math.min(...g)<Math.max(...g)*.5)sum.push('   PAYLAŞIM bozuk '+p+' '+g.map(x=>Math.round(x)));
 // 3) büyütürken eldeki mal gider mi
 S=fresh();S.tut=0;S.cash=1e15;S.fs=[mk('konya.karatay',p)];S.fs[0].w=P[p].w;newRw('konya.karatay',p,1,0);{const a=S.rw[0];a.b=2;a.up=1;a.st=rCap(a);const s0=a.st;flow(.05);if(a.st==s0)sum.push('   BÜYÜTÜRKEN mal bekliyor '+p)}
 // 4) tek başına oyuncu: ay sonunda gerçek para farkı ile tahmin
 const go=rw=>{S=fresh();S.tut=0;S.cash=1e15;const f=mk('konya.karatay',p);f.w=P[p].w;f.yo=1;f.po=1;S.fs=[f];if(rw){newRw('konya.karatay',p,2,0);S.rw[0].b=0;S.rw[0].w=rNd('konya.karatay',p,2)}buyRaw(f,7);const c=S.cash,h=f.hm;for(let d=0;d<210;d++){if(rawD(f)<1.5)buyRaw(f,3);for(const k in S.ix)S.ix[k]=1;step();S.cash+=f.st*0;f.st=0;f.w=P[p].w;f.mo=80;f.bk=0;if(rw){const a=S.rw[0];if((a.dp||0)>rDpC(a)*.8){S.cash+=rTop(a);a.st=a.dp=0}}}const a=S.rw[0];return S.cash-c+(f.hm-h)*mP(f)+(a?(a.st+a.gr+(a.dp||0))*TUC*.93:0)};
 const real=(go(1)-go(0))/7;sum.push('   aylık fayda gerçek '+tl(real)+' tahmin '+tl((S.rw=[],rEst('konya.karatay',p,2,0).sv)));
}
console.log(sum.join('\\n'));console.log('hata',bad)`;(0,eval)(s)
