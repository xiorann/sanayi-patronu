// miras yerinde her küçük ürünle ilk iki yıl
const fs=require('fs');let s=fs.readFileSync(__dirname+'/sim.js','utf8').split("if(process.argv[2]=='t')")[0]+'globalThis.sell'+fs.readFileSync(__dirname+'/sim.js','utf8').split('globalThis.sell')[1].split("if(process.argv[2]=='x')")[0];
eval(s.replace('const X=globalThis.X,{P,C,tl}=X;','').replace("const fs=require('fs');",'').replace(/^let src/m,'var src'));const X=globalThis.X,{P,C}=X,M='istanbul.tuzla.aydinli';

const L=Object.values(X.ILID).flat().filter((_,i)=>i%12==0);for(const mode of['tek','kadro']){let n=0,bad=0,neg=0,w=1e9,ex=[];
for(const c of[M,...L])for(const p in X.P){X.set(X.fresh());const S=X.S();if(X.setupC(c,p,0)+15e4>S.cash)continue;const k=mode=='tek'?0:X.P[p].w,f=Object.assign(X.mkF(c,p,0),{id:1,w:k});S.cash-=X.setupC(c,p,0);if(k&&S.cash<k*X.C[c].wg*3e4+X.kadC(f))continue;if(c==M)S.mir.on=1;if(!k)S.me=1;S.fs.push(f);n++;let lo=1e9;
for(let d=0;d<180;d++){if(S.fs.length&&!S.bust)sell(S,0);X.day();lo=Math.min(lo,S.cash)}if(!S.fs.length||S.bust){bad++;ex.push(c+' '+p)}else if(S.cash<0)neg++;w=Math.min(w,lo)}
console.log(mode,n,'kuruluş, 180 gün düzenli satışla: batan',bad,'eksiye düşen',neg,'en düşük',X.tl(w),ex.slice(0,8).join(', '))}
