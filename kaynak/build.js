// parçaları tek dosyada birleştirir: node build.js
const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
fs.writeFileSync(__dirname+'/index.html',r('page.html').replace('/*ART*/',()=>r('art.js')).replace('/*CORE*/',()=>r('core.js')).replace('/*UI*/',()=>r('ui.js')).replace('/*PROV*/[]',()=>r('prov.json').trim()).replace('/*ILCE*/{}',()=>r('ilce.json').trim()).replace('/*MAH*/{}',()=>r('mah.json').trim()).replace('/*ILGEO*/{}',()=>r('ilgeo.json').trim()).replace('/*GEOC*/',()=>JSON.parse(r('geo.json')).c))
