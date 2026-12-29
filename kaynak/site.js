// site dosyasını hazırlar: yayin.html (karıştırılmış) -> ../index.html ve ../surum.json. Tek başına değil, "npm run kur" ile çalıştır
const fs=require('fs'),K=__dirname+'/../';let h=fs.readFileSync(__dirname+'/yayin.html','utf8');
if(/function initCloud|\/\* -{5,}/.test(h))throw Error('bu okunur sürüm, siteye konmaz');
const ad=h.match(/<title>(.*?)<\/title>/)[1],one=(a,b)=>{if(h.split(a).length!=2)throw Error('bulunamadı: '+a);h=h.replace(a,()=>b)};
h=h.replace(/<meta name="claude:search"[^>]*>\n?/,'');
one('<meta name="viewport"',`<meta name="description" content="Türkçe fabrika ve holding kurma oyunu.">
<meta property="og:title" content="${ad}"><meta property="og:description" content="Fabrikanı kur, holdingini büyüt.">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="ikon-192.png"><link rel="apple-touch-icon" href="ikon-180.png">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="${ad}"><meta name="theme-color" content="#0878b8">
<meta name="viewport"`);
const i=h.lastIndexOf('</body>');h=h.slice(0,i)+`<script>navigator.serviceWorker?.register('sw.js').catch(()=>{})</script>`+h.slice(i);
const v=+fs.readFileSync(__dirname+'/ui.js','utf8').match(/const VER=(\d+)/)[1];
fs.writeFileSync(K+'index.html',h);fs.writeFileSync(K+'surum.json',`{"v":${v}}\n`);console.log('site hazır, sürüm no',v,'boyut',h.length);
