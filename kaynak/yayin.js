// yayın sürümü: index.html (okunur) -> yayin.html (sıkıştırılmış, isimleri karıştırılmış). node yayin.js
// 'deneme' ile çalıştırılırsa isimler dışarıdan görünür kalır, test.js ve smoke.js o sürümde de koşar.
const fs=require('fs'),{minify}=require('terser');
(async()=>{const h=fs.readFileSync(__dirname+'/index.html','utf8'),a=h.indexOf('<script>')+8,b=h.lastIndexOf('</script>'),t=process.argv[2]=='deneme';
const js=h.slice(a,b),r=await minify(t?js:'(()=>{'+js+'\n})()',{ecma:2020,compress:{passes:2,toplevel:!t},mangle:{toplevel:!t},format:{comments:false,inline_script:true}});
const css=h.slice(0,a).replace(/\/\*[\s\S]*?\*\//g,'').replace(/<!--[\s\S]*?-->/g,'').replace(/<style>[\s\S]*?<\/style>/,s=>s.replace(/\n+/g,''));
const out=css+r.code+h.slice(b);fs.writeFileSync(t?process.argv[3]:__dirname+'/yayin.html',out);console.log(t?'deneme':'yayın',h.length,'->',out.length)})()
