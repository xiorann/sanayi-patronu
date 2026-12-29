// testlerin tarayıcısı: Playwright'ın aynısı, ama oyunun gerçek veritabanına ve girişine giden her istek kesilir.
// Böylece test oyuncuları sıralamada, pazarda, sohbette ya da "kim oynuyor" listesinde görünmez. Bu dosyayı atlama.
const pw=require('playwright'),YASAK=/firebasedatabase|identitytoolkit|securetoken/,GOR=process.env.ISTEK;
const kes=c=>c.route(YASAK,r=>{if(GOR)console.log('KESİLDİ',r.request().method(),r.request().url().split('?')[0]);return r.abort()});
const launch=async o=>{const b=await pw.chromium.launch({executablePath:process.env.CHROME||undefined,...o}),yeni=b.newContext.bind(b);
b.newContext=async x=>{const c=await yeni(x);await kes(c);return c};
b.newPage=async x=>{const c=await b.newContext(x),p=await c.newPage();p.once('close',()=>c.close().catch(()=>{}));return p};return b};
module.exports={...pw,devices:pw.devices,chromium:{launch}};
