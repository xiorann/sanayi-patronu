const low=s=>s.toLocaleLowerCase('tr').replace(/(^|[^a-zçğıöşü])iha(?!r)/g,'$1İHA').replace(/^mr /,'MR ');
/* ---------- ürünler: ad, birim, raf fiyatı ₺, tahmini mi, grup, bir hattın aylık malı (Mn ₺), hat yatırımı (Mn ₺), işçi, m², enerji payı, nakliye ağırlığı, hammadde, tedarikçi ürünler ---------- */
const PD={
gazoz:['Gazoz','şişe',35,1,'g',1.8,2.9,5,350,.06,.10,'Şeker, meyve özü, su','cam'],
suyu:['Meyve suyu','litre',142,0,'g',1.7,2.7,5,300,.05,.09,'Taze meyve','cam'],
cay:['Çay','kilo',359,0,'g',3.4,6,7,700,.07,.05,'Yaş çay','ambalaj'],
makarna:['Makarna','paket',29,1,'g',1.9,3.2,5,400,.07,.09,'Durum buğdayı','ambalaj'],
cips:['Patates cipsi','paket',99,0,'g',2.2,3.8,6,400,.07,.11,'Patates, yağ','ambalaj'],
hellim:['Hellim ve peynir','kilo',450,1,'g',2.3,3.8,6,300,.06,.05,'Süt','ambalaj'],
yag:['Zeytinyağı','teneke',1500,0,'g',2.6,3.9,4,350,.04,.05,'Zeytin',''],
pekmez:['Pekmez','kavanoz',130,0,'g',1.4,2.2,4,250,.07,.05,'Harnup, üzüm','cam'],
salca:['Salça','kavanoz',95,1,'g',1.9,3,5,400,.08,.07,'Domates, biber','cam'],
bal:['Bal','kavanoz',480,1,'g',1.5,2,4,200,.03,.03,'Petek balı','cam'],
findik:['Fındık ezmesi','kavanoz',210,1,'g',2.6,4.2,6,350,.05,.04,'Fındık','cam'],
kayisi:['Kuru meyve','kilo',420,1,'g',2.1,2.9,6,350,.04,.04,'Kayısı, incir, üzüm','ambalaj'],
lokum:['Lokum','kutu',260,1,'g',1.8,2.5,6,250,.05,.04,'Şeker, nişasta','ambalaj'],
cikolata:['Çikolata','paket',60,1,'g',3.2,6.2,8,450,.06,.04,'Kakao, süt, şeker','ambalaj'],
baklava:['Baklava','kilo',1950,0,'g',2.8,4,9,350,.05,.04,'Fıstık, un, yağ','ambalaj'],
dondurma:['Dondurma','kilo',380,1,'g',2.4,4.5,6,350,.10,.07,'Süt, salep','ambalaj'],
ambalaj:['Ambalaj','koli',25,1,'m',2.4,4.3,5,600,.07,.12,'Karton, plastik',''],
cam:['Cam şişe','şişe',9,1,'m',6,14,12,1500,.18,.13,'Kum, soda',''],
kumas:['Kumaş','metre',220,1,'m',7,16,18,1800,.10,.04,'Pamuk ipliği',''],
seramik:['Seramik','m²',420,1,'m',9,21,22,3500,.17,.12,'Kil, feldspat',''],
mermer:['Mermer','m²',1600,1,'m',8,17,14,3000,.10,.14,'Blok mermer',''],
celik:['Çelik boru','ton',38000,1,'c',30,62,34,6000,.12,.09,'Hurda, sac',''],
tisort:['Tişört','adet',350,1,'e',4.2,6,26,900,.03,.03,'Kumaş','kumas'],
ayakkabi:['Ayakkabı','çift',1900,1,'e',5.5,9,30,1200,.03,.03,'Deri, taban','ambalaj'],
hali:['Halı','m²',1400,1,'e',7,15,20,2200,.06,.05,'İplik','kumas'],
koltuk:['Koltuk takımı','takım',45000,1,'e',8,13,28,2500,.03,.10,'Kereste, sünger','kumas'],
scooter:['Elektrikli scooter','adet',62000,1,'e',14,27,24,2000,.02,.04,'Batarya, motor, şasi','celik'],
beyaz:['Buzdolabı','adet',32000,1,'e',40,84,60,6000,.03,.07,'Sac, kompresör','celik cam'],
tel:['Akıllı telefon','adet',30499,0,'a',160,340,190,6000,.01,.01,'Çip, ekran','cam'],
traktor:['Traktör','adet',3150000,0,'a',90,190,120,12000,.02,.04,'Döküm, motor','celik'],
iha:['İHA','adet',9e7,1,'s',260,560,280,9000,.01,.01,'Kompozit, elektronik','celik'],
oto:['Otomobil','adet',1499900,0,'a',420,880,430,40000,.03,.04,'Sac, motor, lastik','celik cam kumas'],
camasir:['Çamaşır makinesi','adet',26000,1,'e',36,74,54,5400,.03,.07,'Sac, motor, kart','celik'],
klima:['Klima','adet',30000,1,'e',38,78,56,5200,.03,.06,'Sac, kompresör, motor','celik'],
fren:['Fren takımı','takım',2500,1,'y',2.4,3.6,5,300,.05,.05,'Demir, balata',''],
motor:['Elektrik motoru','adet',2200,1,'y',3.2,5.2,7,450,.05,.05,'Bakır, mıknatıs',''],
lastik:['Lastik','adet',3000,1,'y',3.6,6,8,600,.08,.07,'Kauçuk, çelik tel',''],
batarya:['Batarya','adet',550,1,'y',4,7,8,500,.05,.03,'Lityum',''],
kompresor:['Kompresör','adet',3200,1,'y',4.2,7,9,600,.05,.05,'Bakır, döküm gövde',''],
kart:['Elektronik kart','adet',900,1,'y',4.8,8.4,10,500,.03,.02,'Bakır, çip',''],
ekran:['Ekran','adet',1500,1,'y',8,15,14,1000,.05,.03,'Cam, panel filmi',''],
blok:['Motor bloğu','adet',70000,1,'y',20,38,28,3000,.08,.06,'Döküm demir',''],
zirhli:['Zırhlı araç','adet',3.6e7,1,'s',230,480,230,14000,.03,.03,'Sac, motor, zırh','celik'],
plaka:['Zırh plakası','takım',35e5,1,'s',22,42,30,3000,.09,.06,'Çelik, seramik','celik'],
ihamotor:['İHA motoru','adet',45e5,1,'s',14,27,20,1200,.03,.01,'Titanyum, bakır',''],
govde:['Kompozit gövde','adet',4e6,1,'s',12,23,18,1500,.04,.02,'Karbon elyaf',''],
kamera:['Gözetleme kamerası','adet',5e6,1,'s',16,30,20,900,.02,.01,'Mercek, algılayıcı',''],
insdem:['İnşaat demiri','ton',29000,1,'c',26,52,28,5000,.12,.10,'Hurda',''],
civata:['Vida ve cıvata','koli',1800,1,'c',3.4,5.6,8,500,.06,.06,'Çelik sac',''],
tencere:['Tencere seti','takım',3200,1,'c',5,8.5,14,900,.04,.04,'Çelik sac','ambalaj'],
bicak:['Çatal bıçak takımı','takım',2400,1,'c',3.6,6,10,600,.04,.03,'Çelik sac','ambalaj'],
kapi:['Çelik kapı','adet',14500,1,'c',7,12.5,16,1500,.05,.06,'Çelik sac',''],
raf:['Depo rafı','takım',6500,1,'c',5.5,9.5,11,1200,.05,.09,'Çelik sac',''],
radyator:['Radyatör','adet',4200,1,'c',8,15,18,1600,.07,.08,'Çelik sac',''],
bisiklet:['Bisiklet','adet',9500,1,'c',7.5,13,18,1400,.03,.05,'Çelik sac','lastik'],
konteyner:['Konteyner ev','adet',240000,1,'c',22,40,40,5000,.04,.09,'Çelik sac','cam'],
folyo:['Alüminyum folyo','rulo',85,1,'c',2.8,4.6,6,450,.07,.05,'Alüminyum','ambalaj'],
pencere:['Alüminyum pencere','adet',5200,1,'c',6,10.5,14,1300,.04,.06,'Alüminyum','cam'],
kablo:['Elektrik kablosu','metre',48,1,'c',5,9,10,900,.06,.04,'Bakır',''],
jant:['Alüminyum jant','adet',4800,1,'y',6,11,12,900,.08,.05,'Alüminyum',''],
masa:['Yemek masası','takım',21000,1,'e',6.5,11,18,1600,.03,.09,'Kereste','kumas'],
oyuncak:['Ahşap oyuncak','adet',420,1,'e',2.4,3.6,9,400,.03,.03,'Kereste','ambalaj'],
parke:['Parke','m²',780,1,'m',5.5,10,12,1800,.06,.09,'Kereste',''],
kombi:['Kombi','adet',34000,1,'e',24,47,38,3600,.03,.05,'Çelik sac, motor, kart','celik'],
romork:['Römork','adet',185000,1,'a',30,58,44,5500,.04,.05,'Çelik sac, jant, lastik','celik'],
tv:['Televizyon','adet',24000,1,'a',70,145,90,7000,.02,.03,'Ekran, kart','cam'],
laptop:['Dizüstü bilgisayar','adet',32000,1,'a',110,230,130,5500,.01,.01,'Ekran, kart, batarya','cam'],
seker:['Toz şeker','kilo',42,1,'g',2.4,4.2,6,500,.09,.1,'Şeker pancarı','ambalaj'],
un:['Un','kilo',32,1,'g',2.2,3.6,5,400,.07,.11,'Buğday','ambalaj'],
yogurt:['Yoğurt ve ayran','kilo',75,1,'g',2.1,3.5,6,350,.07,.06,'Süt','ambalaj'],
konserve:['Konserve','kutu',85,1,'g',2.3,3.7,6,450,.08,.07,'Domates, sebze',''],
donuk:['Dondurulmuş gıda','paket',110,1,'g',2.6,4.6,6,450,.11,.08,'Patates, sebze','ambalaj'],
cimento:['Çimento','ton',2900,1,'m',18,38,20,5000,.17,.15,'Kireç taşı, kil',''],
tugla:['Tuğla','palet',4200,1,'m',4,8,10,1800,.14,.13,'Kil',''],
kova:['Plastik kova ve kasa','adet',140,1,'b',2.8,4.8,6,500,.09,.07,'Plastik granül',''],
poset:['Plastik ambalaj','rulo',95,1,'b',2.6,4.4,5,450,.08,.05,'Plastik granül',''],
boya:['Boya','kova',1450,1,'b',4.6,7.6,8,700,.04,.07,'Kimyasal, pigment',''],
sunger:['Sünger','m³',3800,1,'b',3,5,7,900,.05,.1,'Kimyasal köpük',''],
deterjan:['Temizlik ürünü','bidon',160,1,'b',3.4,5.4,7,500,.04,.08,'Kimyasal, su',''],
gubre:['Gübre','çuval',1100,1,'b',6.5,12.5,10,1800,.09,.11,'Kimyasal mineral',''],
gaz:['Endüstriyel gaz','tüp',950,1,'b',4.2,8.6,8,900,.15,.08,'Hava, kimyasal',''],
kagit:['Kâğıt','koli',620,1,'b',7.5,15,12,2200,.13,.09,'Selüloz',''],
karton:['Karton','koli',410,1,'b',6,11.5,10,1900,.12,.1,'Selüloz, atık kâğıt',''],
profil:['Metal profil','boy',680,1,'c',7,12.5,12,1600,.07,.08,'Çelik sac',''],
bakirb:['Bakır boru','metre',190,1,'c',6,11,11,1000,.07,.04,'Bakır',''],
sanziman:['Şanzıman','adet',48000,1,'y',18,34,26,2400,.06,.05,'Döküm demir',''],
bilpar:['Bilgisayar parçası','adet',2600,1,'y',9,16.5,16,900,.03,.02,'Bakır, çip',''],
hasparca:['Hassas metal parça','adet',650,1,'y',4.4,7.6,9,500,.06,.04,'Çelik sac',''],
lamba:['LED lamba','adet',180,1,'e',4.5,7.4,12,600,.03,.04,'Bakır, cam',''],
sarj:['Şarj aleti','adet',450,1,'e',5,8.4,12,600,.02,.02,'Plastik, bakır',''],
gunes:['Güneş paneli','adet',5200,1,'n',32,64,44,4200,.05,.05,'Kum, silisyum','cam'],
tezgah:['CNC tezgâhı','adet',2400000,1,'n',55,110,70,6000,.03,.04,'Döküm gövde, motor','celik'],
tarim:['Pulluk ve mibzer','adet',290000,1,'n',20,37,36,3800,.04,.06,'Çelik sac','celik'],
ismak:['İş makinesi','adet',5200000,1,'n',120,250,150,13000,.03,.04,'Gövde, motor','celik'],
robot:['Robot kol','adet',1650000,1,'n',70,145,80,4500,.02,.02,'Gövde, motor, kart','celik'],
sogutma:['Soğutma dolabı','adet',58000,1,'n',26,50,42,3800,.04,.06,'Çelik sac, kompresör','cam'],
hasta:['Hasta yatağı','adet',64000,1,'n',18,33,30,2600,.03,.05,'Çelik sac, motor','kumas'],
mikro:['Mikroskop','adet',38000,1,'n',12,22,20,900,.02,.01,'Alüminyum, mercek','cam'],
kamyon:['Kamyon','adet',5400000,1,'d',290,620,260,18000,.03,.04,'Gövde, motor, şanzıman','celik'],
cerrahi:['Cerrahi alet seti','takım',48000,1,'d',210,450,230,9000,.03,.01,'Krom, çelik',''],
paslan:['Paslanmaz mutfak','takım',320000,1,'d',240,510,250,14000,.06,.05,'Krom, çelik sac','celik'],
borcam:['Isıya dayanıklı cam','takım',950,1,'d',230,500,210,14000,.12,.07,'Bor, kum',''],
elyaf:['Cam elyaf','rulo',7800,1,'d',220,470,180,15000,.12,.06,'Bor, kum',''],
otobus:['Elektrikli otobüs','adet',17000000,1,'d',560,1220,480,26000,.03,.03,'Gövde, batarya, motor','cam'],
trafo:['Güç trafosu','adet',42000000,1,'d',480,1040,330,20000,.04,.05,'Bakır, silisli sac','celik'],
ilac:['İlaç','kutu',240,1,'d',600,1330,460,16000,.03,.01,'Tıbbi bitki, etken madde','ambalaj'],
krem:['Cilt bakım kremi','kutu',420,1,'d',440,960,340,12000,.03,.02,'Tıbbi bitki, yağ','ambalaj'],
taki:['Mücevher','gram',17000,1,'d',640,1400,420,7000,.01,.01,'Altın, taş',''],
kontak:['Altın kaplama kontak','kutu',26000,1,'d',520,1130,300,9000,.03,.01,'Altın, bakır',''],
turbin:['Rüzgâr türbini','adet',190000000,1,'d',700,1540,420,34000,.04,.07,'Karbon elyaf, şanzıman','celik'],
emotor:['Elektrikli araç motoru','adet',95000,1,'d',820,1800,560,18000,.04,.02,'Nadir toprak, bakır',''],
eoto:['Elektrikli otomobil','adet',2200000,1,'d',1250,2800,900,40000,.03,.03,'Gövde, batarya, motor','cam'],
mrc:['MR cihazı','adet',68000000,1,'d',900,2000,520,14000,.03,.02,'Nadir toprak, bakır',''],
yat:['Lüks yat','adet',240000000,1,'d',850,1900,620,30000,.03,.04,'Karbon elyaf, motor','cam'],
enerdep:['Enerji depolama ünitesi','adet',26000000,1,'d',1100,2420,520,24000,.04,.04,'Lityum, batarya','celik'],
tren:['Hızlı tren vagonu','adet',130000000,1,'d',1600,3600,980,40000,.04,.04,'Alüminyum, motor','cam'],
implant:['Protez ve implant','adet',85000,1,'d',1300,2900,760,15000,.03,.01,'Titanyum',''],
ucakmot:['Jet motoru','adet',320000000,1,'d',2400,5500,1200,28000,.05,.01,'Titanyum, nikel',''],
radar:['Radar sistemi','adet',420000000,1,'d',2200,5000,1050,20000,.03,.01,'Nadir toprak, kart',''],
heli:['Helikopter','adet',780000000,1,'d',3600,8300,1700,40000,.03,.02,'Karbon elyaf, motor','celik'],
lng:['Sıvı doğal gaz','ton',62000,1,'d',7500,17500,1900,40000,.06,.05,'Doğal gaz','celik'],
hidrojen:['Hidrojen yakıtı','kilo',520,1,'d',8500,20000,2000,36000,.09,.04,'Doğal gaz',''],
devbat:['Dev araç bataryası','adet',640000,1,'d',18000,43000,3000,40000,.04,.03,'Batarya malzemesi',''],
etir:['Elektrikli tır','adet',12500000,1,'d',21000,50000,3400,40000,.03,.03,'Batarya malzemesi, gövde','cam'],
verimrk:['Hazır veri merkezi','adet',4200000000,1,'d',42000,105000,4200,40000,.03,.02,'Silisyum, sunucu, trafo','celik'],
zekasun:['Yapay zekâ sunucusu','adet',38000000,1,'d',34000,85000,3000,24000,.04,.01,'Silisyum, elektronik kart',''],
modul:['Uzay istasyonu modülü','adet',42000000000,1,'d',85000,220000,5000,40000,.03,.01,'Uzay metali, kompozit',''],
kuantum:['Kuantum bilgisayar','adet',9000000000,1,'d',75000,190000,4600,30000,.03,.01,'Uzay metali, kart',''],
alarm:['Güvenlik alarm seti','adet',8500,1,'n',10,18,20,900,.02,.02,'Bakır, kart','']};
const GR={g:['Yiyecek ve içecek','#ff8a3d'],m:['Malzeme','#12a8b6'],c:['Çelik ve metal','#6f8798'],b:['Kimya, plastik, kâğıt','#3fa88a'],e:['Ev ve giyim','#e85d8a'],a:['Araç ve teknoloji','#4a86d8'],n:['Makine ve cihaz','#c9783a'],y:['Yedek parça','#7a68d8'],s:['Savunma sanayi','#4f7a5b'],d:['Büyük sanayi','#8a5fc4']};
const M6=1e6,TGT={g:.155,m:.155,c:.155,b:.155,n:.165,e:.16,a:.165,y:.155,s:.165,d:.17};
// pazar talebi (bir hattın aylık malının katı)
const DEM={k:{g:1.4,m:1,b:1,c:1,e:.35,a:.08,n:0.25,y:.8,s:.08,d:.06},t:{g:4,m:4,b:4,c:4,e:2.5,a:1.6,n:1.76,y:3,s:1.6,d:1.6},gb:{g:1.8,m:1.2,b:1.2,c:1.2,e:1.3,a:.7,n:0.77,y:1.8,s:.7,d:.9},de:{g:2.2,m:2,b:2,c:2,e:2,a:1.2,n:1.32,y:1.8,s:1.2,d:1.4},us:{g:2,m:1.6,b:1.6,c:1.6,e:1.6,a:1.1,n:1.21,y:1.8,s:1.1,d:1.4},ae:{g:1.5,m:1.2,b:1.2,c:1.2,e:1.2,a:.9,n:0.99,y:1.8,s:.9,d:1.1},ru:{g:2.4,m:2,b:2,c:2,e:1.6,a:1,n:1.1,y:1.8,s:1,d:1}};
// yeni ülkelerin talebi Almanya'ya göre
for(const[k,x]of Object.entries({az:.5,iq:.8,eg:.8,sa:.8,fr:.9,it:.8,es:.7,nl:.6,cn:1.3,jp:1,kr:.9,tw:.6,ch:.6,se:.6,fi:.4,no:.45,in:1.2,br:1,au:.7,ca:.8,ar:.6,mx:.9,id:.9,za:.5,cl:.4})){DEM[k]={};for(const g in DEM.de)DEM[k][g]=DEM.de[g]*x}
/* pazarlar: ad, para, fiyat çarpanı, nakliye k/t, gümrük, yol günü, vade günü, izin bedeli */
const MK={k:['Kıbrıs','try',1.13,.6,1.6,0,1,2,0],t:['Türkiye','try',1,1.7,.75,0,1,4,4e5],gb:['İngiltere','gbp',1.24,3.4,3,.04,4,3,1.6e6],de:['Almanya','eur',1.19,3,2.1,0,3,3,1.6e6],us:['Amerika','usd',1.34,4.6,4,.12,6,3,3e6],ae:['Dubai','aed',1.25,2.6,2.6,.05,4,2,1.3e6],ru:['Rusya','rub',1.23,2.9,2.3,.08,3,4,1.1e6],az:['Azerbaycan','azn',1.14,2.6,1.4,.04,2,3,8e5],iq:['Irak','usd',1.15,2.4,1.5,.06,2,2,9e5],eg:['Mısır','usd',1.12,1.6,1.8,.03,3,4,9e5],sa:['Suudi Arabistan','sar',1.26,2.8,2.6,.06,4,3,1.5e6],it:['İtalya','eur',1.17,2.6,1.9,0,3,4,1.5e6],es:['İspanya','eur',1.18,3,2.5,0,4,4,1.5e6],fr:['Fransa','eur',1.2,3,2.3,0,3,4,1.7e6],nl:['Hollanda','eur',1.22,3.2,2.3,0,3,3,1.7e6],cn:['Çin','cny',1.2,4.8,4.2,.1,8,4,3.5e6],jp:['Japonya','jpy',1.38,5.2,4.7,.08,9,3,4e6],
kr:['Güney Kore','krw',1.24,5,4.5,.06,9,3,3e6],tw:['Tayvan','twd',1.21,5,4.4,.07,9,3,3e6],ch:['İsviçre','chf',1.3,3.2,2.4,.02,3,3,2e6],se:['İsveç','sek',1.2,3.4,2.6,0,4,3,1.6e6],fi:['Finlandiya','eur',1.18,3.5,2.7,0,5,3,1.5e6],no:['Norveç','nok',1.25,3.6,2.9,.02,4,3,1.8e6],in:['Hindistan','inr',1.17,3.8,3.2,.1,7,4,1.6e6],br:['Brezilya','brl',1.24,5,4.4,.12,11,4,2.4e6],au:['Avustralya','aud',1.29,5.4,4.8,.04,12,3,3.4e6],ca:['Kanada','cad',1.28,4.6,4,.06,8,3,2.8e6],ar:['Arjantin','ars',1.23,5.2,4.6,.12,12,4,2.2e6],mx:['Meksika','mxn',1.22,4.8,4.2,.08,9,4,2.4e6],id:['Endonezya','idr',1.19,4.6,4,.08,9,4,1.8e6],za:['Güney Afrika','zar',1.19,4.2,3.6,.07,8,3,1.8e6],cl:['Şili','clp',1.2,5.4,4.8,0,13,3,2.6e6]},
 MKB=[['Türkiye ve Kıbrıs','t k'],['Yakın ülkeler','az iq eg sa ae ru'],['Avrupa','de fr it es nl gb ch se fi no'],['Asya','cn jp kr tw in id'],['Amerika','us ca mx br ar cl'],['Afrika ve Avustralya','za au']];
const SPM={hellim:{gb:1.18},baklava:{de:1.12,ae:1.15},lokum:{gb:1.1,ae:1.15},hali:{us:1.12,ae:1.12},mermer:{us:1.1,ae:1.12,cn:1.15,it:1.05},findik:{de:1.12,it:1.14,jp:1.12},kayisi:{us:1.08,de:1.08,fr:1.08},tisort:{de:1.06,it:1.05},yag:{us:1.1,jp:1.15},cay:{az:1.1,iq:1.08},makarna:{iq:1.1},un:{iq:1.12},seramik:{fr:1.06},kumas:{it:1.1},lamba:{eg:1.08},koltuk:{sa:1.12},bal:{sa:1.15},insdem:{iq:1.12},cimento:{eg:1.06},klima:{sa:1.15,eg:1.08},gunes:{es:1.12}};
// 26 Aralık 2026 kurları; won ve sonrası 23-27 Aralık 2026 (Banque de France çapraz kuru, Taipei kapanışı, Arjantin ve Şili dolar kuru)
const FX0={usd:51.62,eur:55.28,gbp:66.07,aed:13.98,rub:.626,sar:13.74,azn:30.49,cny:7.76,jpy:.319,krw:.0387,twd:1.562,chf:59.77,sek:4.925,nok:5.203,inr:.5576,brl:9.16,aud:33.63,cad:36,ars:.0312,mxn:2.583,idr:.00281,zar:2.911,clp:.0508},FXN={usd:['Dolar','$'],eur:['Euro','€'],gbp:['Sterlin','£'],aed:['Dirhem','AED '],rub:['Ruble','₽'],sar:['Riyal','SAR '],azn:['Manat','₼'],cny:['Yuan','CN¥'],jpy:['Yen','¥'],krw:['Won','₩'],twd:['Tayvan doları','NT$'],chf:['Frank','CHF '],sek:['İsveç kronu','SEK '],nok:['Norveç kronu','NOK '],inr:['Rupi','₹'],brl:['Real','R$'],aud:['Avustralya doları','A$'],cad:['Kanada doları','C$'],ars:['Arjantin pesosu','ARS '],mxn:['Meksika pesosu','MX$'],idr:['Endonezya rupisi','Rp '],zar:['Rand','ZAR '],clp:['Şili pesosu','CLP ']};
const P={};for(const k in PD){const a=PD[k];P[k]={id:k,ad:a[0],u:a[1],up:a[2],est:a[3],g:a[4],R:a[5]*M6,I:a[6]*M6,w:a[7],m2:a[8],en:a[9],wt:a[10],rm:a[11],sup:a[12]?a[12].split(' '):[]}}
/* ---------- şehirler ---------- */
const PV=/*PROV*/[];
const C={};for(const a of PV)C[a[0]]={id:a[0],ad:a[1],bl:a[2],x:a[3],y:a[4],rent:a[5],est:a[6],wg:a[7],log:a[8],sk:a[9],tes:a[10],oz:a[11],sp:a[12].split(' '),d:a[13],r:'t'};
[['lefkosa','Lefkoşa',330,1.08,1.05,1,'Süt ve hellim','hellim',190.2,114,2,30],['girne','Girne',390,1.12,.98,1,'Zeytinlikler ve turizm','yag lokum',184.2,86.3,-6,-30],['guzelyurt','Güzelyurt',210,1,1.05,1,'Narenciye bahçeleri','suyu',134.3,111.2,-26,-22],['iskele','İskele',260,1,1,1,'Kırmızı toprak patatesi','cips',268.7,95.5,-10,-30],['karpaz','Karpaz',150,1,1.15,.95,'Harnup ve bal','pekmez bal',344.2,37.2,-20,-24],['magusa','Gazimağusa',290,1.04,.9,1,'Liman ve serbest bölge','ambalaj gazoz',277.7,126,30,16]].forEach(a=>C[a[0]]={id:a[0],ad:a[1],bl:'kibris',rent:a[2],est:1,wg:a[3],log:a[4],sk:a[5],tes:0,oz:a[6],sp:a[7].split(' '),x:a[8],y:a[9],ox:a[10],oy:a[11],r:'k'});
// yedek parçanın hammaddesi ucuz olan iller
for(const[k,l]of Object.entries({bursa:'blok fren jant masa sanziman robot sunger',kocaeli:'lastik govde radyator kombi boya deterjan gaz',sakarya:'lastik profil',manisa:'camasir motor tv bisiklet jant',eskisehir:'kompresor batarya ihamotor',istanbul:'kart ekran laptop kablo raf bilpar sarj lamba',ankara:'kart zirhli kamera ismak hasta mikro alarm',kirikkale:'plaka',konya:'fren blok folyo pencere tezgah hasparca',izmir:'motor klima tv kagit sogutma',kayseri:'kapi masa',karabuk:'insdem civata',kahramanmaras:'tencere bicak',duzce:'parke',kastamonu:'parke oyuncak',balikesir:'romork',hatay:'insdem',mersin:'konteyner donuk',adana:'poset gunes',gaziantep:'karton tarim',zonguldak:'cimento',mugla:'cimento',corum:'tugla un',samsun:'gubre',bolu:'sanziman',aksaray:'tarim',denizli:'bakirb',yozgat:'seker',tokat:'konserve',erzurum:'yogurt',tekirdag:'kompresor'}))if(C[k])C[k].sp.push(...l.split(' '));
// büyük sanayi: bu işlerin gerçekten yapıldığı iller
for(const[k,l]of Object.entries({eskisehir:'tren ucakmot heli borcam elyaf',balikesir:'borcam elyaf trafo',kutahya:'borcam elyaf',elazig:'paslan cerrahi',mugla:'paslan yat',denizli:'paslan trafo',samsun:'cerrahi',istanbul:'taki ilac kontak',kahramanmaras:'taki',usak:'taki',bursa:'otobus eoto emotor',sakarya:'otobus tren',aksaray:'kamyon',ankara:'radar heli mrc implant',izmir:'turbin krem implant',kocaeli:'ilac emotor',tekirdag:'ilac',isparta:'krem',yalova:'yat',antalya:'yat',kayseri:'enerdep',manisa:'enerdep'}))if(C[k])C[k].sp.push(...l.split(' '));
/* ilçeler: ad, nüfus, yoğunluk sırası. C içinde 'ankara.akyurt' diye durur ama şehir listelerinde sayılmaz */
const ILC=/*ILCE*/{};
Object.assign(ILC,{lefkosa:[['Surlariçi',0,100],['Gönyeli',0,80],['Haspolat',0,55],['Değirmenlik',0,35],['Akıncılar',0,5]],girne:[['Girne Merkez',0,100],['Alsancak',0,75],['Lapta',0,60],['Çatalköy',0,65],['Dikmen',0,40],['Esentepe',0,15]],guzelyurt:[['Güzelyurt Merkez',0,100],['Lefke',0,60],['Bostancı',0,45],['Zümrütköy',0,20]],iskele:[['İskele Merkez',0,100],['Boğaz',0,70],['Mehmetçik',0,35],['Büyükkonuk',0,15]],karpaz:[['Yeni Erenköy',0,80],['Dipkarpaz',0,40],['Sipahi',0,10]],magusa:[['Mağusa Merkez',0,100],['Serbest Bölge',0,80],['Yeniboğaziçi',0,60],['Akdoğan',0,35],['Geçitkale',0,30],['Beyarmudu',0,15]]});
// sanayisiyle bilinen ilçeler: nakliye ucuz, işçi usta
const SANI={lefkosa:'haspolat',magusa:'serbest-bolge',girne:'dikmen',ankara:'akyurt sincan yenimahalle cubuk kahramankazan polatli elmadag',istanbul:'tuzla basaksehir esenyurt beylikduzu silivri arnavutkoy umraniye',kocaeli:'gebze dilovasi cayirova golcuk kartepe korfez basiskele',bursa:'nilufer inegol gemlik orhangazi mustafakemalpasa karacabey yenisehir',izmir:'aliaga kemalpasa torbali cigli bornova tire menemen gaziemir',tekirdag:'corlu cerkezkoy ergene kapakli muratli',manisa:'yunusemre turgutlu akhisar salihli soma',konya:'selcuklu karatay eregli seydisehir',gaziantep:'sehitkamil nizip',adana:'saricam yuregir ceyhan',mersin:'tarsus akdeniz',hatay:'iskenderun payas dortyol',eskisehir:'odunpazari inonu',kayseri:'melikgazi hacilar',denizli:'honaz merkezefendi',sakarya:'arifiye hendek erenler ferizli',antalya:'dosemealti',aydin:'efeler nazilli soke',balikesir:'bandirma altieylul gonen',bilecik:'bozuyuk merkez',canakkale:'biga can',kutahya:'merkez tavsanli gediz',usak:'merkez karahalli',karabuk:'merkez',zonguldak:'eregli caycuma',kirklareli:'luleburgaz merkez',yalova:'merkez altinova',duzce:'merkez',bolu:'merkez gerede',samsun:'tekkekoy',amasya:'merzifon',corum:'merkez',kahramanmaras:'dulkadiroglu elbistan',osmaniye:'toprakkale merkez',sanliurfa:'eyyubiye haliliye',diyarbakir:'baglar',malatya:'yesilyurt',elazig:'merkez',sivas:'merkez',erzurum:'aziziye',trabzon:'arsin',nigde:'merkez bor',aksaray:'merkez',kirsehir:'merkez',kirikkale:'yahsihan merkez',afyonkarahisar:'iscehisar merkez',burdur:'bucak merkez',isparta:'gonen merkez',mardin:'artuklu',batman:'merkez',karaman:'merkez',cankiri:'merkez sabanozu',giresun:'bulancak'};
// ilçenin şehre ek özelliği
const SPI={'bursa.inegol':'koltuk','bursa.gemlik':'yag','bursa.karacabey':'salca','balikesir.ayvalik':'yag','balikesir.edremit':'yag','manisa.akhisar':'yag','manisa.alasehir':'kayisi','manisa.demirci':'hali','manisa.yunusemre':'beyaz','manisa.turgutlu':'seramik','kocaeli.golcuk':'oto','kocaeli.gebze':'celik','ankara.altindag':'koltuk','ankara.kahramankazan':'iha','ankara.polatli':'makarna','ankara.sincan':'beyaz','ankara.akyurt':'traktor','ankara.beypazari':'pekmez','izmir.aliaga':'celik','hatay.iskenderun':'celik','zonguldak.eregli':'celik','bilecik.bozuyuk':'seramik','canakkale.can':'seramik','canakkale.ezine':'hellim','tekirdag.corlu':'kumas','tekirdag.ergene':'kumas','tekirdag.cerkezkoy':'beyaz','tekirdag.sarkoy':'yag','kayseri.bunyan':'hali','afyonkarahisar.iscehisar':'mermer','amasya.merzifon':'beyaz','karabuk.safranbolu':'lokum','mugla.milas':'yag','mugla.marmaris':'bal','mersin.mut':'kayisi','mersin.erdemli':'suyu','antalya.finike':'suyu','antalya.kumluca':'salca','rize.cayeli':'cay','artvin.hopa':'cay','trabzon.of':'cay','denizli.buldan':'kumas','istanbul.tuzla':'iha','istanbul.zeytinburnu':'ayakkabi','istanbul.basaksehir':'tel','isparta.egirdir':'suyu','bolu.gerede':'ayakkabi','kirklareli.luleburgaz':'cam','konya.eregli':'hellim','aydin.incirliova':'kayisi','gaziantep.nizip':'yag'};
const slug=s=>s.toLocaleLowerCase('tr').replace(/[çğıöşüâî]/g,x=>'cgiosuai'['çğıöşüâî'.indexOf(x)]).replace(/ /g,'-'),ILID={};
for(const k in ILC){const m=C[k],sn=(SANI[k]||'').split(' ');ILID[k]=ILC[k].map(([ad,n,q])=>{const s=slug(ad),id=k+'.'+s,o=q/100,san=sn.includes(s),kir=!san&&(n?n<25e3:q<25),x=SPI[id];
 const e={...m,id,il:k,ad:ad=='Merkez'?m.ad+' Merkez':ad,nf:n,q,san,kir,rent:Math.round(m.rent*(.68+.6*o)*(kir?.9:1)*(san?.97:1)),wg:m.wg*(.94+.09*o)*(kir?.97:1),log:m.log*(1.13-.18*o)*(san?.88:1),sk:Math.min(1.1,m.sk*(san?1.03:kir?.96:1)),sp:x&&!m.sp.includes(x)?[x,...m.sp]:m.sp};
 Object.defineProperty(C,id,{value:e});return id})}
/* mahalleler: ilçeye girilince kurulur. C içinde 'istanbul.arnavutkoy.hadimkoy' diye durur */
const MAH=/*MAH*/{},MLID={},SANM='istanbul.arnavutkoy.hadimkoy istanbul.arnavutkoy.omerli istanbul.tuzla.aydinli istanbul.tuzla.tepeoren istanbul.tuzla.orhanli istanbul.basaksehir.ziya-gokalp ankara.sincan.malikoy'.split(' ');
function mkM(id){if(MLID[id])return MLID[id];const e=C[id];if(!e||!e.il||e.ilc)return MLID[id]=[];const i=(ILID[e.il]||[]).indexOf(id),l=(MAH[e.il]?.[i]||'').split('|').filter(Boolean),n=l.length,used={};
 return MLID[id]=l.map((a,k)=>{const koy=a[0]=='~',ad=koy?a.slice(1):a;let s=slug(ad).replace(/[^a-z0-9-]/g,'');while(used[s])s+='x';used[s]=1;const mid=id+'.'+s,o=n>1?1-k/(n-1):.6,san=/sanayi|organize|osb/i.test(ad)||SANM.includes(mid),kir=!san&&(koy||e.kir||o<.3&&n>3),mer=!kir&&!san&&o>.78;let hs=5;for(const x of mid)hs=(hs*31+x.charCodeAt(0))%997;const j=.94+hs/997*.12;
  Object.defineProperty(C,mid,{value:{...e,id:mid,ilc:id,ad,koy,q:mer?90:kir?15:45,san,kir,nf:0,rent:Math.max(20,Math.round(e.rent*(san?.95:.74+.52*o)*(koy?.85:1)*j)),wg:e.wg*(.98+.04*o)*(kir?.98:1),log:e.log*(san?.93:kir?1.05:1)}});return mid})}
/* yurt dışı: holding değeri YDK olunca ülke ülke açılır (S.yg), her ülkenin giriş bedeli ayrı.
   ülke: şehir, kira ₺/m², işçi ₺/ay, giriş bedeli, işçi becerisi, ucuz hammaddesi olan ürünler */
const YDK=5e10,YDU={az:['Bakü',210,34e3,1e9,1,'pencere jant'],eg:['İskenderiye',150,24e3,1e9,.94,'tisort kumas seramik'],iq:['Erbil',190,31e3,1.2e9,.95,'cimento insdem'],ru:['Kazan',240,48e3,2e9,1,'celik parke tren ismak'],sa:['Cidde',330,56e3,2.5e9,1,'kova poset gubre boya lng'],ae:['Dubai',520,62e3,3e9,1.02,'gaz deterjan folyo profil'],es:['Valensiya',420,92e3,3e9,1.08,'yag suyu gunes'],it:['Milano',520,105e3,3.5e9,1.12,'ayakkabi koltuk masa oto'],cn:['Şenzen',300,44e3,4e9,1.05,'tel laptop kart batarya gunes eoto'],fr:['Lyon',540,118e3,4e9,1.12,'yogurt cam krem tren'],nl:['Rotterdam',600,126e3,4.5e9,1.14,'boya sogutma hasparca'],de:['Stuttgart',580,128e3,5e9,1.16,'oto motor sanziman tezgah robot'],gb:['Manchester',620,124e3,5e9,1.12,'cips donuk ucakmot turbin'],jp:['Nagoya',650,112e3,6e9,1.2,'robot kamera kart emotor'],us:['Teksas',560,140e3,8e9,1.14,'traktor ismak heli radar modul'],
in:['Mumbai',230,27e3,1.5e9,.96,'ilac kumas tisort un'],id:['Cakarta',210,28e3,1.8e9,.95,'lastik sunger poset'],za:['Johannesburg',250,36e3,2.8e9,.98,'taki kontak'],ar:['Rosario',220,34e3,2.2e9,1,'tarim traktor un'],cl:['Santiago',280,42e3,2.6e9,1.02,'bakirb kablo batarya'],mx:['Monterrey',290,38e3,2e9,1.02,'kablo fren jant oto'],br:['Sao Paulo',300,40e3,2.4e9,1.01,'seker cikolata ayakkabi'],fi:['Tampere',470,112e3,4.2e9,1.12,'kagit karton ismak'],se:['Göteborg',500,118e3,4.8e9,1.14,'kamyon sanziman hasparca'],no:['Bergen',560,136e3,4.4e9,1.12,'konserve donuk lng'],ca:['Vancouver',520,116e3,3.5e9,1.1,'parke masa kagit'],au:['Perth',540,132e3,4e9,1.1,'devbat enerdep ismak'],kr:['Busan',520,96e3,7e9,1.16,'ekran tel yat'],tw:['Hsinchu',480,78e3,7.5e9,1.16,'kart bilpar zekasun'],ch:['Zürih',720,168e3,6.5e9,1.2,'ilac cerrahi mikro hasparca']},ydC=k=>'yd-'+k;
for(const k in YDU){const[ad,rent,ucr,,sk,sp]=YDU[k],id=ydC(k);Object.defineProperty(C,id,{value:{id,ad,yd:k,il:id,bl:'yd',r:k,rent,ucr,est:1,wg:1,log:1,sk,tes:0,oz:'',sp:sp.split(' ').filter(p=>P[p]),x:0,y:0}})}
const yurt=id=>{if(id&&!C[id]){const p=id.split('.');if(p.length>2)mkM(p[0]+'.'+p[1])}return C[id]},inOf=(c,k)=>c==k||c.startsWith(k+'.');
const ilOf=c=>C[c]?.il||c||'',yer=c=>C[c].yd?C[c].ad+', '+MK[C[c].yd][0]:C[c].ilc?C[c].ad+', '+C[C[c].ilc].ad:C[c].il&&!C[c].ad.startsWith(C[C[c].il].ad)?C[c].ad+', '+C[C[c].il].ad:C[c].ad;
const BL={marmara:'Marmara',ege:'Ege',akdeniz:'Akdeniz','ic-anadolu':'İç Anadolu',karadeniz:'Karadeniz','dogu-anadolu':'Doğu Anadolu','guneydogu-anadolu':'Güneydoğu Anadolu',kibris:'Kıbrıs'};
// bir işçinin patrona aylık maliyeti: brüt asgari ücret ×1,2 (Kıbrıs 70.893 ₺, Türkiye 2027 için 42.966 ₺)
const WB={k:85e3,t:51.5e3},wOld=c=>c.ucr||WB[c.r]*c.wg*(c.tes?.85:1),wage=c=>c.ucr||36e3+2.4e3*Math.max(0,Math.min(1,(wOld(c)-43775)/51425)); // yere göre 36-38,4 bin, maaş ayarıyla en çok 44 bin
const WT=[['Asgari',1,32,'Moral düşer, işçi ayrılır.'],['İyi',1.06,70,'Kadro yerinde kalır.'],['Dolgun',1.15,95,'En hızlı çalışan kadro.']];
const RT=[['Ucuz',.84,.72,'Maliyet düşer, müşteri azalır.'],['Normal',1,1,'Dengeli.'],['Kaliteli',1.13,1.22,'Pahalı ama daha çok talep görür.']];
const RTP=[.92,1,1.07]; // kalite satış fiyatını da değiştirir
const PRC=[['−%10',-.1,1.35],['Piyasa',0,1],['+%10',.1,.7],['+%20',.2,.45]];
// giderler: hammadde payı (P.raw) eski sayılarla hesaplanır ki aşağıdaki indirimler kâra kalsın
// GDR: v9.4'te maaş dışındaki bütün giderler %40 indi
const SZG=1.1,GDR=.6,ISE=.25*GDR,OFG=44e3*GDR,BKM=.0065*GDR,ELK=.9*GDR,NKL=.9*GDR,EKG=30; // işe alma (maaş payı), ofis, bakım, elektrik, nakliye, ek hesapta gün
const KD=150,OVH=55e3; // bina bedeli: 150 aylık kira
// hammadde payı: ortalama bir Anadolu şehrinde hedef kâr kalacak biçimde
for(const k in P){const p=P[k];p.raw=1-TGT[p.g]-(p.w*WB.t*1.05*1.2+p.m2*200+.008*p.I+OVH)/p.R-.01-p.en-p.wt*.75*1.1;p.en*=ELK}
/* karışımlar: ana hammaddenin para payı, sonra yan malzemeler [ad, birim, 1 birim üründe miktar, para payı]. Oranlar gerçeğe yakın tahmin */
const KRS={
gazoz:[.35,['Su','litre',1,.02],['Meyve özü','kilo',.02,.2],['Şişe ve kapak','adet',1,.43]],
suyu:[.4,['Su','litre',.5,.01],['Şeker','kilo',.05,.07],['Kutu','adet',1,.52]],
cay:[.9,['Paket','adet',1,.1]],
makarna:[.8,['Su','litre',.15,.01],['Paket','adet',1,.19]],
cips:[.55,['Ayçiçek yağı','litre',.06,.2],['Paket','adet',1,.25]],
hellim:[.9,['Tuz','kilo',.03,.02],['Peynir mayası','litre',.01,.03],['Ambalaj','adet',1,.05]],
yag:[.93,['Teneke','adet',1,.07]],
pekmez:[.75,['Kavanoz','adet',1,.25]],
salca:[.65,['Tuz','kilo',.02,.05],['Kavanoz','adet',1,.3]],
bal:[.88,['Kavanoz','adet',1,.12]],
findik:[.6,['Şeker','kilo',.12,.1],['Kakao','kilo',.02,.12],['Kavanoz','adet',1,.18]],
kayisi:[.93,['Paket','adet',1,.07]],
lokum:[.3,['Nişasta','kilo',.12,.12],['Fıstık','kilo',.05,.33],['Kutu','adet',1,.25]],
cikolata:[.3,['Kakao','kilo',.03,.4],['Şeker','kilo',.03,.1],['Ambalaj','adet',1,.2]],
baklava:[.35,['Un','kilo',.35,.1],['Tereyağı','kilo',.3,.4],['Şeker','kilo',.4,.15]],
dondurma:[.35,['Krema','litre',.2,.3],['Şeker','kilo',.18,.1],['Salep','kilo',.005,.1],['Kap','adet',1,.15]],
ambalaj:[.75,['Tutkal','kilo',.02,.15],['Mürekkep','litre',.005,.1]],
cam:[.4,['Soda','kilo',.2,.4],['Kireç taşı','kilo',.15,.2]],
kumas:[.8,['Boya','kilo',.02,.2]],
seramik:[.25,['Feldspat','kilo',8,.3],['Sır','kilo',1,.45]],
mermer:[.92,['Cila','litre',.1,.08]],
celik:[.92,['Manganez','kilo',10,.08]],
tisort:[.45,['Boya','kilo',.01,.1],['Dikiş ipliği','makara',.1,.15],['Etiket ve düğme','takım',1,.3]],
ayakkabi:[.5,['Taban','çift',1,.3],['Bağcık ve iplik','takım',1,.2]],
hali:[.75,['Boya','kilo',.1,.15],['Jüt taban','m²',1,.1]],
koltuk:[.2,['Sünger','kilo',12,.3],['Döşeme kumaşı','metre',14,.5]],
scooter:[.55,['Gidon ve kaplama','takım',1,.35],['Küçük teker','adet',2,.1]],
beyaz:[.6,['Sac','kilo',25,.3],['Yalıtım köpüğü','kilo',4,.1]],
tel:[.6,['Cam ve kasa','takım',1,.25],['Kamera','adet',2,.15]],
traktor:[.75,['Kabin camı','takım',1,.12],['Sac','kilo',900,.13]],
iha:[.7,['Pervane','takım',1,.2],['Kompozit','kilo',300,.1]],
oto:[.75,['Koltuk','takım',1,.05],['Sac','kilo',800,.12],['Boya','litre',8,.08]],
camasir:[.6,['Sac','kilo',22,.3],['Tambur','adet',1,.1]],
klima:[.6,['Bakır boru','kilo',3,.25],['Soğutucu gaz','kilo',1,.15]],
fren:[.25,['Balata','adet',4,.45],['Bağlantı takımı','takım',1,.3]],
motor:[.6,['Mıknatıs','kilo',.4,.25],['Rulman','adet',2,.15]],
lastik:[.6,['Çelik tel','kilo',1,.2],['Karbon siyahı','kilo',2,.2]],
batarya:[.6,['Kılıf ve kablo','takım',1,.4]],
kompresor:[.5,['Döküm gövde','adet',1,.35],['Yağ','litre',.3,.15]],
kart:[.35,['Çip','adet',6,.5],['Lehim','kilo',.01,.15]],
ekran:[.03,['Panel filmi','adet',1,.58],['Led','adet',40,.39]],
blok:[.2,['Pik demir','kilo',140,.5],['Alüminyum','kilo',20,.3]],
zirhli:[.7,['Kurşun geçirmez cam','takım',1,.2],['Boya','litre',40,.1]],
plaka:[.06,['Zırh çeliği','ton',5,.6],['Seramik karo','adet',60,.34]],
ihamotor:[.02,['Titanyum','kilo',40,.7],['Rulman','adet',6,.28]],
govde:[.35,['Karbon elyaf','kilo',90,.5],['Reçine','kilo',40,.15]],
kamera:[.3,['Mercek','takım',1,.4],['Algılayıcı','adet',1,.3]],
insdem:[.88,['Pik demir','kilo',200,.07],['Manganez','kilo',8,.05]],
civata:[.8,['Çinko kaplama','kilo',.6,.12],['Kutu','adet',1,.08]],
tencere:[.18,['Cam kapak ve kulp','takım',1,.5],['Taban plakası','adet',6,.2],['Kutu','adet',1,.12]],
bicak:[.18,['Paslanmaz alaşım','kilo',1,.4],['Cila','kilo',.05,.17],['Hediye kutusu','adet',1,.25]],
kapi:[.6,['Kilit ve menteşe','takım',1,.28],['Ahşap kaplama','m²',2,.12]],
raf:[.45,['Delikli profil','adet',8,.35],['Toz boya','kilo',1.2,.2]],
radyator:[.82,['Toz boya','kilo',.5,.1],['Vana ve bağlantı','takım',1,.08]],
bisiklet:[.16,['Zincir ve vites','takım',1,.44],['Teker ve sele','takım',1,.4]],
konteyner:[.6,['Yalıtım paneli','m²',42,.28],['Elektrik ve su tesisatı','takım',1,.12]],
folyo:[.88,['Karton rulo ve kutu','adet',1,.12]],
pencere:[.55,['Isıcam','m²',1.8,.3],['Conta ve menteşe','takım',1,.15]],
kablo:[.75,['Plastik kılıf','kilo',.03,.25]],
jant:[.85,['Boya ve vernik','kilo',.4,.15]],
masa:[.55,['Sandalye döşemesi','takım',1,.3],['Vernik','litre',1.5,.15]],
oyuncak:[.6,['Boya','kilo',.03,.2],['Kutu','adet',1,.2]],
parke:[.75,['Vernik','litre',.15,.15],['Tutkal','kilo',.1,.1]],
kombi:[.1,['Eşanjör','adet',1,.5],['Fan ve pompa','takım',1,.25],['Vana ve sensör','takım',1,.15]],
romork:[.75,['Dingil','adet',1,.15],['Boya','litre',12,.1]],
tv:[.06,['Kasa ve ayak','takım',1,.4],['Hoparlör','adet',2,.29],['Güç kartı','adet',1,.25]],
laptop:[.02,['İşlemci','adet',1,.5],['Bellek ve disk','takım',1,.28],['Klavye','adet',1,.2]],
seker:[.8,['Kireç','kilo',.03,.08],['Paket','adet',1,.12]],
un:[.88,['Çuval','adet',.1,.12]],
yogurt:[.72,['Maya','kilo',.002,.06],['Kap','adet',1,.22]],
konserve:[.5,['Tuz ve baharat','kilo',.02,.08],['Teneke kutu','adet',1,.42]],
donuk:[.55,['Karışık sebze','kilo',.3,.25],['Poşet','adet',1,.2]],
cimento:[.6,['Kil','ton',.25,.12],['Alçı taşı','ton',.05,.1],['Yakıt','kilo',90,.18]],
tugla:[.65,['Kum','ton',.4,.1],['Yakıt','kilo',60,.25]],
kova:[.85,['Renk katkısı','kilo',.02,.15]],
poset:[.86,['Baskı mürekkebi','litre',.01,.14]],
boya:[.55,['Pigment','kilo',2.5,.25],['Teneke kova','adet',1,.2]],
sunger:[.82,['Sertleştirici','kilo',2,.18]],
deterjan:[.5,['Su','litre',3,.02],['Esans','litre',.02,.16],['Bidon','adet',1,.32]],
gubre:[.84,['Çuval','adet',1,.16]],
gaz:[.6,['Çelik tüp bakımı','adet',1,.4]],
kagit:[.78,['Beyazlatıcı','kilo',.4,.12],['Koli','adet',1,.1]],
karton:[.72,['Atık kâğıt','kilo',9,.18],['Tutkal','kilo',.2,.1]],
profil:[.92,['Boya ve astar','kilo',.05,.08]],
bakirb:[.93,['Koruyucu kaplama','kilo',.01,.07]],
sanziman:[.14,['Dişli çelik','kilo',90,.6],['Rulman ve mil','takım',1,.14],['Yağ ve conta','takım',1,.12]],
bilpar:[.4,['Çip','adet',4,.45],['Lehim ve plaket','takım',1,.15]],
hasparca:[.25,['Alaşımlı çelik','kilo',1,.45],['Kesici uç ve yağ','takım',.02,.3]],
lamba:[.45,['LED çip','adet',8,.3],['Cam ve duy','takım',1,.25]],
sarj:[.4,['Bakır tel','kilo',.04,.25],['Çip','adet',1,.25],['Kutu','adet',1,.1]],
gunes:[.02,['Silisyum hücre','adet',72,.7],['Alüminyum çerçeve','takım',1,.28]],
tezgah:[.6,['Kızak ve vida mili','takım',1,.25],['Kumanda paneli','adet',1,.15]],
tarim:[.4,['Disk ve bıçak','takım',1,.35],['Şasi demiri','kilo',300,.25]],
ismak:[.65,['Hidrolik sistem','takım',1,.35]],
robot:[.55,['Redüktör','adet',6,.3],['Algılayıcı','adet',4,.15]],
sogutma:[.15,['Isıcam kapak','adet',1,.4],['Evaporatör','adet',1,.3],['Yalıtım köpüğü','kilo',6,.15]],
hasta:[.12,['Medikal döşek','adet',1,.5],['Kumanda ve piston','takım',1,.38]],
mikro:[.05,['Mercek takımı','takım',1,.75],['Döner tabla','adet',1,.2]],
kamyon:[.62,['Kabin ve döşeme','takım',1,.24],['Boya','litre',18,.14]],
cerrahi:[.45,['Çelik','kilo',3,.35],['Steril paket','adet',40,.2]],
paslan:[.5,['Çelik sac','kilo',420,.4],['Cila ve bağlantı','takım',1,.1]],
borcam:[.45,['Kum','kilo',1.6,.2],['Kutu','adet',1,.35]],
elyaf:[.55,['Kum','kilo',60,.25],['Reçine','litre',4,.2]],
otobus:[.6,['Koltuk ve döşeme','takım',1,.25],['Cam','takım',1,.15]],
trafo:[.55,['Silisli sac','ton',60,.35],['Trafo yağı','ton',40,.1]],
ilac:[.4,['Etken madde','kilo',.002,.45],['Kutu ve prospektüs','adet',1,.15]],
krem:[.45,['Bitkisel yağ','litre',.05,.25],['Kavanoz ve kutu','adet',1,.3]],
taki:[.85,['Taş ve pırlanta','takım',.05,.12],['Kutu','adet',.2,.03]],
kontak:[.6,['Bakır şerit','kilo',4,.3],['Plastik gövde','adet',500,.1]],
turbin:[.45,['Kule çeliği','ton',180,.4],['Reçine','ton',9,.15]],
emotor:[.45,['Bakır tel','kilo',12,.35],['Alüminyum gövde','adet',1,.2]],
eoto:[.65,['Koltuk ve döşeme','takım',1,.2],['Cam ve far','takım',1,.15]],
mrc:[.45,['Bakır bobin','takım',1,.35],['Soğutma sistemi','takım',1,.2]],
yat:[.5,['Mobilya ve döşeme','takım',1,.35],['Boya ve vernik','litre',400,.15]],
enerdep:[.6,['Konteyner kasa','adet',1,.25],['Soğutma sistemi','takım',1,.15]],
tren:[.55,['Koltuk ve iç kaplama','takım',1,.25],['Boji ve teker','takım',2,.2]],
implant:[.6,['Kaplama','takım',1,.25],['Steril paket','adet',1,.15]],
ucakmot:[.55,['Nikel alaşım','ton',2,.35],['Conta ve yatak','takım',1,.1]],
radar:[.45,['Anten paneli','takım',1,.4],['Kule ve kasa','takım',1,.15]],
heli:[.5,['Pervane takımı','takım',1,.3],['Alüminyum','ton',2,.2]],
lng:[.75,['Soğutma gazı','ton',.02,.25]],
hidrojen:[.7,['Saf su','litre',9,.1],['Katalizör','kilo',.001,.2]],
devbat:[.6,['Kılıf ve soğutma','takım',1,.25],['Bakır folyo','kilo',30,.15]],
etir:[.5,['Şasi ve kabin','takım',1,.35],['Lastik ve fren','takım',1,.15]],
verimrk:[.4,['Soğutma sistemi','adet',12,.4],['Çelik kabin','adet',400,.2]],
zekasun:[.6,['Bellek','kutu',8,.25],['Sıvı soğutma','takım',1,.15]],
modul:[.5,['Isı kalkanı','takım',1,.3],['Yaşam destek sistemi','takım',1,.2]],
kuantum:[.5,['Soğutma kulesi','adet',1,.35],['Kristal','takım',1,.15]],
alarm:[.06,['Algılayıcı','adet',3,.55],['Plastik kasa','adet',2,.39]]};
/* yedek parça: makineye giren parçalar [parça, bir üründe kaç tane]. Önce oyuncunun kendi malı kullanılır,
   eksiği anlaşmalı taşerondan (PTS) ya da piyasadan (PCM) gelir, üretim parça yüzünden durmaz */
const PRS={camasir:[['motor',1],['kart',1]],beyaz:[['kompresor',1],['kart',1]],klima:[['kompresor',1],['motor',1],['kart',1]],scooter:[['motor',1],['batarya',8],['fren',1]],tel:[['ekran',1],['kart',1],['batarya',1]],traktor:[['blok',1],['sanziman',1],['lastik',4],['fren',1]],oto:[['blok',1],['sanziman',1],['lastik',4],['fren',1],['kart',3]],iha:[['ihamotor',1],['govde',1],['kamera',1],['kart',40]],zirhli:[['blok',1],['plaka',1],['kamera',1],['lastik',8]],kombi:[['motor',1],['kart',1]],romork:[['jant',2],['lastik',2],['fren',1]],tv:[['ekran',2],['kart',1]],laptop:[['ekran',1],['kart',3],['batarya',2]],tezgah:[['motor',4],['kart',10],['hasparca',200]],tarim:[['hasparca',30],['lastik',2]],ismak:[['blok',2],['sanziman',1],['hasparca',150]],robot:[['motor',12],['kart',25],['hasparca',150]],sogutma:[['kompresor',1],['kart',1]],hasta:[['motor',2],['kart',1]],mikro:[['kart',2]],alarm:[['kart',1]],kamyon:[['blok',1],['sanziman',1],['lastik',10],['fren',3]],otobus:[['emotor',2],['batarya',1500],['lastik',6],['kart',60]],trafo:[['hasparca',400],['kart',20]],turbin:[['sanziman',6],['hasparca',3000],['kart',120]],eoto:[['emotor',1],['batarya',160],['ekran',2],['kart',12],['lastik',4]],mrc:[['ekran',4],['kart',200]],yat:[['blok',2],['ekran',12],['kart',80]],enerdep:[['batarya',4000],['kart',80]],tren:[['emotor',4],['fren',8],['hasparca',1500],['kart',150]],ucakmot:[['hasparca',12000],['kart',300]],radar:[['kart',3000],['ekran',10],['kamera',2]],heli:[['ihamotor',2],['govde',2],['kamera',1],['kart',600]],etir:[['emotor',3],['devbat',1]],verimrk:[['zekasun',10],['trafo',2]],zekasun:[['kart',4000]],modul:[['gunes',9000],['kart',160000]],kuantum:[['kart',400000]]},PCM=1.05,PTS=.88;
const PRK=[...new Set(Object.values(PRS).flat().map(x=>x[0]))],prM=k=>Object.keys(PRS).filter(p=>PRS[p].some(x=>x[0]==k)); // bütün parçalar, bir parçayı kullanan ürünler
// parçaların hammadde parasındaki payı: eski toplam maliyet değişmesin diye ana ve yan malzemeden düşülür
// v12.2'de ana hammadde payı gerçeğe yaklaştı (1 şanzımana 1 ton hurda gidiyordu). YN: yan malzemenin fiyat çarpanı, toplam maliyet eski payla (KR0) aynı kalır
const KR0={sanziman:.55,blok:.7,fren:.6,plaka:.7,insdem:.94,bisiklet:.4,tencere:.6,bicak:.65,kombi:.6,sogutma:.6,hasta:.65,tarim:.8,hasparca:.75,tv:.55,laptop:.45,mikro:.35,ekran:.3,gunes:.45,ihamotor:.45,alarm:.4,raf:.85},YNF=.5*GDR,YN=p=>{const k=KRS[p][0],o=KR0[p]||k;return((o-k)*GDR+(1-o)*YNF)/(1-k)};
const PSH={};for(const p in PRS)PSH[p]=PRS[p].reduce((s,[k,n])=>s+n*P[k].up,0)*PCM/P[p].up/(P[p].raw*(KRS[p][0]*GDR+(1-KRS[p][0])*YN(p)));
const rW=p=>P[p].raw*(1-(PSH[p]||0));
// meyve suyunda ayar su oranıdır: meyve payı, su miktarı
const SUO=[[.24,.7],[.4,.5],[.528,.34]],mq=f=>f.p=='suyu'?SUO[f.rt][0]:KRS[f.p][0],mv=f=>f.p=='suyu'?SUO[f.rt][0]:KRS[f.p][0]*RT[f.rt][1]; // ana hammaddenin miktar ve para payı
// yan malzeme yarı fiyatına: rawT eski toplam, mP ana hammadde, yP yan malzeme
const rawM=p=>P[p].raw*(KRS[p][0]*GDR+(1-KRS[p][0])*YN(p)),tzH=p=>{const g=P[p].g;return S.tz?.length?tzE('ham',-1)*('gm'.includes(g)?tzE('gid',-1):'cy'.includes(g)?tzE('cel',-1):1):1},mP=f=>tzH(f.p)*rawT(f)*mv(f)/RT[f.rt][1]*GDR*(1-(PSH[f.p]||0)),yP=f=>tzE('yan',-1)*rawT(f)*(1-mv(f)/RT[f.rt][1])*YN(f.p)*(1-(PSH[f.p]||0)),rawP=f=>mP(f)+yP(f)+prC(f);
// 1 ₺'lik mal için parça parası: kendi bandın karşılıyorsa maliyetine, anlaşma varsa taşeron fiyatına
const prV=(f,n,k)=>n*P[k].up/P[f.p].up,prF=k=>PCM*(S.pt[k]?PTS:1)*bufM('raw'),prC=f=>(PRS[f.p]||[]).reduce((s,[k,n])=>{const u=ulk(f.c),x=prK(k,u),y=Math.min(x,ylP(k,u));return s+prV(f,n,k)*(x+(y?y*ylHi(k,u):0)+(1-x)*prF(k))},0);
// parçanın aylık ihtiyacı (raf değeri), kullanan fabrikalar ve kendi üretiminin karşıladığı pay
// Parça yalnız aynı bölgedeki fabrikaya kendiliğinden gider: Türkiye ile Kıbrıs bir bölge ('t'), her yabancı ülke ayrı. Başka ülkeden sevkiyatla gelir (S.yl, S.yh)
const ulk=c=>C[c]?.yd||'t',stkU=(p,u)=>locs(p).reduce((a,l)=>a+(ulk(l.c)==u?l.o[l.k]:0),0);
const prL=(k,u)=>open_().filter(f=>(!u||ulk(f.c)==u)&&staff(f)&&(PRS[f.p]||[]).some(x=>x[0]==k)),prN=(k,u)=>PRK.includes(k)?prL(k,u).reduce((s,f)=>s+capM(f)*prV(f,PRS[f.p].find(x=>x[0]==k)[1],k),0):0,
 prU=(k,u)=>ofP(k).reduce((s,f)=>s+(f.why||ulk(f.c)!=u?0:capM(f)*(1-tasSh(f))),0), // bölgenin aylık kendi üretimi
 ylP=(k,u)=>{const n=prN(k,u);if(!(n>0))return 0;const e=n-prU(k,u);return e>0?Math.min(e,(S.yh||[]).filter(h=>h.p==k&&h.b==u).reduce((s,h)=>s+Math.max(0,prU(k,h.a)-prN(k,h.a)),0))/n:0}, // ihtiyacın düzenli hattan gelen payı
 prK=(k,u)=>{if(!u){const l=[...new Set(prL(k).map(f=>ulk(f.c)))],T=prN(k);return T>0?l.reduce((s,x)=>s+prN(k,x)*prK(k,x),0)/T:0}const n=prN(k,u);return n>0?Math.min(1,prU(k,u)/n+ylP(k,u)):0};
/* tedarik sorunu (S.kt): g=hammadde ya da 'p.'+parça, k=zam|kit|gec, w=başlamasına gün, t=süresi. Yalnız dışarıdan alanı etkiler */
const KTT={zam:['fiyat artışı','Dışarıdan alana %35 pahalı.',8],kit:['kıtlık','Dışarıdan yarısı kadar gelir, tek seferde en çok 3 günlük alınır.',6],gec:['teslimat gecikmesi','Kamyonlar yolda kaldı, dışarıdan hiç gelmez.',2]};
const ktX=g=>S.kt&&!(S.kt.w>0)&&S.kt.g==g?S.kt.k:'',ktM=g=>ktX(g)=='zam'?1.35:1,ktR=g=>ktX(g)=='kit'?.5:ktX(g)=='gec'?0:1;
const ktA=g=>g.startsWith('p.')?P[g.slice(2)].ad:RG[g][0];
/* parça stoğu: f.pk[k] fabrikadaki parça (raf değeri), f.pc[k] ona ödenen. f.po: eksik parça kendiliğinden gelir */
const prO=f=>f.po||yMg(),prH=(f,k,n)=>(stkU(k,ulk(f.c))+(f.pk?.[k]||0))/prV(f,n,k),avP=f=>!PRS[f.p]||prO(f)?Infinity:Math.min(...PRS[f.p].map(([k,n])=>prH(f,k,n))),pkD=f=>PRS[f.p]?Math.min(...PRS[f.p].map(([k,n])=>prH(f,k,n)))/dayR(f):99;
const pkC=(f,k,d)=>{const n=PRS[f.p].find(x=>x[0]==k)[1];return dayR(f)*d*prV(f,n,k)*prF(k)/PCM*ktM('p.'+k)};
const pkE=(f,d)=>PRS[f.p].filter(([k,n])=>prH(f,k,n)<dayR(f)*d*.7).map(x=>x[0]),pkT=(f,d)=>pkE(f,d).reduce((s,k)=>s+pkC(f,k,d),0);
function buyPr(f,k,d){const n=PRS[f.p].find(x=>x[0]==k)[1],v=dayR(f)*d*prV(f,n,k),c=pkC(f,k,d);cg('parca',-c,fN(f)+' için '+amt(k,v)+' '+low(P[k].ad));(f.pk??={})[k]=(f.pk[k]||0)+v;(f.pc??={})[k]=(f.pc[k]||0)+c}
// tedarik sorununda dışarıdan gelen kısım azalır: x ₺'lik üretimin ne kadarı yapılabilir
function supL(f,x){if(!S.kt||!(x>0))return 1;let m=x;const c=(h,g)=>{if(h<x)m=Math.min(m,Math.max(0,h)+(x-Math.max(0,h))*ktR(g))};if(f.oto)c(f.hm,GOF[f.p]);if(prO(f))for(const[k,n]of PRS[f.p]||[])c(prH(f,k,n),'p.'+k);return m/x}
// f fabrikası v ₺'lik k parçası kullanır. Kendi malın iki fabrika arasında satış ve hammadde diye yazılır
function prAl(f,k,v){let t=0;const il=ilOf(f.c),u=ulk(f.c);for(const l of locs(k).filter(l=>ulk(l.c)==u).sort((a,b)=>(ilOf(b.c)==il)-(ilOf(a.c)==il))){const x=Math.min(v-t,l.o[l.k]);if(!(x>0))continue;l.o[l.k]-=x;t+=x;const g=l.f||ofP(k).find(g=>ulk(g.c)==u);if(g){add(g,'sale',x);g.td.sold=(g.td.sold||0)+x;g.td.sale=(g.td.sale||0)+x}if(ilOf(l.c)!=il){const y=x*P[k].wt*NKL*.8;owe('nak',y,P[k].ad+', '+fN(f));add(f,'tr',y)}if(v-t<1e-6)break}
 let r=v-t,y=0;const h=f.pk?.[k]||0,x=Math.min(r,h);if(x>0){const z=f.pc[k]*x/h;f.pk[k]-=x;f.pc[k]-=z;r-=x;y+=z}if(r>1e-6){const z=r*prF(k)*ktM('p.'+k);owe(S.pt[k]?'tas':'parca',z,P[k].ad+', '+fN(f));y+=z}return[t,t+y]}
// x ₺ raf değerinde mal için yan malzemeler: [ad, miktar, birim, paranın payı]
const yanL=(f,x)=>{const l=KRS[f.p].slice(1),t=l.reduce((a,y)=>a+y[3],0);return l.map(y=>[y[0],x/uv(f.p)*(f.p=='suyu'&&y[0]=='Su'?SUO[f.rt][1]:y[2]),y[1],y[3]/t])};
const mik=(n,b)=>{const s=x=>x>=1e4?num(Math.round(x)):x.toLocaleString('tr-TR',{maximumFractionDigits:x<10?1:0});return b=='kilo'?n>=1e3?s(n/1e3)+' ton':n<1?s(n*1e3)+' gram':s(n)+' kilo':b=='litre'?n>=1e3&&0?'':n<1?s(n*1e3)+' ml':s(n)+' litre':s(n)+' '+b};
/* ---------- fabrika açma aşamaları: [seçenek, bedel fn, gün, not, etki] ---------- */
const ST=[['Ruhsat','Belediye, itfaiye ve sanayi odası evrakları.',[['Normal başvuru',f=>12e4+.01*P[f.p].I,4,'Ucuz, sırada beklersin.',{}],['Danışman tut',f=>3e5+.02*P[f.p].I,1,'Pahalı ama hızlı.',{}]]],
['Tadilat ve tesisat','Elektrik, su, zemin ve havalandırma.',[['Yerel usta',f=>P[f.p].m2*2600,4,'Ucuz. Üçte bir ihtimalle iş uzar.',{r:1}],['Müteahhit firma',f=>P[f.p].m2*3900,2,'Pahalı, zamanında bitirir.',{}]]],
['Makineler','Üretim hattı kurulur.',[['İkinci el hat',f=>P[f.p].I*.62,1,'Ucuz. %12 yavaş çalışır, ara sıra bozulur.',{q:.88,z:1}],['Sıfır yerli hat',f=>P[f.p].I,2,'Sağlam, garantili.',{q:1}],['İthal hat',f=>P[f.p].I*1.3,4,'Euro ile ödenir. %12 hızlı çalışır.',{q:1.12,e:1}]]],
['Çalışanlar','Üretimi kim yapacak?',[['Kendin başla',f=>0,.1,'Tezgâha sen geçersin. Maaş yok, işçiyi sonra alırsın.',{self:1}],['Kadroyla başla',f=>P[f.p].w*wage(C[f.c])*ISE,1,'Bütün kadro ilk günden işe başlar, haftalık maaş işler.',{m:70}]]]];
/* ---------- durum ---------- */
const KEY='fabrikator-v5',MIR='istanbul.tuzla.aydinli',START=5e6,TRFEE=5e6;
const fresh=()=>({v:5,boss:'',name:'Akdeniz Holding',named:0,av:0,lg:0,snd:1,at:Date.now(),cash:START,d:0,dc:0,t50:1,v6:1,dm:{},oq:3,job:0,ds:[],vs:[],tp:[],ts:[],ar:[],rw:[],di:[],emw:0,lx:{},lb:{},lo:{mg:0,tk:{}},ymd:0,pz:null,fr:0,me:0,en:100,os:[],fs:[],nid:1,tr:1,lic:{k:1,t:1},mir:{c:MIR,m2:600},w:Object.fromEntries(Object.keys(FX0).map(k=>[k,0])),kr:{...FX0},sh:[],eb:1.1,loan:null,dvl:null,dvn:0,xp:[],gd:{a:1,n:{},h:[]},ay:1,s86:1,s97:1,s109:1,s110:1,s111:1,s120:1,s122:1,s124:1,s125:1,hd:[],tz:[],ge:{},gr:[],pt:{},ow:{},owd:{},kay:[],mj:[],odp:0,mg0:0,bek:[],yl:[],yh:[],tkn:{},tkg:{},tki:[],s134:1,is:[],io:[],ku:null,hq:{paz:0,arge:0,sat:0,fin:0},riv:{},ipo:0,ix:{},buf:[],deals:[],od:[],tas:null,to:[],vis:{},ev:null,neg:0,aid:0,cur:null,hist:[],fal:0,auto:0,all:0,sold:{},tut:1,taps:0});
mkM('istanbul.tuzla');
let S=fresh(),tab='map',reg='k',cid='',fid=0,wiz='',sub='uret',msub='anl',zoom=1;
const fO=id=>S.fs.find(f=>f.id==id),open_=()=>S.fs.filter(f=>!f.b);
// sektörler: bir binanın bantları aynı sektörden olur, gıda ile makine karışmaz
const SKA={g:'Yiyecek ve içecek',t:'Tekstil ve mobilya',m:'Yapı, metal, kimya ve kâğıt',k:'Makine, araç ve savunma'},skP=p=>P[p].g=='g'?'g':['kumas','tisort','ayakkabi','hali','koltuk','masa','oyuncak'].includes(p)?'t':'mcb'.includes(P[p].g)||['ilac','krem','taki','borcam','elyaf','paslan','cerrahi','lng','hidrojen'].includes(p)?'m':'k',skF=f=>skP(f.up?.k=='p'?f.up.p:f.p);
// aynı üründen bir binada en çok BMS bant olur (binanın ilk hattı da sayılır), bnS: o ürünü yapan hatlar, bnNo: kaçıncı hat
const BMS=3,bnS=(m,p)=>[m,...bnL(m)].filter(g=>(g.up?.k=='p'?g.up.p:g.p)==p),bnNo=f=>{const l=[anF(f),...bnL(anF(f))].filter(g=>g.p==f.p);return l.length>1?' '+(l.indexOf(f)+1):''};
// önceden açılmış karışık bantlar: başka sektörün bantları işçisi, malı, makinesi ve müdürüyle ayrı fabrika olur
function skAyir(){const l=[];for(const m of S.fs.filter(f=>!f.ana)){const y={};for(const g of bnL(m)){const k=skF(g);if(k==skF(m))continue;if(y[k])g.ana=y[k].id;else{g.ana=0;y[k]=g;g.ba=0;g.mg=m.mg;g.ml=m.ml;g.tk={...m.tk};l.push(g)}}}return l}
const inC=c=>S.fs.filter(f=>!f.ana&&inOf(f.c,c));
/* bantlar: aynı binada başka ürün yapan hat. S.fs içinde kendi kadrosu ve hammaddesiyle durur, f.ana binanın numarası.
   Kaç bant olacağını binanın alanı belirler: her bant ürününün istediği m² kadar yer kaplar, f.ba boş kalan m² */
const bnL=f=>S.fs.filter(g=>g.ana&&g.ana==f.id),anF=f=>f.ana&&fO(f.ana)||f,BMX=12,binA=f=>area(f)+bnL(f).reduce((a,g)=>a+area(g),0);
const bufM=k=>S.buf.reduce((m,b)=>b.k==k?m*b.m:m,S.is.length&&(k=='tr'||k=='en')?iEf(k):1)*(k=='tr'||k=='en'?tzE(k,-1):1);
const ixr=p=>S.ix[p]||1;
const area=f=>P[f.p].m2*f.n+(f.ba||0),lot=f=>Math.max(0,area(f)-(f.mir||0)-(f.ld||0)),rentM=f=>f.own?0:lot(f)*C[f.c].rent*GDR*(anF(f)?.km||1);
// her robot kadronun beşte birinin işini yapar (RBW): hatN robotsuz kadro, need gereken işçi
const RBW=.2,hatN=f=>P[f.p].w*f.n,need=f=>Math.max(1,Math.round(hatN(f)*(1-RBW*(f.rb||0))));
// patron bir fabrikada kendi de çalışır, bir işçi sayılır
const GS=50,WK=7/30,meW=f=>f.solo||f.id&&S.me==f.id?1:0,staff=f=>f.w+meW(f),frac=f=>Math.min(1,staff(f)/need(f));
// işçi sınırı: 1. seviyede 10, her seviyede 5 fazla. Kadrosu zaten bundan büyük fabrikada kadro kadar.
// kadronun üstündeki her işçi ayda EKI ₺'lik mal daha çıkarır; tam kadrodaki kadar değil, çünkü makine sayısı aynı
const EKI=12.5e4,kad=(f,au=f.au)=>Math.max(hatN(f),(10+5*au)*f.n)-hatN(f)+need(f),ekP=f=>Math.max(0,staff(f)-need(f))*EKI/(P[f.p].R*f.n);
const pace=f=>(Math.min(1,staff(f)/need(f))+ekP(f))*(.65+.5*(f.w?f.mo:80)/100);
const tapV=f=>P[f.p].R/P[f.p].w*C[f.c].sk*f.q/30*.04; // bir dokunuşta çıkan mal
// aynı üründen ikinci bant %3, üçüncü %5 fazla üretir: usta kadro işi ilk banttan öğrenir
const BNF=[0,.03,.05],bnB=f=>{if(!f.ana)return 0;const m=fO(f.ana);if(!m)return 0;const l=[m,...bnL(m)].filter(g=>g.p==f.p),i=l.findIndex(g=>g.id==f.id);return BNF[Math.min(2,i<0?l.length:i)]};
// robotik hat: seviye 2'den sonra en çok 3 robot, her biri üretimi %8 artırır. Kendi robot fabrikan varsa %20 ucuz
// robot gelince işi biten işçiler ayrılır: k kişi, eksik kadroda kimse çıkmaz. Devlet desteğinin işçi şartı da o kadar iner
function rbAz(f,k){const w=Math.max(Math.min(f.w,Math.max(0,need(f)-meW(f))),f.w-k),x=f.w-w;f.w=w;if(x>0&&S.dvl?.w)S.dvl.w=Math.max(0,S.dvl.w-x);return x}
const rbG=f=>{const e=h=>{const g={...f,...h,id:0,solo:meW(f)};return eco({...g,w:Math.max(0,need(g)-g.solo)},{full:1})},a=e({}),b=e({rb:(f.rb||0)+1});return{k:need(f)-need({...f,rb:(f.rb||0)+1}),m:a.wage-b.wage,g:b.net-a.net}}; // bir robot daha: kaç işçinin işi, azalan maaş, ayda fazladan kalan
const ROB=.08,robF=f=>P[f.p].I*.3*f.n*ykG(f)*(open_().some(x=>x.p=='robot')?.8:1);
const capM=f=>(1+bnB(f))*P[f.p].R*f.n*pace(f)*C[f.c].sk*f.q*(1+.12*f.au+ROB*(f.rb||0))*(1+.04*S.hq.arge)*iEf('hz',1)*tzE('hz');
// makineyi yenileme: eski hat satılır, bedelden düşülür. 1 yerli, 1.12 ithal. 2 gün üretim durur
const mkE=f=>P[f.p].I*f.n*(f.q<1?.3:.5),mkY=(f,q)=>P[f.p].I*f.n*(q>1?1.3:1)-mkE(f),mkL=f=>[1,1.12].filter(q=>q>f.q+.01);
// v12 ile gelen fabrikaların makinesi biraz daha pahalı
for(const p of 'seker un yogurt konserve donuk cimento tugla kova poset boya sunger deterjan gubre gaz kagit karton profil bakirb sanziman bilpar hasparca lamba sarj gunes tezgah tarim ismak robot sogutma hasta mikro alarm'.split(' '))P[p].I=Math.round(P[p].I*1.15/1e4)*1e4;
// büyük sanayinin makinesi pahalıdır, parasını daha geç çıkarır
for(const k in P){const p=P[k];if(p.g=='d')p.I*=p.R<65e7?1.4:p.R<7e9?1.9:3}
// bazı işlere girmek için holding değeri şartı. Zaten yaptığın iş kilitlenmez, değer harcanmaz
const KLT=[[1e8,'cimento konteyner insdem celik romork tarim plaka sanziman gunes sogutma hasta'],[2e8,'kombi camasir klima beyaz tv laptop tezgah robot'],[5e8,'traktor ismak tel'],[1e9,'oto zirhli iha'],[2e9,'kamyon trafo'],[5e9,'cerrahi paslan borcam elyaf otobus ilac krem'],[1e10,'taki kontak turbin yat enerdep'],[2.5e10,'emotor eoto mrc tren'],[5e10,'implant ucakmot radar heli'],[1e11,'lng hidrojen'],[2.5e11,'devbat etir'],[5e11,'verimrk zekasun'],[1e12,'modul kuantum']],
kilP=p=>{if(S.fs.some(f=>f.p==p))return 0;const k=KLT.find(x=>x[1].split(' ').includes(p));return k&&value()<k[0]?k[0]:0},
// büyük hammadde alanlarının değer şartı. Alanın ya da kullanan fabrikan varsa kilit yok
KLH={bor:5e9,krom:5e9,bitki:5e9,altin:1e10,karbon:1e10,nadir:2.5e10,titan:5e10,dgaz:1e11,katot:2.5e11,silis:5e11,uzay:1e12},kilH=p=>{const g=GOF[p],k=KLH[g];return k&&value()<k&&!S.rw.some(a=>GOF[a.p]==g)&&!S.fs.some(f=>GOF[f.p]==g)?k:0},
kilI=k=>{const m=IS[k][1],t=m>=150?5e8:m>=60?25e7:m>=30?12e7:m>=18?6e7:m>=9?25e6:0;return t&&!S.is.some(a=>a.k==k)&&value()<t?t:0};
const tasSh=f=>S.tas&&S.tas.f==f.id?S.tas.sh:0;
const rawT=f=>{const p=P[f.p];return p.raw*(C[f.c].sp.includes(f.p)?.8:S.tkn?.[f.p]?1-TKO:1)*RT[f.rt][1]*ixr(f.p)*(1-.02*S.hq.sat)*p.sup.reduce((m,s)=>m*(open_().some(x=>x.p==s)?.94:1),1)*bufM('raw')};
// pazarın bizden alabileceği aylık mal
const ydB=mk=>S.yg?.[mk]&&S.fs.some(f=>!f.b&&C[f.c].yd==mk)?2.5:1,demM=(f,mk,pr)=>ydB(mk)*P[f.p].R*DEM[mk][P[f.p].g]*PRC[pr??f.pr][2]*RT[f.rt][2]*(1+.07*S.hq.paz)*bufM('dem');
const others=(f,mk)=>open_().filter(x=>x!=f&&x.p==f.p&&x.mk==mk).reduce((a,x)=>a+Math.min(capM(x),demM(x,mk)),0);
const trP=(f,mk,air)=>{const p=P[f.p],c=C[f.c],m=MK[mk];return NKL*p.wt*(c.yd?mk==c.r?.8:mk=='k'||mk=='t'?MK[c.r][4]:(MK[c.r][4]+m[4])*.7:m[c.r=='k'?3:4])*c.log*(air?3.5:1)*bufM('tr')};
/* Ar-Ge ve kalite: herkes sıfırdan başlar, şimdilik en çok %50. S.ge['p:'+ürün] tasarım, S.ge['h:'+hammadde] kendi alanının malı, her adım 10 puan.
   Pazardan alınan hammadde standarttır, %0. Malın kalitesi ikisinin ortalaması, %50 kalite fiyatı %30 artırır. f.kl: hammaddenin kendi alanından gelen payı */
const GEM=10,GEP=5,GEF=.3,geL=k=>S.ge?.[k]||0,geQ=k=>GEP*geL(k),matQ=f=>geQ('h:'+GOF[f.p])*(f.kl||0),kalQ=f=>(geQ('p:'+f.p)+matQ(f))/2,kalF=q=>1+GEF*q/50;
const geC=k=>{const n=geL(k)+1,x=k.slice(2);return Math.round((k[0]=='p'?P[x].R*.2:Math.max(6e5,...S.rw.filter(a=>GOF[a.p]==x).map(a=>rU(a.p)*Math.max(1,a.n)*.5)))*Math.ceil(n/2)*.5/1e4)*1e4},geT=k=>2+Math.floor(geL(k)/2),geR=k=>(S.gr||[]).find(x=>x.k==k),geN=k=>k[0]=='p'?P[k.slice(2)].ad:RG[k.slice(2)][0];
const geOf=k=>k[0]=='p'?S.fs.some(f=>f.p==k.slice(2)):S.rw.some(a=>GOF[a.p]==k.slice(2));
// v11.0'da yapılan Ar-Ge'nin parası bir kere geri verilir, Ar-Ge sıfırdan başlar
function geIade(){let v=-(S.gd.n.arge||0)-S.gd.h.reduce((a,m)=>a+(m.arge||0),0);if(v<1){const g=S.ge||{},r=S.gr||[];v=0;for(const k of new Set([...Object.keys(g),...r.map(x=>x.k)])){const n=2*((g[k]||0)+(r.some(x=>x.k==k)?1:0));for(let i=0;i<n;i++){S.ge={[k]:i};v+=geC(k)}}}S.ge={};S.gr=[];if(v>0){cg('arge',v,'Ar-Ge iadesi');S.gi=v}}
function geDay(){for(const x of S.gr||[])if(--x.t<=0){(S.ge??={})[x.k]=Math.min(GEM,geL(x.k)+(x.s||1));say('Ar-Ge bitti: '+geN(x.k)+' kalitesi %'+geQ(x.k));if(!gone)snd('big')}S.gr=(S.gr||[]).filter(x=>x.t>0)}
/* marka (S.mr): g=bilinirlik 0-100, r=süren reklam, b=bayi sayısı, l=lisans anlaşması. Bilinirlik fiyatı en çok %8 artırır, her gün biraz unutulur */
const MRK=[['Yerel gazete ve radyo',5,.015,5],['Televizyon reklamı',14,.045,8],['Ünlü yüzle kampanya',28,.1,12]],mrF=()=>S.mr?1+.08*S.mr.g/100:1,mAy=()=>Math.max(1e6,open_().reduce((s,f)=>s+capM(f),0));
const mrC=i=>Math.max([5e4,15e4,35e4][i],Math.round(mAy()*MRK[i][2]/1e4)*1e4),mrK=()=>Math.max(3e5,Math.round(mAy()*.02/1e4)*1e4);
const byU=()=>Math.min(20,Math.floor((S.mr?.g||0)/5)),byG=()=>Math.max(15e3,mAy()*.0015),byC=()=>Math.round(byG()*8/1e4)*1e4,byN=()=>S.mr?Math.min(S.mr.b,byU()):0; // bayi: en çok kaç, ayda ne öder, açma bedeli, çalışan
const lsV=()=>mAy()*.03*(S.mr?.g||0)/100,LSG=90; // lisans: 90 gün, ayda bu kadar, bilinirlikten 8 puan gider
function mrDay(){const m=S.mr;if(!m)return;m.g=Math.max(0,m.g-.12);if(m.r&&--m.r.t<=0){m.g=Math.min(100,m.g+MRK[m.r.i][1]);say('Reklam bitti, '+m.ad+' bilinirliği %'+Math.round(m.g));m.r=null}
 const b=byN()*byG()/30;if(b>0){cg('bayi',b,'Bayi ödemeleri');S.all+=b}if(m.l){cg('bayi',m.l.v/30,m.l.who+' marka lisansı');S.all+=m.l.v/30;if(--m.l.t<=0){say(m.l.who+' ile lisans anlaşması bitti');m.l=null}}}
/* ihale (S.ih): kurum bir üründen toplu alır. bid teklif seçeneği, ertesi gün sonuç. Kazanınca miktarlı sözleşme olur */
const IHT=[[.95,.85,'Çok ucuz'],[1.05,.6,'Uygun'],[1.15,.35,'Yüksek'],[1.25,.15,'Çok yüksek']];
function ihDay(){const h=S.ih;if(h){if(gone&&h.bid==null)return;if(h.bid!=null){S.ih=null;S.ihd=S.d;const f=fO(h.f),[p,o]=IHT[h.bid];if(!f||f.b)return;if(Math.random()<o){const d=dlTam({k:'m',q:h.q,f:f.id,who:h.who,v:h.q/WK/h.w,pf:p,t:h.w,got:0,ok:0,no:0,ng:1,age:0});d.end=S.d+d.t*7;S.deals.push(d);say('İhaleyi kazandın! '+h.who+' ile sözleşme başladı');if(!gone)snd('big')}else say(h.who+' ihalesini başkası kazandı');return}if(--h.t<=0){S.ih=null;S.ihd=S.d}return}
 if(gone||S.tut||S.d<15||S.d-(S.ihd||0)<12||Math.random()>.2)return;const l=open_().filter(f=>staff(f));if(!l.length)return;const f=rnd(l),g=P[f.p].g,w=2+Math.floor(Math.random()*3),q=Math.max(uv(f.p),capM(f)*WK*w*(.3+Math.random()*.3)),r=C[f.c].r;
 S.ih={f:f.id,p:f.p,q:Math.round(q/uv(f.p))*uv(f.p),w,t:5,who:(r=='k'?rnd(['Girne','Lefkoşa','Gazimağusa','İskele']):C[ilOf(f.c)].ad)+' '+rnd(AKU[g]||['Belediyesi'])};say('Yeni ihale: '+S.ih.who+', '+low(P[f.p].ad))}
// parçasını kendi yapan fabrikanın malı yerli üretim sayılır, %4'e kadar pahalı satılır (f.yk: kendi payı)
const priceF=(f,mk,pr)=>{const m=MK[mk];return(1+.04*(f.yk||0))*kalF(kalQ(f))*mrF()*iEf('fy',1)*tzE('fy')*tzMk(mk)*(m[1]=='try'?1:tzE('ydf'))*(S.eb||1)*m[2]*(SPM[f.p]?.[mk]||1)*RTP[f.rt]*(1-(C[f.c].r==mk?0:m[5]))*(m[1]=='try'?1:S.kr[m[1]]/FX0[m[1]])};
const mgrC=f=>f.mg&&!f.ana?28e3+11e3*f.ml+P[f.p].R*.0005:0;
const fixM=f=>({wage:f.w*wage(C[f.c])*WT[f.wt][1],rent:rentM(f),en:0,mt:iEf('mt')*BKM*P[f.p].I*f.n*(f.z?1.8:1)*(.3+.7*frac(f)),ov:OFG*(f.ana?.5:1)*(.12+.88*frac(f))+.008*GDR*P[f.p].R*f.n*frac(f)+mgrC(f)});
/* vergi: her ay sonunda bütün işlerin toplam kazancından bir kere hesaplanır, haftada bir ödenir (vgOde), zarar eden fabrika toplamdan düşer.
 Her dilimin oranı sadece o dilime giren paraya uygulanır, yani kazanç artınca vergi birden sıçramaz */
const VGD=[[1e6,.05],[1e7,.08],[5e7,.10],[1/0,.12]];
// kalkınma payı: holding değeri 150 Mn olunca başlar, gelir vergisinden sonra kalan aylık kazançtan alınır. [değer, oran]
const GVD=[[0,0],[1.5e8,.02],[5e8,.03],[1.5e9,.04]],gvR=()=>GVD.filter(x=>value()>=x[0]).pop()?.[1]||0,gvT=x=>x>0?x*gvR():0;
// hammadde vergisi: alanlardan bir ayda çıkan malın piyasa değerinden alınır (S.hv), fabrikanın vergisinden ayrıdır
const HVD=[[1e6,.02],[1e7,.03],[1/0,.04]],hvT=x=>{let v=0,a=0;for(const[u,r]of HVD){if(x<=a)break;v+=(Math.min(x,u)-a)*r;a=u}return v};
// oranlar her ay sonunda 0,1 puan artar, en çok 5 puan (S.vgn: geçen ay sayısı, eski kayıt sıfırdan başlar)
const VGA=50,vgA=()=>Math.min(VGA,S.vgn||0)*.001;
// her ürünün vergi grubu ayrı: [ad, ürünler, dilim oranına eklenen]. Toplamda kazanca göre ortalaması alınır
const VGU=[['Temel gıda','makarna hellim yag salca cay bal pekmez seker un yogurt konserve donuk',0],['Tatlı, içecek ve atıştırmalık','gazoz suyu cips findik kayisi lokum cikolata baklava dondurma',.02],['Giyim, ev, malzeme ve yedek parça','tisort ayakkabi hali koltuk ambalaj cam kumas seramik mermer celik fren motor lastik batarya kompresor kart ekran blok insdem civata tencere bicak kapi raf radyator bisiklet konteyner folyo pencere kablo jant masa oyuncak parke cimento tugla kova poset boya sunger deterjan gubre gaz kagit karton profil bakirb sanziman bilpar hasparca lamba sarj',.03],['Elektronik ve beyaz eşya','tel beyaz camasir klima kombi tv laptop gunes sogutma hasta mikro alarm',.04],['Araç, makine ve savunma','tezgah tarim ismak robot scooter traktor romork oto iha zirhli plaka ihamotor govde kamera',.06],['Büyük sanayi','kamyon cerrahi paslan borcam elyaf otobus trafo ilac krem taki kontak turbin emotor eoto mrc yat enerdep tren implant ucakmot radar heli lng hidrojen devbat etir verimrk zekasun modul kuantum',.06]],VGI=.03,VGK=.06;
const vgO={};for(const[,l,r]of VGU)for(const p of l.split(' '))vgO[p]=r;
const vgIs=a=>a?.k=='kumar'?VGK:VGI;
const vrT=x=>{const g=vgA();let v=0,a=0;for(const[u,r]of VGD){if(x<=a)break;v+=(Math.min(x,u)-a)*(r+g);a=u}return v},vrR=x=>x>0?vrT(x)/x:0;
const vkL=()=>S.last?S.last.vk??S.last.net+S.last.tax:0,vrE=x=>vrR(Math.max(x,vkL())); // tahminler geçen ayın toplamına düşen oranla
const mPre=m=>(m.sale||0)+(m.fas||0)-(m.raw||0)-(m.en||0)-(m.tr||0)-(m.wage||0)-(m.rent||0)-(m.mt||0)-(m.ov||0)-(m.oth||0)-(m.tas||0);
// bu ayın vergi hesabı: l=[iş, kazanç, teşvikli mi], k=toplam kazanç, v=vergi, r=oran. Teşvikli yerin payına yarısı düşer
// indirim ayları: Nisan, Ağustos, Aralık kazancının vergisi düşer; şirket büyüdükçe indirim de büyür. [holding değeri, indirim]
const VIA=[3,7,11],VID=[[0,.1],[1.5e8,.2],[5e8,.3],[1.5e9,.4],[1e10,.5]],viO=()=>VID.filter(x=>value()>=x[0]).pop()?.[1]||VID[0][1],viA=g=>VIA.includes(Math.floor(g/30)%12),viS=()=>{let m=Math.floor(S.d/30);while(!VIA.includes(m%12))m++;return m};
// ay kapanırken gün yeni aya geçmiştir, o yüzden month() bir önceki günü verir
function vgH(gun=S.d){const l=[...S.fs.filter(f=>!f.b).map(f=>[f,mPre(f.m),C[f.c].tes]),...S.is.map(a=>[a,a.m.ci-a.m.gi,0]),...(S.tz||[]).map(a=>[a,a.m.ci-a.m.gi,0]),[0,S.emw-S.odp,0]],k=l.reduce((a,x)=>a+x[1],0),p=l.reduce((a,x)=>a+Math.max(0,x[1]),0),b=vrT(k),of=x=>x[0]&&P[x[0].p]?vgO[x[0].p]||0:vgIs(x[0]),o=p>0?l.reduce((a,x)=>a+Math.max(0,x[1])*of(x),0)/p:0,pay=x=>x[1]>0&&k>0?(b+k*of(x))*x[1]/p*(x[2]?.5:1):0,v=l.reduce((a,x)=>a+pay(x),0),i=viA(gun)?viO():0,c=1-i,gv=gvT(k-v),hv=hvT(S.hv||0);
 return{l:l.map(x=>[x[0],x[1],pay(x)*c]),k,v:v*c,o,hm:S.hv||0,hv:hv*c,gv:gv*c,i,in:(v+gv+hv)*i,r:k>0?(v+gv)*c/k:0}}
/* amorti: f.yt fabrikaya harcanan, f.kz bugüne kadar kazandırdığı (vergiden sonra), f.at eski kayıttan tahmin */
const yat=(f,v)=>{f.yt=(f.yt??f.paid??0)+v},amK=f=>(f.kz||0)+mPre(f.m||{}),amO=f=>{const y=f.yt??f.paid??0;return y>0?amK(f)/y:1};
// aylık hesap: o={mk,pr,air,full,out}
function eco(f,o={}){const p=P[f.p],mk=o.mk||f.mk,pr=o.pr??f.pr,air=o.air??f.air,out=o.out??f.out,g=o.full?{...f,kn:{...f.kn,[mk]:1}}:f;
 const own=capM(f)*(1-tasSh(f)),ex=0,mk1=own+ex,dl=S.deals.filter(d=>d.f==f.id),dv=Math.min(mk1,dl.reduce((a,d)=>a+d.v,0));
 const dem=Math.max(0,demM(g,mk,pr)-others(f,mk)),vol=Math.min(mk1-dv,dem),x=fixM(f),sale=vol*priceF(f,mk,pr)+dl.reduce((a,d)=>a+Math.min(d.v,mk1)*dlN(d),0);
 const useO=Math.min(own,vol+dv),useX=vol+dv-useO,raw=useO*rawP(f)+useX*.87,en=useO*p.en*bufM('en'),tr=vol*trP(f,mk,air);
 const fas=tasSh(f)&&S.tas.f==f.id?S.tas.fee/S.tas.T*30:0;
 const pre=sale+fas-raw-en-tr-x.wage-x.rent-x.mt-x.ov,tax=pre>0?pre*(vrE(pre)+(vgO[f.p]||0))*(C[f.c].tes?.5:1):0;
 return{own,make:mk1,dem,vol,left:Math.max(0,mk1-dv-dem),sale,fas,raw,en,tr,...x,en,pre,tax,net:pre-tax}}
/* ---------- arsa: fiyat bölgeyle değişir, birleştirip fabrikaya katılır ya da yatırım olarak durur ---------- */
// yer fiyatları bölgenin arsa fiyatıyla yükselir: bx bina, kr0 yeni tutulan yerin kirası. Kiracıya sahibi KRI kadar ucuza verir
const KRI=.1,bx=c=>Math.min(3,Math.max(1,S.lx[C[c].bl]||1)),kr0=c=>Math.min(2.2,Math.round(Math.sqrt(bx(c))*100)/100);
// yükseltme bedeli fabrikanın işine göre: gıda ucuz, araç ve savunma pahalı
const YKG={g:.9,m:1.05,b:1.1,n:1.4,e:1.15,c:1.2,y:1.3,a:1.5,s:1.75,d:1.75},ykG=f=>YKG[P[f.p].g]||1;
const LP=c=>C[c].rent*23*(S.lx[C[c].bl]||1),aV=a=>a.m2*LP(a.c)*a.k,myA=c=>S.ar.filter(a=>a.c==c),arM=c=>myA(c).reduce((s,a)=>s+a.m2,0);
const TAG=[['Tarla',.8],['Ara parsel',.95],['Köşe parsel',1.12],['Yola cepheli',1.25]];
function lots(c){const w=Math.floor(S.d/14);let h=7;for(const x of c+w)h=(h*31+x.charCodeAt(0))%1000003;const rn=()=>(h=(h*1103+12345)%1000003)/1000003;return[250,600,1500,5000].map((m,i)=>{const g=TAG[Math.floor(rn()*4)],m2=Math.round(m*(.7+rn()*.7)/10)*10;return{key:c+w+i,m2,ad:g[0],k:Math.round(g[1]*(.92+rn()*.16)*100)/100}}).filter(l=>!S.lb[l.key])}
function useA(c,m){for(const a of myA(c)){const t=Math.min(a.m2,m);a.paid*=1-t/a.m2;a.m2-=t;m-=t;if(m<=0)break}S.ar=S.ar.filter(a=>a.m2>.5)}
const inv=f=>(P[f.p].I*(.45+.35*f.q)+P[f.p].m2*2000)*f.n*(1+.2*f.au)+P[f.p].I*.15*f.n*(f.rb||0)+(f.own?lot(f)*C[f.c].rent*KD*bx(f.c):0)+(f.ld||0)*LP(f.c);
const fxT=()=>Object.keys(S.w).reduce((a,k)=>a+S.w[k]*S.kr[k],0);
const shT=()=>S.sh.reduce((a,s)=>a+(s.cur=='try'?s.v:s.v*S.kr[s.cur]),0);
const rivT=()=>RV.reduce((a,r)=>a+(S.riv[r[0]]||0)*.1*r[2],0);
const debt=()=>(S.loan?S.loan.left:0)+(S.dvl?S.dvl.left:0);
const assets=()=>S.fs.reduce((a,f)=>a+(f.b?(f.paid||0)*.6:inv(f)+f.st*.5+f.hc+(f.yc||0)),0)+S.ds.reduce((a,d)=>a+dV(d)+Object.values(d.st).reduce((x,y)=>x+y,0)*.5,0)+S.ar.reduce((s,a)=>s+aV(a),0)+S.vs.reduce((a,v)=>a+VH[v.k][2]*.6,0)+(S.hd||[]).reduce((a,e)=>a+e.c+e.yc,0)+tzTop()+S.ts.reduce((a,t)=>a+t.b*.8,0)+S.rw.reduce((s,a)=>s+(a.b>0?.8:1)*rVal(a),0)+isT()+(S.yl||[]).reduce((a,s)=>a+s.q*.5,0);
// ek hesap: alacağı olan fabrikatöre banka bu kadar eksiye izin verir
const ekh=()=>Math.max(8e5,Math.round((assets()*.15+(shT()+dlT())*.6)/1e4)*1e4);
const value=()=>S.cash+fxT()+shT()*.95+dlT()+assets()+rivT()+btV()+ydV()-debt()-owT()-vbT();
/* batan şirketler (S.bt): l satılıklar, a kurtarılanlar, y yenilenme günü. Şirket düzelince edeceği değer W.
   Batma ihtimali %45 başlar (Can'ın sayısı); doğru hamle düşürür, yanlış ya da hamlesiz geçen dönem artırır */
const BTP=.45,BTG=45,BTF=.3,BTZ=.05,BTM=.03,BTR=[10,20,30],
BTS=[['gazoz','İçecek fabrikası'],['kumas','Tekstil fabrikası'],['koltuk','Mobilya fabrikası'],['cam','Cam fabrikası'],['kapi','Çelik kapı fabrikası'],['boya','Boya fabrikası'],['tugla','Tuğla fabrikası'],['kagit','Kâğıt fabrikası'],['cikolata','Çikolata fabrikası'],['fren','Yan sanayi fabrikası'],['tv','Elektronik fabrikası'],['ayakkabi','Ayakkabı fabrikası'],['romork','Römork fabrikası'],['un','Un fabrikası']],
BTA=('Özgür|Yeniçağ|Bereket|Akın|Güneş|Kardeşler|Anadolu|Hilal|Doruk|Emek|Uğur|Şafak|Meriç|Toros|Poyraz|Yıldız').split('|'),
BTN={yap:['Bankalar kapıda, taksitler birikmiş','Borcu yapılandır'],mus:['Eski müşteriler başka yerden almaya başlamış','Müşterileri geri kazan'],mak:['Makineler sık sık duruyor, sipariş gecikiyor','Makineleri yenile'],yon:['Müdürler birbirine girmiş, kimse karar almıyor','Yönetimi değiştir'],stk:['Depo satılmayan malla dolmuş','Eski malı erit']};
const btS=()=>S.bt??={l:[],a:[],g:[],y:0},btV=()=>(S.bt?.a||[]).reduce((s,b)=>s+(b.ok?b.W*.85:b.W*BTF*.5),0),yuv2=x=>{const u=10**(Math.floor(Math.log10(x))-1);return Math.round(x/u)*u};
function btNew(){const b=btS(),used=b.a.map(x=>x.ad.split(' ')[0]),adS=x=>{used.push(x.split(' ')[0]);return x+' '+rnd(['Sanayi','Holding','Üretim','A.Ş.'])},v=cl(value(),5e6,1e12),il=Object.keys(ILID).filter(k=>C[k]);b.y=S.d+15;b.l=[.12,.25,.5].map(k=>{const[p,t]=rnd(BTS),W=yuv2(v*k*(.85+Math.random()*.3));return{id:S.nid++,p,t,ad:adS(rnd(BTA.filter(x=>!used.includes(x)))),c:rnd(il),W}})}
const btKr=b=>{const k=rnd(Object.keys(BTN).filter(x=>x!=b.k));b.k=k;b.s=[k,...Object.keys(BTN).filter(x=>x!=k).sort(()=>Math.random()-.5).slice(0,2)].sort(()=>Math.random()-.5)};
function btBuy(o){const b=btS();if(b.a.filter(x=>!x.ok).length>1||!pay(o.W*BTF,'kurt',o.ad+' satın alındı'))return 0;b.l=b.l.filter(x=>x!=o);b.a.push({...o,g:0,pr:BTP,r:0,h:[]});return 1}
// hamle: doğru olan ihtimali 5 puan indirir, yanlış olan 3 puan artırır
function btHam(b,k){if(!b.s||!pay(b.W*BTM,'kurt',b.ad+', '+BTN[k][1].toLocaleLowerCase('tr')))return 0;const d=k==b.k;b.pr=cl(b.pr+(d?-.05:.03),.05,.9);b.h.push([k,d?1:0]);b.s=null;return d?1:2}
function btDay(){const b=btS();if(gone||S.tut)return;if(!b.l.length&&!b.y||S.d>=b.y)btNew();
 for(const x of b.a){if(x.ok){cg('kurtg',x.W*.02/30,x.ad);continue}owe('kurt',x.W*BTZ/30,x.ad+' zararı');x.g++;
  if(BTR.includes(x.g)){if(x.s){x.pr=cl(x.pr+.04,.05,.9);x.h.push(['',0])}btKr(x);say(x.ad+' senden karar bekliyor')}
  if(x.g>=BTG){if(x.s){x.pr=cl(x.pr+.04,.05,.9);x.s=null}const iyi=Math.random()>=x.pr;b.g=[{ad:x.ad,ok:iyi?1:0,d:S.d,W:x.W},...(b.g||[])].slice(0,6);if(iyi){x.ok=1;snd('big')}else x.bit=1;
   dlg(iyi?x.ad+' kâra geçti':x.ad+' battı',iyi?`<p>Şirketi ayağa kaldırdın. Şimdi satarsan <b class="goodt">${tl(x.W)}</b> gelir.</p><p>Elinde tutarsan ayda ${tl(x.W*.02)} kâr bırakır, sonra yine satabilirsin.</p>`:`<p>Kurtarma tutmadı, şirket kapandı. Verdiğin para gitti ama borcu sana kalmadı.</p>`,iyi?[['Sat, '+tl(x.W),'bts:'+x.id,'buy'],['Elimde kalsın','x','alt']]:[['Tamam','x']])}}
 b.a=b.a.filter(x=>!x.bit)}
const ydV=()=>Object.keys(S.yg||{}).reduce((a,k)=>a+YDU[k][3]*.5,0); // giriş hakkının yarısı değere sayılır
// küçük holdinge alıcı %10’a kadar fazla öder: 10 milyona kadar tam, 35 milyonda biter
const ebS=()=>{S.eb=1+.1*cl((35e6-value())/25e6,0,1)};
const pMon=()=>open_().reduce((a,f)=>a+eco(f).net,0)-depM()+S.rw.reduce((s,a)=>s+(a.b>0?0:rV(a)*.5),0)+S.is.reduce((s,a)=>s+iNet(a),0)+(S.tz||[]).reduce((s,a)=>s+tzNet(a),0);
const hv=()=>Math.max(0,value()*.8+Math.max(0,pMon())*18);
const lim=()=>Math.max(1.5e6,Math.round((assets()*.45*(1+.12*S.hq.fin)-(S.dvl?S.dvl.left*.5:0)+shT()*.4)/1e5)*1e5);
const rate=()=>Math.max(.02,.034-.0025*S.hq.fin);
// krediler: a tutar, r aylık faiz, n ay, s çekildiği gün (ilk ay gün hesabı); vade uzadıkça banka biraz daha çok faiz ister
const inst=(a,r=rate()*WK,n=24)=>r?a*r/(1-(1+r)**-n):a/n,krR=ay=>rate()+[[6,0],[12,.001],[24,.003],[36,.005]].find(x=>x[0]>=ay)[1];
const krK=(L,d)=>L.s==null?1:Math.max(0,Math.min(1,(d-L.s)/30)),aySon=()=>S.d-S.d%30+30,krP=(L,k=krK(L,aySon()))=>L.g>0?L.left*L.r*k:Math.min(L.left*(1+L.r*k),L.p*k);
// devlet desteği: aylık faiz, ödemesiz ay, şartlar
const DVR=0,DVG=6,DVT=[36,48,60],emp=()=>S.fs.reduce((a,f)=>a+f.w,0)+S.ds.reduce((a,d)=>a+(d.w||0),0)+S.is.reduce((a,x)=>a+iW(x),0)+S.rw.reduce((a,x)=>a+(x.w||0),0);
const xpT=()=>(S.xp||[]).reduce((a,x)=>a+(x[0]>S.d-90?x[1]:0),0),tesF=()=>S.fs.filter(f=>C[f.c].tes);
const DV={ist:['İstihdam desteği','İşçi çalıştırana. İşçi başına 400 Bin ₺.',()=>[['En az 5 işçin olsun',emp()>=5,emp()+' işçin var']],()=>Math.min(4e7,emp()*4e5)],
bol:['Teşvikli il desteği','Teşvikli ilde fabrikası olana. O fabrikaların değerinin yarısı.',()=>[['Teşvikli bir ilde fabrikan olsun',tesF().length>0,tesF().length?tesF().length+' fabrikan var':'Yok']],()=>Math.min(1e8,tesF().reduce((a,f)=>a+(f.b?(f.paid||0)*.6:inv(f)),0)*.5)],
ihr:['İhracat desteği','Yurt dışına satana. Son 3 aydaki ihracatın kadar.',()=>[['Son 3 ayda en az 3 Mn ₺ ihracat yap',xpT()>=3e6,num(xpT())+' ₺ sattın']],()=>Math.min(1.5e8,xpT())]};
const dvC=k=>[...DV[k][2](),['Kasan ekside olmasın',S.cash>=0,S.cash>=0?'Tamam':'Ekside'],['Açık başka devlet kredin olmasın',!S.dvl,S.dvl?'Var':'Tamam'],...(S.dvn>S.d?[['Kesilen destekten sonra 1 yıl geçsin',false,Math.ceil((S.dvn-S.d)/30)+' ay kaldı']]:[])],dvOk=k=>dvC(k).every(x=>x[1]),dvA=k=>Math.floor(DV[k][3]()/1e5)*1e5;
const krNew=(a,ay)=>{const r=krR(ay),n=ay;return{left:a,s:S.d,r,n,p:inst(a,r,n)}},dvNew=(k,a,ay)=>{const r=DVR,g=DVG,n=ay-g;return{k,left:a,s:S.d,r,g,n,p:inst(a,r,n),w:emp(),mi:0}};
// aylık taksitler; destekli kredide işçi sayısı korunmazsa faiz normale döner
function krW(tot){for(const k of['loan','dvl']){const L=S[k];if(!L)continue;const k1=krK(L,S.d),i=L.left*L.r*k1,a=krP(L,k1);L.s=null;const kn=k=='loan'?'Banka kredisi':'Devlet kredisi';cg('faiz',-i,kn);cg('ana',i-a,kn);L.left+=i-a;if(k1<.5);else if(L.g>0)L.g--;else if(L.n>1)L.n--;tot.net-=i;tot.int=(tot.int||0)+i;if(L.left<1){S[k]=null;say(k=='loan'?'Banka kredin bitti':'Devlet kredin bitti')}}}
function dvW(){const D=S.dvl;if(!D||D.cut)return;if(emp()>=D.w){D.mi=0;return}
 if(++D.mi<2){say('Devlet kredisi için '+D.w+' işçin olmalı, 1 haftan var');return}
 D.cut=1;D.n=Math.max(2,D.n+D.g);D.g=0;D.r=rate();D.p=inst(D.left,D.r,D.n);S.dvn=S.d+360;if(!gone)dlg('Devlet desteği kesildi',`<p>İşçi sayın 2 hafta ${D.w} kişinin altında kaldı. Kalan ${tl(D.left)} borca artık normal faiz işler. 1 yıl yeni destek alamazsın.</p>`,[['Anladım','x']])}
const hqc=k=>1.8*M6*2.1**S.hq[k];
const HQ={paz:['Pazarlama','Daha çok ve büyük iş gelir'],arge:['Mühendislik','Üretim hızı +%4'],sat:['Satın alma','Hammadde %2 ucuzlar',10],fin:['Finans','Kredi limiti artar, faiz düşer',6]};
const RV=[['pat','Patlıcan Yatırım',4e7],['dag','Dağarcık Grup',2e8],['lod','Lodos Holding',1.2e9],['zip','Zıpkın Holding',7e9],['tom','Tombalak Holding',3e10],['yed','Yedi Göbek Holding',1.2e11]];
const DIV=.009; // hissenin aylık temettüsü
// yeni fabrika taslağı, tahmin için de kullanılır
const mkF=(c,p,own)=>({id:0,c,p,own:own==1?1:0,n:1,au:0,w:P[p].w,wt:1,mo:70,q:1,z:0,rt:1,pr:1,mk:C[c].r,km:kr0(c),air:0,kn:{},st:0,out:0,mg:0,ml:1,tk:{},lg:[],bk:0,qt:0,up:null,b:null,m:{},lm:null,sq:0,paid:0,ma:0,ld:own==2?P[p].m2:0,hm:0,hc:0,ym:0,yc:0,yo:0,oto:0,td:{},yd:{},mir:S.mir&&!S.mir.on&&S.mir.c==c?S.mir.m2:0});
const est=(c,p,own)=>{const f=mkF(c,p,own);return eco(f,{full:1})};
const setupC=(c,p,own)=>{const f=mkF(c,p,own);return placeC(c,p,own)+(f.mir?0:ST[0][2][0][1](f)+ST[1][2][0][1](f))+ST[2][2][1][1](f)+ST[3][2][0][1](f)};
// ek alan: e m² büyütme bedeli. Kendi arsandaki binada arsa, kendi binanda bina, kiralık yerde 3 aylık kira, üstüne inşaat
const ekT=f=>f.own?'own':lot(f)>0?'kr':'land',ekC=(f,e)=>{const k=ekT(f);return(k=='land'?(arM(f.c)>=e?0:e*LP(f.c)*1.15):e*C[f.c].rent*(k=='own'?KD*bx(f.c):3*GDR*(anF(f)?.km||1)))+e*2200};
function ekA(f,e){if(ekT(f)=='land'){if(arM(f.c)>=e)useA(f.c,e);f.ld=(f.ld||0)+e}f.ba=(f.ba||0)+e}
// bant açma bedeli: makine, yer yetmiyorsa ek alan ve kadronun işe alımı
const bndC=(f,p)=>{const e=Math.max(0,P[p].m2-(f.ba||0)),mk=P[p].I*.85,al=e?ekC(f,e):0,is=P[p].w*wage(C[f.c])*ISE;return{e,mk,al,is,t:mk+al+is}};
function newBnd(f,p){const b=bndC(f,p),m=P[p].m2,ln=ekT(f)=='land';if(b.e)ekA(f,b.e);f.ba-=m;if(ln)f.ld=Math.max(0,(f.ld||0)-m);
 const g={...mkF(f.c,p,f.own),id:S.nid++,ana:f.id,mir:0,ld:ln?m:0,w:0,oto:f.oto,yo:f.yo,po:f.po,paid:b.t,up:{k:'b',t:3,w:P[p].w}};S.fs.push(g);return g}
// bandı kaldırınca makine satılır, yeri binada boş alan olarak kalır
const bndS=g=>P[g.p].I*g.n*(.45+.35*g.q)*(1+.2*g.au)*.6+g.st*.4;
function delBnd(g){const f=anF(g),m=P[g.p].m2*g.n;if(f==g)return;cg('mal',bndS(g),'Bant kapatıldı, '+fN(g));f.ba=(f.ba||0)+m;if(!f.own&&g.ld>0)f.ld=(f.ld||0)+g.ld;drop(g)}
// binanın ilk hattını kapatma: bina, boş alan, arsa ve müdür sıradaki banda geçer
const bnS2=m=>bnL(m).find(g=>g.up?.k!='b');
function delAna(m){const n=bnS2(m);if(!n)return 0;cg('mal',bndS(m),'Bant kapatıldı, '+fN(m));for(const g of bnL(m))g.ana=n.id;n.ana=0;n.ba=(n.ba||0)+(m.ba||0)+P[m.p].m2*m.n;n.ld=(n.ld||0)+(m.ld||0);for(const k of['own','mir','km','tf','kg','mg','ml','tk','lg'])n[k]=m[k];if(S.me==m.id)S.me=n.id;S.od=S.od.filter(d=>d.f!=m.id);S.fs=S.fs.filter(x=>x!=m);S.os=S.os.filter(o=>o.on||ofP(o.p).length);return n.id}
const placeC=(c,p,own)=>own==2?P[p].m2*2500:lot(mkF(c,p,own))*C[c].rent*(own?KD*bx(c):3*GDR*kr0(c));
/* ---------- para ---------- */
// kasa defteri: kasaya giren çıkan her kuruş bir kaleme yazılır, S.gd.n bu ay, S.gd.h önceki aylar
let gdK=0,gdZ=0; // gün kapanırken yazılan gider biten güne aittir; biriken fatura ödenirken ikinci kez yazılmaz
const kay=(k,v,n='',fx)=>{if(!fx&&Math.abs(v)<1)return;const l=S.kay;for(let i=0;i<l.length&&i<25&&l[i][0]==S.d;i++)if(l[i][1]==k&&l[i][3]==n&&!fx){l[i][2]+=v;return}l.unshift(fx?[S.d,k,v,n,fx]:[S.d,k,v,n]);if(l.length>300)l.length=300},
 // gün gün gider (S.gl): maaş, kira gibi biriken gider işlediği güne, peşin ödenen ödendiği güne yazılır. Bir ayın günleri toplamı o ay kasadan çıkana eşittir
 glE=(k,v)=>{const d=S.d-gdK,l=S.gl??=[];if(!l.length||l[0].d!=d)l.unshift({d,n:{}});l[0].n[k]=(l[0].n[k]||0)+v;if(l.length>62)l.length=62},
 cg=(k,x,n)=>{if(!x)return;if(x<0&&!gdZ)glE(k,-x);S.cash+=x;S.gd.n[k]=(S.gd.n[k]||0)+x;kay(k,x,n)},gdM=()=>{S.gd.h=[S.gd.n,...S.gd.h].slice(0,12);S.gd.n={}},gdT=l=>{const o={};for(const w of l)for(const k in w)o[k]=(o[k]||0)+w[k];return o};
// owe: ay sonu faturası, S.owd aynı borcun yer yer dökümü
const owe=(k,x,n='')=>{if(x>0){glE(k,x);S.ow[k]=(S.ow[k]||0)+x;const y=k+'|'+n;S.owd[y]=(S.owd[y]||0)+x;awy.fix+=x}},owT=()=>Object.values(S.ow).reduce((a,x)=>a+x,0);
let gone=0,awy={soz:0,is:0,im:0,fix:0,sat:0};const say=t=>{if(!gone)toast(t)};
const add=(f,k,v)=>{f.m[k]=(f.m[k]||0)+v};
function eurPay(c){const u=c/S.kr.eur,use=Math.min(S.w.eur,u),rest=(u-use)*S.kr.eur*1.01;if(S.cash<rest)return false;S.w.eur-=use;cg('kur',-rest,'İthal makine');return true}
/* ---------- müdür ---------- */
const TK={hire:['Eksik işçiyi alsın','Kadroyu tam tutar.'],meal:['Morali korusun','Moral düşünce yemek ve prim verir.']};
const MLV=['Çırak müdür','Tecrübeli müdür','Kıdemli müdür','Usta müdür'],nt=f=>f.mg?Object.values(f.tk).filter(Boolean).length:0;
const mgrH=f=>6e4+P[f.p].R*.02,trn=f=>mgrH(f)*1.5*2.4**(f.ml-1),hire1=f=>wage(C[f.c])*ISE,hire=f=>Math.max(0,need(f)-staff(f))*hire1(f),meal=f=>f.w*1800*GDR,gain1=f=>eco({...f,w:f.w+1,id:0,solo:meW(f)},{full:1}).net-eco({...f,id:0,solo:meW(f)},{full:1}).net;
function boss(f){const log=t=>{if(f.lg[0]?.[0]==t)f.lg[0][1]++;else f.lg=[[t,1],...f.lg].slice(0,4)};
 if(f.tk.hire){const n=need(f)-staff(f),h=hire(f);if(n>0&&h<S.cash){cg('ise',-h,'Müdür '+n+' işçi aldı, '+C[f.c].ad);mj('ise',n+' işçi aldı, '+fN(f),-h);add(f,'oth',h);f.w+=n;log(n+' işçi aldı')}}
 if(f.tk.meal&&f.mo<58&&meal(f)<S.cash*.2){cg('mor',-meal(f),'Müdür verdi, '+C[f.c].ad);mj('mor','Yemek ve prim verdi, '+fN(f),-meal(f));add(f,'oth',meal(f));f.mo=Math.min(100,f.mo+18);log('Yemek ve prim verdi')}
}
// depo müdürü: hammadde, sevkiyat, satış
const LK={yan:['Yan malzemeyi alsın','İhtiyaç kadar alır, fazlasını almaz.'],raw:['Hammaddeyi alsın','Üç günlükten az kalınca bir haftalık alır.'],ship:['Kendi aracını kullansın','Yurt içi işlerde boş aracın varsa onu yollar.'],hire:['Depo personeli alsın','Depoların kadrosunu tam tutar.'],sell:['Mal satsın','Depodaki mala uyan kârlı işleri senin yerine satar. Sözleşmelerin malına dokunmaz.'],soz:['Sözleşme yapsın','Kârlı ve fabrikanın yetişeceği sözleşmeyi imzalar, malını da verir.'],em:['Depoya müşteri bulsun','İyi ödeyenin malını alır, deponun üçte birini senin malına boş bırakır.']};
// sözleşmelere ayrılan mal; müdür bunu başka işe satmaz
const rsv=(p,k)=>S.deals.reduce((a,d)=>a+(fO(d.f)?.p==p&&!(k&&fO(d.f).kp)?Math.max(0,dlW(d)):0),0)+prN(p)/6;
// müdür en iyi fiyatlı, kârlı ve üretimin yetişeceği teklifi imzalar
function mgSign(){while(S.deals.length<slots()){const l=S.od.map((d,i)=>({d,i,f:fO(d.f)})).filter(({d,f})=>f&&!f.b&&!f.kp&&staff(f)&&!rOut(f)&&dlN(d)-rawP(f)-P[f.p].en>=.12&&S.deals.reduce((a,x)=>a+(x.f==f.id?x.v:0),0)+d.v<=capM(f)*(1-tasSh(f))*.85-prN(f.p)&&S.deals.reduce((a,x)=>a+(fO(x.f)?dlM(x):0),dlM(d))<=S.cash+shT()).sort((a,b)=>dlN(b.d)-dlN(a.d))[0];if(!l){if(S.d>=(S.odd||0)){S.odd=S.d+7;mkDeals()}return}const d=signDl(l.i);d.mu=1;mj('soz',d.who+': '+(d.k=='m'?amt(l.f.p,d.q):'haftada '+amt(l.f.p,d.v*WK))+' '+pAd(l.f.p),(d.k=='m'?d.q:d.v*WK*d.t)*d.pf);awy.im++;say('Müdür '+d.who+' ile sözleşme imzaladı')}}
// müdürün yaptıkları: gün, tür, ne yaptı, para. Aynı gün aynı iş tek satırda toplanır
function mj(k,n,v=0){const l=S.mj;for(let i=0;i<l.length&&i<12&&l[i][0]==S.d;i++)if(l[i][1]==k&&l[i][2]==n){l[i][3]+=v;return}l.unshift([S.d,k,n,v]);if(l.length>80)l.length=80}
function lojik(){if(!S.lo.mg)return;const t=S.lo.tk;if(t.raw)for(const f of open_())if(!f.oto&&staff(f)&&rawD(f)<3&&ktD(f,7)>0&&rawC(f,ktD(f,7))<S.cash){const b=bt(f),d=ktD(f,7);mj('ham',fN(f)+' için '+d+' günlük '+(b=='y'?'yan malzeme':'hammadde')+' aldı',-rawC(f,d));buyRaw(f,d)}
 if(t.hire)for(const d of okD())while(d.w<dN(d)&&S.cash>wage(C[d.c])){cg('ise',-wage(C[d.c])*ISE,'Müdür depo personeli aldı');mj('ise','Depo personeli aldı, '+C[d.c].ad,-wage(C[d.c])*ISE);d.w++}
 if(t.soz)mgSign();
 if(t.sell||t.soz)for(const d of[...S.deals])if(fO(d.f)&&(fO(d.f).kp||0)<2&&avA(fO(d.f).p,d.f)>=Math.min(dlW(d),dayR(fO(d.f)))){const n=pAd(fO(d.f).p),v=giveDl(d,0,1);if(v)mj('tes',d.who+' sözleşmesine '+n+' verdi',v)}
 if(t.sell)for(const o of S.os.filter(o=>!o.on).sort((a,b)=>b.pf-a.pf))if(avA(o.p)-rsv(o.p,1)>=o.q&&jobNet(o)>0){o.mu=1;mj('sat',o.who+': '+amt(o.p,o.q)+' '+pAd(o.p),jobTl(o));takeJob(o,t.ship);awy.is++}
 if(t.em)for(const o of[...S.di].sort((a,b)=>b.pf-a.pf)){const d=dOf(o.d);if(d&&o.pf>=.95&&eU(d)+o.pl<=dCap(d)*.67&&takeEm(o))mj('em',EW[o.i]+': '+o.pl+' palet, '+o.T+' gün',o.fee*o.T)}}
/* ---------- hazır işletmeler: çalışır hâlde devralınır, her gün para getirir ----------
 tür: ad, bedel Mn ₺, kaç ayda kendini öder (vergi sonrası), çalışan, cironun mala giden payı, aylık kira bin ₺, giden mal */
const IS={berber:['Berber dükkânı',.8,14,1,.08,25,'Havlu, kolonya, tıraş malzemesi'],kahve:['Kahvehane',1.2,15,2,.3,35,'Çay, kahve, şeker'],yikama:['Oto yıkama',1.8,15,3,.12,45,'Su, şampuan'],firin:['Fırın',2.4,16,4,.4,50,'Un, maya, odun'],kafe:['Kafe',3,16,5,.3,90,'Kahve, süt, pasta'],lokanta:['Lokanta',3.5,16,6,.38,80,'Et, sebze, ekmek'],saha:['Halı saha',4.5,17,2,.06,90,'Işık, top, forma'],market:['Mahalle marketi',6,18,6,.72,110,'Raftaki mal'],dugun:['Düğün salonu',9,18,8,.3,160,'Yemek, süsleme, müzik'],benzin:['Benzin istasyonu',22,20,8,.88,180,'Akaryakıt'],otel:['Butik otel',35,22,14,.2,250,'Kahvaltı, çamaşır, temizlik'],kumar:['Kumarhane',60,20,40,.12,600,'İkram, gösteri, güvenlik'],
servis:['Oto sanayi servisi',5.5,16,6,.35,70,'Yağ, filtre, yedek parça','o','fren motor batarya'],
agir:['Kamyon ve otobüs tamirhanesi',12,17,10,.38,130,'Ağır vasıta parçası','o','sanziman blok lastik'],
traks:['Traktör ve tarım makinesi servisi',6,16,5,.36,60,'Dişli, yağ, parça','o','sanziman lastik tarim'],
lastikci:['Lastikçi',3.2,15,3,.5,45,'Lastik, jant','o','lastik jant'],
rot:['Rot balans',2.6,15,2,.15,40,'Balans kurşunu, yağ','o','jant hasparca'],
otoel:['Oto elektrikçi',2.2,15,2,.35,35,'Akü, kablo, ampul','o','batarya kablo lamba'],
aksesuar:['Oto aksesuar mağazası',3,16,2,.6,50,'Jant, kılıf, şarj aleti','o','jant sarj'],
yparca:['Yedek parça mağazası',7,17,4,.65,75,'Fren, motor, şanzıman','o','fren motor sanziman'],
otobayi:['Otomobil bayisi',35,19,8,.85,200,'Sıfır otomobil','o','oto'],
hirdavat:['Hırdavat mağazası',4,16,3,.6,50,'Vida, boya, el aleti','d','civata boya'],
metalt:['Metal ticareti',14,18,6,.78,110,'Profil, boru, demir','d','profil celik insdem'],
plastt:['Plastik hammadde satıcısı',9,18,4,.78,80,'Granül, kasa','d','kova poset'],
boyaci:['Boya ve kimya mağazası',4.5,16,3,.6,55,'Boya, tiner, temizlik ürünü','d','boya deterjan'],
elkt:['Elektrik malzemeleri mağazası',5,16,3,.6,55,'Kablo, lamba, priz','d','kablo lamba'],
makyp:['Makine yedek parça mağazası',8,17,4,.62,70,'Rulman, motor, dişli','d','hasparca motor'],
beyazb:['Beyaz eşya bayisi',9,17,4,.75,90,'Buzdolabı, çamaşır makinesi','d','beyaz camasir'],
cncat:['CNC atölyesi',10,16,6,.28,80,'Metal kütük, kesici uç','a','tezgah profil'],
torna:['Torna atölyesi',5,16,4,.25,55,'Demir çubuk, kesici uç','a','insdem profil'],
kaynak:['Kaynak atölyesi',2.8,15,3,.3,40,'Tüp gaz, elektrot, profil','a','gaz profil'],
kalip:['Kalıp atölyesi',9,17,6,.25,80,'Çelik blok','a','hasparca profil'],
tabela:['Reklam ve tabela atölyesi',3,15,3,.3,45,'LED, boya, pleksi','a','lamba boya'],
mobat:['Mobilya atölyesi',4,16,5,.42,60,'Kereste, boya, sünger','a','boya parke sunger'],
doseme:['Döşeme atölyesi',2.4,15,3,.4,35,'Kumaş, sünger','a','kumas sunger'],
camat:['Cam işleme atölyesi',5,16,4,.38,55,'Levha cam','a','cam'],
aludog:['Alüminyum doğrama',4.5,16,4,.42,55,'Alüminyum profil, cam','a','pencere cam'],
demdog:['Demir doğrama',4.2,16,4,.4,50,'Demir profil, boya','a','profil insdem boya'],
maksv:['Endüstriyel makine servisi',8,17,6,.22,60,'Rulman, motor, yağ','h','hasparca motor','mt',.06],
fork:['Forklift kiralama',12,18,4,.12,90,'Batarya, lastik','h','batarya lastik'],
vinc:['Vinç kiralama',28,20,6,.14,120,'Yakıt, halat','h','blok'],
iskira:['İş makinesi kiralama',40,20,8,.16,150,'Yakıt, parça','h','ismak'],
perstas:['Personel taşımacılığı',14,18,12,.3,70,'Yakıt, lastik','h','lastik'],
nakliye:['Nakliye şirketi',25,19,14,.4,90,'Yakıt, lastik, römork','h','lastik romork','tr',.1],
kargo:['Kargo şirketi',18,18,16,.3,110,'Yakıt, koli','h','karton poset','tr',.05],
soguk:['Soğuk hava deposu',30,20,6,.18,160,'Elektrik, soğutucu','h','sogutma kompresor'],
temizlik:['Temizlik şirketi',4,15,10,.12,25,'Temizlik ürünü, kova','h','deterjan kova'],
bakim:['Fabrika bakım şirketi',10,17,8,.2,50,'Boya, parça, yağ','h','boya hasparca','mt',.12],
yazilim:['Yazılım ve otomasyon şirketi',20,18,12,.05,90,'Bilgisayar, sunucu','h','laptop bilpar','hz',.02],
yz:['Yapay zekâ şirketi',45,20,14,.06,120,'Sunucu, bilgisayar','h','bilpar laptop','hz',.03],
kalite:['Kalite kontrol şirketi',9,17,6,.08,45,'Ölçü aleti','h','mikro','fy',.01],
ges:['Güneş enerjisi santrali',60,26,3,.02,80,'Panel, kablo','e','gunes kablo','en',.12],
res:['Rüzgâr santrali',160,28,5,.03,140,'Kanat bakımı, yağ','e','govde kablo','en',.2],
arit:['Su arıtma tesisi',22,20,6,.2,70,'Filtre, kimyasal','e','kova celik'],
atik:['Atık su arıtma tesisi',26,20,7,.2,70,'Kimyasal, elektrik','e','celik motor']},
// işletme türleri; eski işletmelerin türü ve kendi malından alabildikleri
IKT={o:'Oto ve araç',d:'Dükkân ve mağaza',a:'Atölye',h:'Hizmet ve kiralama',e:'Enerji ve arıtma',y:'Yeme, içme, eğlence'},IKE={yikama:['o','deterjan'],benzin:['o',''],market:['d','gazoz makarna un seker'],berber:['y',''],kahve:['y','cay seker'],firin:['y','un'],kafe:['y','cikolata yogurt'],lokanta:['y','salca yogurt'],saha:['y',''],dugun:['y','baklava lokum'],otel:['y','deterjan bal'],kumar:['y','']},
iKt=k=>IS[k][7]||IKE[k][0],iUs=k=>(IS[k][8]??IKE[k][1]).split(' ').filter(Boolean),
// malzemenin kendi fabrikandan gelen türü varsa malzeme %15 ucuz; bazı işletmeler bütün holdinge yarar (tr nakliye, en elektrik, mt bakım, hz üretim, fy fiyat)
iOz=a=>open_().some(f=>iUs(a.k).includes(f.p)),iEf=(k,x=0)=>{let m=1;for(const t of new Set(S.is.filter(a=>IS[a.k][9]==k&&!(a.ta>0)).map(a=>a.k)))m*=x?1+IS[t][10]:1-IS[t][10];return m},
iEt=k=>IS[k][9]&&{tr:'Fabrikalarının nakliyesi',en:'Fabrikalarının elektriği',mt:'Makine bakımın',hz:'Üretimin',fy:'Satış fiyatın'}[IS[k][9]]+' %'+Math.round(IS[k][10]*100)+('hz fy'.includes(IS[k][9])?' artar':' ucuzlar'),
IYA=1.35,iYf=k=>Math.round(IS[k][1]*1e6*IYA/1e4)*1e4,iYn=k=>S.is.filter(a=>a.k==k).length, // sıfırdan açma bedeli, aynı türden en çok 3
ISN=['Sahibi emekli oluyor','Ortaklar anlaşamadı','Sahibi yurt dışına taşınıyor','Çocukları işi istemedi','Borcu var, acele satıyor','Sahibi başka işe geçiyor','Miras kaldı, bakan yok','Sahibi köyüne dönüyor'],
KUMC='girne.girne-merkez',iLv=a=>1+.5*(a.lv-1),iW=a=>Math.round(IS[a.k][3]*iLv(a)),iWg=a=>iW(a)*wage(C[a.c]),iR=a=>a.own?0:IS[a.k][5]*1e3,iMl=a=>IS[a.k][5]*1e3*100, // dükkânın mülkü: 100 aylık kira

iB=k=>{const[,m,n,w,o,r]=IS[k];return(m*1e6/n/.77+w*38e3+r*1e3)/(1-o)}, // normal hâldeki aylık ciro
IFI=[['Ucuz',.9,90,'Müşteri artar, kâr payı azalır.'],['Normal',1,75,'Dengeli.'],['Pahalı',1.12,50,'Kasa hemen dolar, müşteri zamanla azalır.']],
iQ=a=>iB(a.k)*iLv(a)*a.du*(.4+.8*a.me/100),iCi=a=>a.ta>0?0:iQ(a)*(1+(IFI[a.fi][1]-1)*(1-IS[a.k][4])),iMa=a=>a.ta>0?0:iQ(a)*IS[a.k][4]*(iOz(a)?.85:1),iNet=a=>{const x=iCi(a)-iMa(a)-iWg(a)-iR(a);return x>0?x*(1-vrE(x)-vgIs(a)):x},
iVal=a=>IS[a.k][1]*1e6*(.45+.55*a.du)*(1+.6*(a.lv-1)),iUp=a=>IS[a.k][1]*6e5,iTa=a=>IS[a.k][1]*1e6*Math.max(.02,1.05-a.du)*.5,iSat=a=>(iVal(a)+(a.own?iMl(a):0))*.8,isT=()=>S.is.reduce((s,a)=>s+(iVal(a)+(a.own?iMl(a):0))*.85,0),isF=k=>S.is.find(a=>a.k==k);
const mkI=(k,c,du=1,lv=1)=>({id:S.nid++,k,c,du,lv,me:cl(Math.round(75-(1-du)*60),30,90),fi:1,ta:0,m:{ci:0,gi:0},lm:null,so:0}),kumT=()=>mkI('kumar',KUMC,.95);
const isYer=()=>{const k=Math.random()<.35?'k':'t',l=Object.values(C).filter(x=>x.r==k),yk=S.fs.filter(f=>!C[f.c].yd),il=yk.length&&Math.random()<.4?ilOf(rnd(yk).c):rnd(l).id,i=rnd(ILID[il]),m=mkM(i);return m.length?rnd(m):i};
// fabrika ilanı: kurulu, kadrosu ve biraz malı olan fabrika. Alınınca değerinin altında kalmaz ki al-sat kolay para olmasın
function offF(){const w=Math.max(7e6,value()*.9),c=isYer(),l=[...Array(6)].map(()=>rnd(Object.keys(P).filter(p=>!kilP(p)))).map(p=>[p,setupC(c,p,0)]).filter(x=>x[1]<w).sort((a,b)=>b[1]-a[1]);if(!l.length||C[c].r=='t'&&!S.tr)return null;const p=l[0][0],q=rnd([.88,1,1]),au=Math.random()<.25?1:0,f={...mkF(c,p,0),q,au,w:Math.max(1,Math.round(P[p].w*(.6+Math.random()*.4))),mo:45+Math.round(Math.random()*35)};f.st=stM(f)*(.2+Math.random()*.4);
 return{id:S.nid++,tp:'f',c,p,q,au,w:f.w,mo:f.mo,st:f.st,fy:r5(Math.max(setupC(c,p,0)*(q<1?.75:1)*(1+.12*au)*(.9+Math.random()*.25),inv(f)*1.03)+f.st*.5),nd:rnd(ISN),t:6+Math.floor(Math.random()*8)}}
const r5=x=>Math.ceil(x/5e4)*5e4;
function offI(){const w=Math.max(4e6,value()*.9),l=Object.keys(IS).filter(k=>k!='kumar'&&IS[k][1]*1e6<w&&!kilI(k)&&!S.io.some(o=>o.k==k)),k=rnd(l.length?l:['berber']),ye=IS[k][7]?1.2:1,c=isYer(),du=.55+Math.random()*.45,a=mkI(k,c,du,Math.random()<.15?2:1),i=Math.floor(Math.random()*ISN.length);return{...a,tp:'i',fy:r5(iVal(a)*ye*(i==4?.88:.96+Math.random()*.2)),nd:ISN[i],t:6+Math.floor(Math.random()*8)}}
// ilanlar oyuncu ekranı bir kere açınca başlar
function isOff(){if(!S.vis.isl)return;S.io=S.io.filter(o=>--o.t>0);const n=t=>S.io.filter(o=>o.tp==t).length;for(let i=0;i<4&&n('i')<4&&(!n('i')||Math.random()<.3);i++)S.io.push(offI());if(n('f')<2&&Math.random()<(n('f')?.12:.4)){const o=offF();if(o)S.io.push(o)}}
const isIlk=()=>{if(S.tut)return;S.vis.isl=1;if(S.io.length)return;for(let i=0;i<3;i++)S.io.push(offI());const o=offF();if(o)S.io.push(o)};
// devral: fabrika ilanı gerçek fabrikaya döner
function isAl(o){if(o.tp=='f'){const f=Object.assign(mkF(o.c,o.p,0),{id:S.nid++,q:o.q,au:o.au,w:o.w,mo:o.mo,st:o.st,ma:S.d,b:null,paid:o.fy});S.fs.push(f);S.io=S.io.filter(x=>x!=o);return f}const a={...o};for(const k of['tp','fy','nd','t','ng'])delete a[k];S.is.push(a);S.io=S.io.filter(x=>x!=o);return a}
/* kiralık yerler: fabrika binası, hammadde arazisi, dükkân. İstenen fiyata alınır ya da sahibine teklif verilir.
 o.tf={m:sahibinin inebileceği en düşük oran, n:kaç teklif verildi, c:anlaşılan ya da istediği oran, e:o fiyatın son günü, w:konuşmadığı süre} */
const KSH=('Hacı Rıza|Nermin Hanım|Emekli Albay Suat|Avukat Selin|Kasap Orhan|Dr. Metin|Hasibe Teyze|Mimar Cenk|Eczacı Fulya|Muhtar İsmet|Kaptan Yaşar|Öğretmen Gülay').split('|'),kSah=o=>KSH[(o.id*7+3)%KSH.length];
const kFb=f=>[f,...bnL(f)],kFia=f=>kFb(f).reduce((a,g)=>a+(g.own?0:lot(g)),0)*C[f.c].rent*KD*Math.max(bx(f.c),f.km||1)*(1-KRI);
const kirL=()=>[...S.fs.filter(f=>!f.ana&&!f.b&&kFia(f)>0).map(f=>({k:'f'+f.id,t:'f',o:f,r:kFb(f).reduce((a,g)=>a+rentM(g),0),a:kFia(f)})),...S.rw.filter(a=>!a.own).map(a=>({k:'h'+a.id,t:'h',o:a,r:rLs(a),a:rDn(a.p,a.n)*rDP(a.c)*Math.max(1,(a.km||1)/bx(a.c))*(1-KRI)})),...S.is.filter(a=>!a.own).map(a=>({k:'i'+a.id,t:'i',o:a,r:iR(a),a:iMl(a)*bx(a.c)*(1-KRI)}))];
const kTf=o=>{const x=o.tf;return x?{...x,c:x.c&&S.d<=x.e?x.c:0,w:x.w>S.d?x.w:0}:{n:0,c:0,w:0}};
// teklif: x istenen fiyata oranı. 1 kabul, 2 karşı teklif, 0 ret. Üç tekliften sonra 10 gün konuşmaz
function kTek(o,x){const r=v=>Math.round(v*100)/100;if(!o.tf||o.tf.w&&S.d>=o.tf.w)o.tf={m:r(.8+Math.random()*.13),n:0,c:0,e:0,w:0};const q=o.tf;if(q.w)return-1;if(q.c&&S.d>q.e)q.c=0;q.n++;let z=0;
 if(x>=q.m-1e-9){q.c=x;z=1}else if(x>=q.m-.11){const y=Math.max(q.m,r((q.m+(q.c||1))/2));q.c=y;z=2}if(z)q.e=S.d+7;if(z!=1&&q.n>=3)q.w=S.d+10;return z}
function kAl(z,v,not){if(!pay(v,'arsa',not))return 0;if(z.t=='f')yat(z.o,v);for(const g of z.t=='f'?kFb(z.o):[z.o])g.own=1;delete z.o.tf;return 1}
const iAd=a=>IS[a.k][0]+', '+C[a.c].ad;
function isDay(){for(const a of S.is){const n=iAd(a);owe('imaas',iWg(a)/30,n+', '+iW(a)+' çalışan');owe('ikira',iR(a)/30,n);a.m.gi+=(iWg(a)+iR(a))/30;
  if(a.ta>0){if(--a.ta<=0){a.du=1;a.me=Math.max(a.me,75);say(IS[a.k][0]+' tadilatı bitti')}continue}
  let r=.75+Math.random()*.5;if(a.k=='kumar'){r=.4+Math.random()*1.56;if(Math.random()<.05){const x=iCi(a)/30*(1.5+Math.random()*3);cg('isg',-x,n+', büyük kazanan çıktı');a.m.gi+=x;say('Kumarhanede bir müşteri '+tl(x)+' kazandı')}}
  const x=iCi(a)/30*r,y=iMa(a)/30*r;cg('isl',x,n);owe('ism',y,n);a.m.ci+=x;a.m.gi+=y;a.so=x;S.all+=x;
  a.me=cl(a.me+(IFI[a.fi][2]-(1-a.du)*50-a.me)/20+gs()*.8,5,100);a.du=Math.max(.5,a.du-.0008)}isOff()}
function isMonth(tot,vp){let z=0;for(const a of S.is){const x=a.m.ci-a.m.gi,v=vp(a);a.lm=x-v;z+=x;a.m={ci:0,gi:0}}tot.net+=z;tot.isl=S.is.length?z:0}
/* kumarhane oyunları: yalnız oyun parası. Uzun vadede kasa kazanır: rulet %2,7, slot %9,6, 21 yaklaşık %3 */
const KU=[1e3,5e3,25e3,1e5,5e5],kuB=()=>{if(S.ku?.d!=S.d)S.ku={d:S.d,c:Math.max(0,S.cash),z:0,n:0,bj:S.ku?.bj||null,s:S.ku?.s};return S.ku},kuX=()=>Math.max(1e3,S.cash*.05),
 kuDur=()=>{const k=kuB();return k.z<=-k.c*.1&&k.c>0?'Bugünlük bu kadar. Kasanın onda birini kaybettin, yarın yine gel.':k.n>=60?'Bugün 60 el oynadın, yarın yine gel.':''},
 kuOk=b=>KU.includes(b)&&b<=kuX()&&b<=S.cash&&!kuDur(),
 kuY=(b,w,ad)=>{const k=kuB();k.z+=w;if(w>0)cg('kug',w,ad)},kuV=(b,ad)=>{const k=kuB();k.z-=b;k.n++;cg('ku',-b,ad)},
 RKR=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36],RUT={k:['Kırmızı',2,n=>RKR.includes(n)],s:['Siyah',2,n=>n>0&&!RKR.includes(n)],t:['Tek',2,n=>n%2==1],c:['Çift',2,n=>n>0&&n%2==0],y:['Yeşil, sıfır',36,n=>n==0]};
function rulet(b,t){if(!kuOk(b)||!RUT[t])return null;kuV(b,'Rulet');const n=Math.floor(Math.random()*37),w=RUT[t][2](n)?b*RUT[t][1]:0;kuY(b,w,'Rulet');return S.ku.s={o:'rulet',n,w,b,t}}
const SLO=[['gazoz',5,4],['lokum',4,10],['baklava',3,20],['oto',2,40],['iha',1,300]],sloC=()=>{let r=Math.random()*15;for(const s of SLO)if((r-=s[1])<0)return s[0];return'gazoz'},sloW=x=>x[0]==x[1]&&x[1]==x[2]?SLO.find(s=>s[0]==x[0])[2]:x.filter(y=>y=='gazoz').length==2?1:0;
function slot_(b){if(!kuOk(b))return null;kuV(b,'Slot makinesi');const x=[sloC(),sloC(),sloC()],w=b*sloW(x);kuY(b,w,'Slot makinesi');return S.ku.s={o:'slot',x,w,b}}
// 21: kart 1-13, takım 0-3. Bahis baştan düşer, yarım kalan el kayıtta durur
const krt=()=>[1+Math.floor(Math.random()*13),Math.floor(Math.random()*4)],bjP=l=>{let t=0,a=0;for(const[n]of l){t+=Math.min(10,n);if(n==1)a=1}return a&&t<12?t+10:t},bjN=l=>l.length==2&&bjP(l)==21;
function bjBas(b){if(S.ku?.bj&&!S.ku.bj.son||!kuOk(b))return 0;kuV(b,'21 masası');S.ku.bj={b,p:[krt(),krt()],k:[krt(),krt()],son:''};if(bjN(S.ku.bj.p)||bjN(S.ku.bj.k))bjBit();return 1}
function bjBit(){const x=kuB().bj;if(!x||x.son)return;if(bjP(x.p)<=21&&!bjN(x.p)&&!bjN(x.k))while(bjP(x.k)<17)x.k.push(krt());const p=bjP(x.p),k=bjP(x.k),w=p>21?0:bjN(x.p)?bjN(x.k)?1:2.5:bjN(x.k)?0:k>21||p>k?2:p==k?1:0;x.w=w*x.b;x.son=p>21?'21’i geçtin':w==2.5?'21! Bir buçuk kat kazandın':w==2?k>21?'Krupiye 21’i geçti, kazandın':'Kazandın':w==1?'Berabere, bahsin geri':'Krupiye kazandı';kuY(x.b,x.w,'21 masası')}
const bjCek=()=>{const x=S.ku?.bj;if(!x||x.son)return;kuB();x.p.push(krt());if(bjP(x.p)>=21)bjBit()};
/* ---------- gün ---------- */
const rnd=a=>a[Math.floor(Math.random()*a.length)],cl=(x,a,b)=>Math.max(a,Math.min(b,x)),gs=()=>Math.random()+Math.random()+Math.random()-1.5;
/* ---------- depo ve işler: kendiliğinden satış yok, oyuncu iş seçer, mal depodan çıkar, para sonra gelir ---------- */
/* bandı satışa kapatma, f.kp: 1 kendiliğinden satış yok, bandın sözleşmeleri sürer; 2 sözleşmelerine de kendiliğinden mal gitmez.
   Yalnız o bandın malı ayrılır: fabrikadaki f.st ve depoya taşınan S.sa[bant]. Aynı ürünü yapan öbür bantlar satmaya devam eder.
   Oyuncunun kendi bastığı satış ve aldığı iş önce açık malı, yetmezse kapalı malı kullanır */
const dSt=p=>okD().reduce((a,d)=>a+(d.st[p]||0),0),kpL=(p,i)=>S.fs.filter(f=>f.kp&&f.p==p&&f.id!=i),
 kpE=(p,i)=>{const e=S.se?.[p];return e&&!(i&&e[1]==1)?Math.min(dSt(p),e[0]):0}, // 13.1'den kalan, hangi banttan geldiği bilinmeyen kapalı mal: S.se[ürün]=[miktar, 1 sözleşmeye gider | 2 gitmez]
 kpD=(p,i)=>S.sa?Math.min(dSt(p),kpL(p,i).reduce((a,f)=>a+(S.sa[f.id]||0),0)+kpE(p,i)):kpE(p,i), // depodaki kapalı mal
 avA=(p,i)=>{const l=ofP(p);if(!i&&l.length&&l.every(f=>f.kp))return 0;const k=kpL(p,i),z=kpD(p,i);return k.length||z?Math.max(0,stk(p)-z-k.reduce((a,f)=>a+(f.b?0:f.st),0)):stk(p)}; // kendiliğinden satılabilecek mal, i: sözleşmenin bandı
// kapalı mal defteri: bant açılınca ya da kapanınca silinir, depodaki maldan çok olamaz
function saDay(){const t={},sa=S.sa||{},se=S.se||{};for(const i in sa){const f=fO(i);if(!f?.kp||!(sa[i]>1e-6))delete sa[i];else t[f.p]=(t[f.p]||0)+sa[i]}
 for(const p in se)if(!(se[p][0]>1e-6)||!S.fs.some(f=>f.p==p&&f.kp))delete se[p];else t[p]=(t[p]||0)+se[p][0]; // bütün bantlar açılınca havuz da açılır
 for(const p in t){const h=dSt(p);if(t[p]>h){const k=h/t[p];for(const i in sa)if(fO(i).p==p&&!((sa[i]*=k)>1e-6))delete sa[i];if(se[p]&&!((se[p][0]*=k)>1e-6))delete se[p]}}
 if(!Object.keys(sa).length)delete S.sa;if(!Object.keys(se).length)delete S.se}
const uv=p=>P[p].up*.6,ofP=p=>open_().filter(f=>f.p==p),nowT=()=>S.d+S.fr;
const locs=p=>[...ofP(p).map(f=>({o:f,k:'st',c:f.c,f})),...okD().filter(d=>d.st[p]>0).map(d=>({o:d.st,k:p,c:d.c,d}))];
const stk=p=>locs(p).reduce((a,l)=>a+l.o[l.k],0),prods=()=>[...new Set([...open_().map(f=>f.p),...S.ds.flatMap(d=>Object.keys(d.st).filter(p=>d.st[p]>1))])];
const capP=p=>ofP(p).reduce((a,f)=>a+stM(f),0)+okD().reduce((a,d)=>a+(dCap(d)-dUse(d))*pv(p)+(d.st[p]||0),0);
const rep=p=>ofP(p)[0]||{...mkF(locs(p)[0]?.c||S.fs[0]?.c||MIR,p,0),w:1};
const jobTr=o=>{if(o.kp)return 0;const l=locs(o.p);return l.length?o.q*Math.min(...l.map(x=>trP({p:o.p,c:x.c},o.mk,0))):0},jobTl=o=>o.v*(o.cur=='try'?1:S.kr[o.cur]);
const mcost=p=>{const l=ofP(p);return l.length?l.reduce((a,f)=>a+rawP(f)+P[p].en*bufM('en'),0)/l.length:rawM(p)+P[p].en},jobNet=o=>jobTl(o)-jobTr(o)-o.q*mcost(o.p);
// yurt içi işe kendi aracın gidebilir: yalnız yakıt gider
const ownV=o=>!o.kp&&MK[o.mk][1]=='try'&&locs(o.p).some(l=>C[l.c].r==o.mk)?freeV().reverse().find(v=>VH[v.k][1]>=pal(o.p,o.q)):null;
const jobDy=o=>{const oth=S.os.reduce((a,x)=>a+(x!=o&&x.on&&!x.ok&&x.p==o.p?x.q-x.got:0),0),w=ofP(o.p).reduce((a,f)=>a+(f.why?0:capM(f)*(1-tasSh(f))),0)/30-S.deals.reduce((a,d)=>a+(d.oto&&d.k!='m'&&fO(d.f)?.p==o.p&&dlW(d)>1?d.v/30:0),0);return(o.q-o.got-stk(o.p)+(o.on?0:oth))/Math.max(1e-9,w)};
const jobDays=o=>(o.kp?.2:MK[o.mk][6])+o.tm;
// depodan mal alır: yolu ucuz fabrikadan başlar
// i: kendiliğinden teslim yapan sözleşmenin bandı, başka bantların kapalı malına dokunmaz
function pull(p,mk,q,kp,i){const l=locs(p).sort((a,b)=>kp&&(b.d?.id==kp)-(a.d?.id==kp)||trP({p,c:a.c},mk,0)-trP({p,c:b.c},mk,0)),out=[],al=(x,n)=>{const t=Math.max(0,Math.min(x.o[x.k],n));if(t>0){x.o[x.k]-=t;q-=t;const y=out.find(o=>o[0]==x);if(y)y[1]+=t;else out.push([x,t])}return t};
 if(kpL(p).length){const H=dSt(p),A=H-kpD(p);let B=H-kpD(p,i),D=0;for(const x of l){if(q<=1e-6)break;if(x.f?.kp&&x.f.id!=i)continue;if(x.d){const t=al(x,Math.min(q,B));B-=t;D+=t}else al(x,q)}if(D&&i){const y=Math.min(D,S.sa?.[i]||0);if(y)S.sa[i]-=y;if(S.se?.[p]&&D-y>A)S.se[p][0]=Math.max(0,S.se[p][0]-(D-y-A))}if(i)return out}
 for(const x of l){if(q<=1e-6)break;al(x,q)}saDay();return out}
function fill(o){for(const[x,t]of pull(o.p,o.mk,o.q-o.got,o.kp)){o.got+=t;o.src=o.src||{};if(x.d?.t=='tas')o.ps=(o.ps||0)+t;const f=x.f||ofP(o.p)[0];if(f){o.src[f.id]=(o.src[f.id]||0)+t;f.td.sold=(f.td.sold||0)+t}}
 if(o.got>=o.q*.999){const v=o.own?ownV(o):null,T=jobTl(o),tr=jobTr(o)*(v?.35:1),ps=T*(o.ps||0)/o.q*tsh();cg('nak',-tr,o.who+', '+amt(o.p,o.q)+' '+pAd(o.p)+(v?', kendi aracın':''));cg('depo',-ps,o.who+' satışı');if(v)v.b=nowT()+MK[o.mk][6]*1.5;for(const i in o.src||{}){const f=fO(i),s=o.src[i]/o.q;if(f){add(f,'sale',T*s);add(f,'tr',(tr+ps)*s);f.td.sale=(f.td.sale||0)+T*s;f.td.cost=(f.td.cost||0)+(tr+ps)*s}}
  S.all+=T;S.job++;if(o.cur!='try')S.xp=[...(S.xp||[]).filter(x=>x[0]>S.d-90),[S.d,T]];o.ok=1;const n=nowT();S.sh.push({p:o.p,q:o.q,who:o.who,mk:o.mk,cur:o.cur,v:o.v,s:n,go:n+(o.kp?.1:MK[o.mk][6]),d:n+jobDays(o),vh:v?1:0,mu:o.mu});say(o.who+(o.kp?' malı depodan aldı':' malı yola çıktı')+(ps>1?', depocu payı '+tl(ps):''));return 1}}
function takeJob(o,own){o.on=1;o.own=own?1:0;o.t=o.due;o.bit=nowT()+o.due;fill(o);S.os=S.os.filter(x=>!x.ok)}
const topL=(p,x)=>{const l=locs(p),T=stk(p),kap=y=>y.f?y.f.kp?1:0:kpD(p)/(dSt(p)||1),a=l.reduce((s,y)=>s+y.o[y.k]*(1-kap(y)),0),b=T-a,n=T*x,g=a>0?Math.min(1,n/a):0,h=b>1e-9?Math.min(1,Math.max(0,n-a)/b):0;return l.map(y=>[y,y.o[y.k]*((1-kap(y))*g+kap(y)*h)])}, // önce satışa açık mal, yetmezse kapalı
 topV=(p,x=1)=>.8*topL(p,x).reduce((a,[l,t])=>a+t*priceF(rep(p),C[l.c].r),0); // toptancı hemen alır, ucuza alır
function toptan(p,x){let v=0;const f=ofP(p)[0];for(const[l,t]of topL(p,x)){const w=t*priceF(rep(p),C[l.c].r)*.8;l.o[l.k]-=t;v+=w;if(f)f.td.sold=(f.td.sold||0)+t}if(f){add(f,'sale',v);f.td.sale=(f.td.sale||0)+v}saDay();cg('sat',v,'Toptancı, '+pAd(p));S.all+=v;return v}
/* ---------- alıcılar: ad ve alma sebebi parçalardan kurulur, son görülenler tekrar gelmez ----------
 her satır: tür;sebep;aylar;meslekler. Tür: A aile (yalnız küçük iş), E esnaf, F şirket, K kurum. Aylar 1-12, boşsa her zaman; R ramazan öncesi, B bayram öncesi */
const L_=s=>s.split('|'),
AKI=L_('Hüseyin|Nermin|Bahar|Salih|Orhan|Zehra|Mustafa|Ayşe|Kadir|Gülsüm|Ramazan|Hatice|Cemal|Sevim|İsmail|Fadime|Yusuf|Nurten|Halil|Emine|Recep|Şerife|Osman|Hacer|Selim|Derya|Kemal|Aysel|Tarık|Murat|Veli|Songül|Bekir|Filiz|Dursun|Meryem|Rıza|Tülay|Şaban|Gönül|Erol|Nazlı|Hamdi|Elif|Cevdet|Melahat|İlyas|Sultan|Necati|Pervin|Turgut|Yeter|Ferhat|Zeliha|Sadık|Leyla|Nuri|Döne|Hakan|Safiye'),
ASO=L_('Yılmaz|Kaya|Demir|Çelik|Şahin|Yıldız|Aydın|Öztürk|Arslan|Doğan|Kılıç|Aslan|Çetin|Kara|Koç|Kurt|Özkan|Şimşek|Polat|Korkmaz|Erdoğdu|Aktaş|Güneş|Bozkurt|Tekin|Uysal|Sarı|Karaca|Tunç|Avcı|Toprak|Gündüz|Bulut|Ateş|Keskin|Duman|Işık|Turan|Yavuz|Çakır'),
AFI=L_('Üç Kuzen|Çınaraltı|Taşköprü|Sarıkaya|Gökçedere|Karaçam|Mavi Köşe|Dört Mevsim|Akpınar|Demirhan|Beş Kardeş|Kuzey Kapı|Gümüşsu|Çarşıbaşı|Yeni Ufuk|Karlıdağ|Tepebağ|Alaca|Bağarası|İpekyolu|Kırkpınar|Ulu Çınar|Sahil Yolu|Kocatepe|Asma Köprü|Yedi Tepe|Koruluk|Harmanyeri|Güney Işığı|Ortapazar|Söğütlü|Turna|Ihlamur|Kırlangıç|Zümrüt|Ardıç|Kardelen|Çobanyıldızı|Rüzgârlı|Defne'),
AFK=L_('Yeşilada|Kıyı|Liman|Beşparmak|Karpaz|Mesarya|Harup|Zeytinlik|Ada Işığı|Caretta|Surlariçi|Mavi Ada|Gonca|Alasya|Portakal Bahçesi|Kuzey Sahil'),
AYE=L_('Çamlı|Pınarlı|Kavaklı|Yeşilyazı|Taşlıca|Dereköy|Bağlıca|Güneyce|Karapınar|Elmalık|Gölbaşı|Yaylacık|Ortaköy|Çayırlı|Kızılağaç|Akçakaya'),
AFS={g:L_('Market|Toptan|Gıda|Dağıtım|Pazarlama|Mağazaları|Kuruyemiş|Lokantaları|Otelleri|Ticaret|Yemek Şirketi|Catering'),m:L_('İnşaat|Yapı|Ticaret|Sanayi|Mimarlık|Yapı Market|Taahhüt|Tedarik'),e:L_('Mağazacılık|Ev ve Yaşam|Ticaret|Dağıtım|Bayilik|Çarşısı|Pazarlama|Outlet'),a:L_('Filo|Otomotiv|Teknoloji|Bayilik|Ticaret|Holding|Dağıtım|Kiralama'),s:L_('Savunma|Güvenlik|Havacılık|Teknoloji|Makine|Sistemleri'),d:L_('Holding|Sanayi|Sistemleri|Grubu|Teknoloji|Yatırım|Filo|Dağıtım'),y:L_('Yedek Parça|Oto Servis|Teknik Servis|Sanayi|Makine|Otomotiv|Elektronik|Dağıtım')},
AES={g:L_('Bakkal|Marketçi|Lokantacı|Pazarcı|Büfeci|Toptancı|Kantinci|Otelci|Şarküterici|Kahveci|Aşçı|Pansiyoncu'),m:L_('Müteahhit|Nalbur|Usta|Kalfa|Mimar|Dekoratör|Hırdavatçı|Yapı malzemecisi'),e:L_('Mağazacı|Çeyizci|Esnaf|Pansiyoncu|Otelci|Pazarcı|Dekoratör|Spotçu'),a:L_('Galerici|Bayi|Çiftçi|Kiralamacı|İş insanı|Mühendis'),s:L_('Mühendis|İhale yöneticisi|Tasarımcı'),d:L_('Mühendis|İhale yöneticisi|İthalatçı|Bayi|İş insanı'),y:L_('Usta|Tamirci|Yedek parçacı|Kaportacı|Elektrikçi|Servisçi|Tornacı|Makinist')},
AKU={g:L_('Belediyesi|Muhtarlığı|Okul Aile Birliği|Öğrenci Yurdu|Spor Kulübü|Yardımlaşma Derneği|Huzurevi|Aşevi|Kreşi|Kooperatifi|Halk Eğitim Merkezi|Hastanesi|Avcılar Kulübü|Köy Kahvesi'),m:L_('Belediyesi|Kooperatifi|Sanayi Sitesi|Sulama Birliği|Okulu|Cami Derneği|Hastanesi|Kültür Evi'),e:L_('Belediyesi|Okulu|Öğrenci Yurdu|Spor Kulübü|Huzurevi|Kültür Evi|Cami Derneği|Kooperatifi'),a:L_('Belediyesi|Ziraat Odası|Kooperatifi|Orman İşletmesi|Üniversitesi|Arama Kurtarma Derneği|Sulama Birliği'),s:L_('Arama Kurtarma Derneği|Üniversitesi|Orman İşletmesi|Teknoloji Merkezi|Havacılık Kulübü'),d:L_('Belediyesi|Üniversitesi|Teknoloji Merkezi|Hastanesi|Liman İşletmesi|Kooperatifi'),y:L_('Belediyesi|Sanayi Sitesi|Meslek Lisesi|Kooperatifi|Üniversitesi|Sulama Birliği')},
// ikramlık ve mutfaklık yiyecek ayrı konuşur
AIK='gazoz suyu cay cips lokum cikolata baklava dondurma kayisi',
ANE={
ik:`A;Kızının düğününde dağıtacak|A;Oğlunun düğününde ikram edecek|A;Kına gecesi var|A;Nişan töreni var|A;Sünnet düğünü yapıyor|A;Oğlunu askere uğurluyor|A;Bebek mevlidi okutuyor|A;Kızının mezuniyetini kutluyor|A;Hacdan dönen dedesini karşılıyor|A;Kız isteme günü yaklaşıyor|A;Yeni eve taşındı, konu komşuyu çağırdı|A;Doğum günü sürprizi hazırlıyor|A;Sülalece pikniğe gidiyorlar;5,6,7,8,9|A;Ellinci evlilik yılını kutluyor|A;Torunu oldu, mahalleye dağıtacak|A;Üniversiteyi kazandı, ziyafet veriyor;8,9
K;Bahar şenliği düzenliyor;4,5|K;Pehlivan güreşlerine hazırlanıyor;6,7|K;Çocuk bayramı kutlaması var;4|K;Halı saha turnuvası düzenliyor|K;Kermes yapacak|K;Köy hayrı düzenliyor|K;Açık hava sineması kuruyor;6,7,8|K;Festivalde stant açıyor;5,6,7,8,9|K;Şampiyonluğu kutluyor;5,6|K;Yağlı direk yarışına hazırlanıyor;7,8|K;Yıl sonu gösterisi var;5,6|K;Cumhuriyet Bayramı töreni var;10|K;İmece günü yapıyorlar|K;Satranç turnuvası düzenliyor
E;Rafı boşaldı|E;Yeni dükkân açıyor|E;Mahalle derbisine hazırlanıyor;8,9,10,11,3,4,5|E;Müşterisi hep bunu soruyor|E;Yaz sezonuna hazırlanıyor;4,5,6|E;Vitrini yeniliyor|E;Komşu dükkânla iddiaya girdi, daha çok satacak|E;Hafta sonu pazarına çıkacak|E;Veresiye defterini kapattı, stok yapıyor|E;Kahvehanede okey turnuvası var|E;Yılbaşı sepeti hazırlıyor;12|E;Bayram şekerliğini dolduracak;B
F;Yeni şubesini açıyor|F;Personel pikniği düzenliyor;5,6,7,8|F;Çalışanlarına hediye kolisi yapıyor|F;İndirim haftasına hazırlanıyor|F;Fuarda ikram edecek|F;Deposunu dolduruyor|F;Yılbaşı kolisi hazırlıyor;12|F;Otel açık büfesine koyacak|F;Otobüs yolcularına ikram edecek|F;Dizi setine götürecek|F;Konser alanında satacak;5,6,7,8,9|F;Tatil köyü sezonu açıyor;4,5|F;Bayram kolisi hazırlıyor;B`,
mu:`A;Düğün yemeği verecek|A;Asker yemeği verecek|A;Mevlit yemeği verecek|A;Kışlık erzak alıyor;8,9,10|A;Gurbetteki çocuklarına yollayacak|A;Köydeki akrabalarına götürecek|A;Kızının evini düzüyor|A;İftar sofrası kuracak;R|A;Sülale buluşması var|A;Sünnet yemeği verecek|A;Temel atma yemeği verecek
K;Aşure günü yapıyor|K;Toplu iftar verecek;R|K;İhtiyaç sahiplerine koli dağıtacak|K;Öğle yemeği çıkarıyor|K;Yemek yarışması düzenliyor|K;Yöresel lezzet günleri var|K;Okullar açılıyor, mutfağı dolduruyor;9|K;Toplu düğün yemeği verecek;6,7,8,9|K;Köy hayrı düzenliyor|K;Aşçılık kursu açıyor|K;Kermeste satacak
E;Rafı boşaldı|E;Yeni lokanta açıyor|E;Menüsünü yeniliyor|E;Serpme kahvaltıya başlıyor|E;Ramazan için stok yapıyor;R|E;Turist kafilesi bekliyor;5,6,7,8,9|E;Müşterisi hep bunu soruyor|E;Ev yemekleri dükkânı açıyor|E;Semt pazarına tezgâh kuracak|E;Televizyona çıktı, dükkân doldu taştı|E;Paket servise başlıyor
F;Yeni şubesini açıyor|F;Fabrikalara yemek dağıtıyor|F;Ramazan kolisi hazırlıyor;R|F;Şantiye yemekhanesi kuruyor|F;Yemekli tren seferine alacak|F;Deposunu dolduruyor|F;Kampanyaya hazırlanıyor|F;Hediyelik koli yapıyor|F;Otel sezonu açılıyor;4,5|F;Gemi mutfağına alacak|F;Personel erzağı dağıtacak`,
ambalaj:`E;Köy ürünlerini kargolayacak|E;İnternetten satışa başladı|E;Bayram paketleri hazırlıyor;B|K;Kitap toplayıp köy okuluna yollayacak|K;Yardım kolisi yapacak|K;Elma hasadına başlıyor;9,10|F;Kargo sezonuna hazırlanıyor;11,12|F;Ofisini taşıyor|F;Yeni ürün çıkarıyor|F;Evden eve taşımacılık yapıyor|F;İndirim günlerine hazırlanıyor;11|E;Pastane kutusu bastıracak`,
cam:`E;Ev yapımı limonata satacak;4,5,6,7|E;Zeytinyağını şişeleyecek;10,11,12|E;Şerbet dolduracak|E;Kolonya üretiyor|F;Maden suyu dolduracak|F;Yeni içecek çıkarıyor|F;Sirke üretiyor|F;Parfüm deniyor|K;Üzüm hasadı bitti, pekmez dolduracak;9,10|K;Gül suyu üretiyor;5,6|K;Köy sütünü şişeleyecek|F;Butik otele su şişesi yaptırıyor`,
kumas:`A;Çeyiz hazırlıyor|A;Düğün kıyafetlerini diktiriyor|E;Perde dikecek|E;Gelinlik atölyesi açtı|E;Koltuk kaplayacak|E;Okul forması dikiyor;7,8,9|E;Bindallı dikiyor|K;Halk oyunları kıyafeti diktiriyor|K;Tiyatro kostümü diktiriyor|K;Dikiş kursu açıyor|F;Otel nevresimi diktiriyor|F;Yeni koleksiyon hazırlıyor|F;Tekne tentesi yapıyor;3,4,5|F;Personel kıyafeti diktiriyor`,
seramik:`A;Banyosunu yeniliyor|A;Köy evini yaptırıyor;4,5,6,7,8|A;Yeni evliler için daire hazırlıyor|E;Dükkânını yeniliyor|E;Hamam tadilatı yapıyor|E;Lokanta mutfağı kuruyor|K;Yüzme havuzu yapıyor|K;Okul tuvaletlerini yeniliyor;6,7,8|K;Çeşme yaptırıyor|F;Yeni siteyi döşeyecek|F;Oteli yeniliyor;11,12,1,2,3|F;Alışveriş merkezi yapıyor|F;Metro durağı kaplıyor`,
mermer:`A;Mutfak tezgâhı yaptırıyor|A;Bahçesine şömine yaptırıyor|E;Merdiven yapacak|E;Kasap tezgâhı yeniliyor|E;Heykel atölyesi kurdu|K;Cami avlusunu döşüyor|K;Meydanı yeniliyor|K;Tarihi çeşmeyi onarıyor|F;Otel lobisi yapıyor|F;Villa projesine alacak|F;Plaza girişini kaplıyor|F;Hamam yapıyor`,
celik:`E;Sera iskeleti kuruyor|E;Çardak yapıyor;3,4,5|K;Köye su hattı çekiyor|K;Sulama hattını yeniliyor;2,3,4|K;Tribün yapıyor|K;Yaya köprüsü kuruyor|F;Fabrika çatısı yapıyor|F;Doğal gaz hattı döşüyor|F;Rüzgâr türbini kuruyor|F;Liman iskelesi yapıyor|F;Deprem güçlendirmesi yapıyor|F;Stadyum inşa ediyor`,
tisort:`A;Aile buluşmasına aynı tişörtü bastırıyor|A;Bekârlığa veda var|A;Asker uğurlamasında giyecekler|E;Tezgâhını yeniliyor|E;Turistlere satacak;5,6,7,8,9|E;Baskı dükkânı açtı|K;Koşu yarışı düzenliyor|K;Yaz okulu açıyor;5,6,7|K;Mezuniyet tişörtü bastıracak;5,6|K;Futbol turnuvası düzenliyor|K;Fidan dikme günü var;3,4,11|F;Personel kıyafeti yaptırıyor|F;Konser ekibini giydiriyor|F;Yaz indirimine hazırlanıyor;5,6,7|F;Yeni markasını tanıtıyor`,
ayakkabi:`A;Çocuklara okul ayakkabısı alıyor;8,9|A;Bayramlık alıyor;B|A;Düğün için sülaleyi giydiriyor|E;Vitrini yeniliyor|E;Okul sezonuna hazırlanıyor;8,9|E;Kışlıkları diziyor;10,11|K;Öğrencilere dağıtacak|K;Halk oyunları ekibini giydiriyor|K;Yürüyüş kulübü kurdu|F;İşçilerine iş ayakkabısı alıyor|F;Garson ayakkabısı alıyor|F;Sezon sonu indirimi yapacak;1,2,7,8|F;Yeni şubesini açıyor`,
hali:`A;Kızının çeyizini düzüyor|A;Yeni eve taşınıyor|A;Dede evini yeniliyor|E;Bayram öncesi vitrin yapıyor;B|E;Kilim müzesi açtı|E;Pansiyonunu yeniliyor;3,4,5|K;Cami halısını yeniliyor|K;Kütüphanesine serecek|K;Köy odasını döşüyor|F;Otel koridorlarını kaplıyor|F;Düğün salonu açıyor|F;Fuar standına serecek|F;Tiyatro salonunu yeniliyor`,
koltuk:`A;Kızına çeyiz alıyor|A;Yeni evli çifte hediye edecek|A;Salonunu yeniliyor|E;Kafe açıyor|E;Berber dükkânını yeniliyor|E;Diş kliniği açtı|K;Bekleme salonunu yeniliyor|K;Köy odasını döşüyor|K;Dinlenme odası yapıyor|F;Oteli yeniliyor|F;Örnek daireyi döşüyor|F;Dizi seti kuruyor|F;Yeni mağazasını açıyor`,
scooter:`A;Karne hediyesi alıyor;1,6|A;İşe trafiksiz gidecek|E;Kiralama işine giriyor|E;Paket servise başlıyor|K;Kampüste kullanacak|K;Zabıta ekibine alıyor|K;Sahil yolunda kiralayacak;4,5,6|F;Kurye ekibini büyütüyor|F;Fabrika içinde kullanacak|F;Turistlere kiralayacak;4,5,6|F;Çekilişte hediye verecek|F;Güvenlik ekibine alıyor`,
beyaz:`A;Kızına çeyiz alıyor|A;Yazlığını düzüyor;4,5,6|A;Yeni evli çifte hediye edecek|A;Eskisi düğünden hemen önce bozuldu|E;Pansiyonunu yeniliyor;3,4,5|E;Dondurmacı açıyor;4,5,6|E;Balıkçı dükkânı açtı|K;Öğrenci odalarına koyacak;8,9|K;Aşı dolabı olarak kullanacak|K;İhtiyaç sahibine verecek|F;Yeni sitede her daireye koyacak|F;Otel odalarına alıyor|F;Evlilik paketi kampanyası yapıyor;4,5,6,7,8|F;Yeni şubesini açıyor`,
tel:`A;Karne hediyesi alıyor;1,6|A;Annesine sürpriz yapacak|A;Nişan hediyesi alıyor|E;Dükkân açıyor|E;Vitrini yeniliyor|K;Başarılı öğrencilere verecek;5,6|K;Saha ekibine dağıtacak|K;Uzaktan eğitim için alıyor|F;Kurye ekibine alıyor|F;Çalışanlarına prim yerine veriyor|F;Çekilişte hediye verecek|F;Yılbaşı kampanyası yapıyor;12|F;Satış ekibini yeniliyor`,
traktor:`A;Dededen kalan tarlayı ekecek|A;Oğluna düğün hediyesi alıyor|A;Köyüne geri dönüyor|E;Hasada yetişmesi lazım;5,6,7|E;Eskisi tarlada kaldı|E;Pancar sezonuna hazırlanıyor;8,9|K;Üyelerine ortak alıyor|K;Yol kenarlarını temizleyecek|K;Uygulama bahçesinde kullanacak|F;Zeytinlik satın aldı|F;Tarla kiralama işine giriyor|F;Tarım fuarında sergileyecek`,
iha:`K;Orman yangınlarını izleyecek;4,5,6,7|K;Arama kurtarmada kullanacak|K;Tarım arazisini haritalayacak|K;Deprem bölgesini inceleyecek|K;Baraj ve suyolunu izleyecek|F;Harita çekimi yapacak|F;Boru hattını izleyecek|F;Kıyı güvenliğinde kullanacak|F;Teknoloji fuarında sergileyecek|F;Uzak köylere ilaç taşıyacak`,
oto:`A;Düğün arabası arıyor|A;Emekli ikramiyesiyle alıyor|A;Oğluna mezuniyet hediyesi alıyor;6|E;Galerisini dolduruyor|E;Taksi durağını yeniliyor|E;Sürücü kursu açıyor|K;Zabıta araçlarını yeniliyor|K;Çekilişle bağış topluyor|K;Hasta taşımada kullanacak|F;Kiralama filosunu büyütüyor|F;Satış ekibine alıyor|F;Havalimanında kiralayacak|F;Düğün arabası kiralıyor;4,5,6,7,8,9|F;Yönetici araçlarını yeniliyor`,
camasir:`A;Kızına çeyiz alıyor|A;Eskisi köpük taşırdı, komşuyu bastı|A;Yazlığını düzüyor;4,5,6|A;Üçüzleri oldu|E;Pansiyonunu yeniliyor;3,4,5|E;Çamaşırhane açıyor|E;Halı yıkamaya başlıyor|K;Öğrenci yurduna koyacak;8,9|K;İhtiyaç sahibine verecek|F;Yeni sitede her daireye koyacak|F;Otel çamaşırhanesini kuruyor|F;Yeni şubesini açıyor`,
klima:`A;Yaz gelmeden taktıracak;4,5,6|A;Dedesinin odasını serinletecek;5,6,7,8|A;Yeni eve taşınıyor|E;Dükkânında müşteri terliyor;5,6,7,8|E;Berber dükkânını yeniliyor|E;Spor salonu açıyor|K;Sınıflara taktıracak;8,9|K;Bekleme salonunu yeniliyor|K;Sunucu odasını soğutacak|F;Otel odalarına alıyor;3,4,5|F;Yeni iş merkezini donatıyor|F;Yaz kampanyası yapıyor;4,5,6`,
fren:`E;Kışa girmeden stok yapıyor;9,10,11|E;Taksi durağının işini aldı|E;Bayram yolu öncesi bakım yapıyor;B|K;Otobüslerin bakımını yapıyor|K;Atölye dersinde kullanacak|F;Kamyon filosuna bakım yapıyor|F;Servis ağı kuruyor|F;Kiralık araçlarını yeniliyor`,
motor:`E;Çamaşır makinesi tamir ediyor|E;Su pompası yapıyor|E;Asansör bakımını aldı|K;Sulama pompalarını yeniliyor;3,4,5|K;Atölye dersinde kullanacak|F;Yeni üretim hattı kuruyor|F;Yürüyen merdiven yapıyor|F;Beyaz eşya servisi açıyor`,
lastik:`E;Kış lastiği sezonuna hazırlanıyor;9,10,11|E;Yaz lastiklerini diziyor;3,4,5|E;Lastikçi dükkânı açıyor|K;Çöp kamyonlarına taktıracak|K;Okul servislerini yeniliyor;8,9|F;Kargo filosunu yeniliyor|F;Yarış pistine alıyor|F;Taksi filosuyla anlaştı`,
batarya:`E;Telefon tamircisi açtı|E;Bisikletleri elektrikliye çeviriyor|E;Oyuncakçılara satacak;11,12|K;Güneş panellerine takacak|K;Köy yoluna güneşli lamba dikiyor|F;Elektrikli bisiklet yapıyor|F;El aletleri üretiyor|F;Yedek güç ünitesi yapıyor`,
kompresor:`E;Buzdolabı tamir ediyor|E;Yaz gelmeden klima servisine hazırlanıyor;4,5,6|E;Kaporta boyahanesi kuruyor|K;Soğuk hava deposunu yeniliyor|K;Balık hali için alıyor|F;Dondurma dolabı yapıyor;3,4,5|F;Market dolabı üretiyor|F;Servis ağı kuruyor`,
kart:`E;Televizyon tamir ediyor|E;Akıllı ev kuruyor|E;Tartı ve kasa yapıyor|K;Robot yarışmasına hazırlanıyor|K;Trafik ışıklarını yeniliyor|K;Atölye dersinde kullanacak|F;Asansör üretiyor|F;Akıllı saat çıkarıyor|F;Beyaz eşya servisi açıyor`,
ekran:`E;Telefon tamircisi açtı|E;Düşen telefonların ekranını değiştiriyor|E;Oyun salonunu yeniliyor|K;Otobüs duraklarına takacak|K;Sınıflara akıllı tahta yapıyor;8,9|F;Tablet üretiyor|F;Yazar kasa yapıyor|F;Araç içi ekran takıyor`,
blok:`E;Motor yeniliyor|E;Eski traktörleri ayağa kaldırıyor|K;İş makinelerini onarıyor|K;Otobüs filosunu yeniliyor|F;Kamyon üretiyor|F;Jeneratör yapıyor|F;Tekne motoru yapıyor|F;Servis ağı kuruyor`,
zirhli:`K;Afet bölgesinde kullanacak|K;Tören geçişine hazırlanıyor;8,10|K;Sınır devriyesinde kullanacak|F;Para nakil filosunu büyütüyor|F;Büyük bir ihale aldı|F;Savunma fuarında sergileyecek|F;Güvenlik ekibini donatıyor`,
plaka:`K;Dayanıklılık testi yapacak|K;Araçlarını güçlendiriyor|F;Para nakil aracı yapıyor|F;Güvenlik kapısı üretiyor|F;Büyük bir ihale aldı|F;Kasa dairesi kaplıyor`,
ihamotor:`K;Yeni bir uçak tasarlıyor|K;Uçuş denemesi yapacak|F;Tarım uçağı geliştiriyor|F;Kargo uçağı deniyor|F;Büyük bir ihale aldı|F;Teknoloji fuarında sergileyecek`,
govde:`K;Planör yapıyor|K;Yarışma uçağı yapıyor;4,5,6,7,8|F;Rüzgâr türbini kanadı deniyor|F;Yarış teknesi yapıyor|F;Kargo uçağı deniyor|F;Büyük bir ihale aldı`,
insdem:`E;Evine kat çıkıyor|E;Bahçe duvarı örüyor;3,4,5|K;Köprü yapıyor|K;Yeni okul yapıyor|K;Deprem güçlendirmesi yapıyor|F;Site temeli atıyor|F;Otel inşaatına başladı|F;Baraj ihalesini aldı|F;Büyük bir ihale aldı`,
civata:`A;Garajını düzenliyor|E;Nalbur rafını dolduruyor|E;Oto tamirhanesi açtı|E;Marangoz atölyesi kuruyor|K;Sanat okulu atölyesine alıyor|F;Makine fabrikası kuruyor|F;Tersane siparişi aldı|F;Mobilya montajında kullanacak`,
tencere:`A;Kızının çeyizini düzüyor|A;Düğün hediyesi alıyor|A;Yeni eve taşınıyor|E;Lokanta açıyor|E;Züccaciye vitrinini yeniliyor|K;Aşevine alıyor|K;Yurt mutfağını kuruyor;8,9|F;Otel mutfağını yeniliyor|F;Anneler günü kampanyası yapıyor;4,5|F;Çeyiz paketi hazırlıyor`,
bicak:`A;Nişan bohçasına koyacak|A;Bayram sofrası kuruyor;B|E;Kahvaltı salonu açıyor|E;Balık lokantasını yeniliyor|K;Öğretmenevi mutfağına alıyor|F;Düğün salonu açıyor|F;Yolcu gemisini donatıyor|F;Otel restoranını yeniliyor`,
kapi:`A;Evini yeniliyor|A;Kapısı eskidi|E;Kuyumcu dükkânını güçlendiriyor|E;Eczane açıyor|K;Lojmanları yeniliyor|K;Yurt odalarını yeniliyor;7,8|F;Site inşaatını bitiriyor|F;Kentsel dönüşüm yapıyor|F;Örnek daireyi hazırlıyor`,
raf:`E;Market açıyor|E;Yedek parça dükkânını düzenliyor|E;Kırtasiyesini büyütüyor;8,9|K;Arşivini düzenliyor|K;Kütüphane deposu kuruyor|F;Kargo deposu açıyor|F;İnternet mağazası büyüyor|F;İlaç deposu kuruyor|F;Soğuk hava deposu yapıyor`,
radyator:`A;Kış gelmeden petekleri değiştiriyor;9,10,11|A;Evini yeniliyor|E;Tesisatçı dükkânını dolduruyor|K;Okul kaloriferini yeniliyor;6,7,8|K;Hastaneyi ısıtacak|F;Site inşaatını bitiriyor|F;Otel katlarını yeniliyor|F;Doğal gaza geçiyor`,
bisiklet:`A;Karne hediyesi alıyor;1,6|A;Çocuğuna söz verdi|A;Doğum günü sürprizi yapıyor|E;Sahilde kiralayacak;4,5,6|E;Bisikletçi dükkânı açtı|K;Şehir bisikleti istasyonu kuruyor|K;Bisiklet turu düzenliyor;4,5,9|F;Tatil köyüne alıyor;4,5|F;Çalışanlarına hediye ediyor`,
konteyner:`E;Yaylaya kuruyor;4,5,6|E;Satış ofisi yapıyor|K;Afet bölgesine gönderiyor|K;Sağlık noktası kuruyor|K;Köy okuluna derslik yapıyor|F;Şantiye kuruyor|F;Maden sahasına yerleştiriyor|F;Güneş tarlası kuruyor|F;Film setine alıyor`,
folyo:`A;Kermes için alıyor|E;Dönerci paket serviste kullanacak|E;Pastane açıyor|K;Aşevine alıyor|F;Uçak yemeği hazırlıyor|F;Market rafına koyacak|F;Yemek şirketi büyüyor|F;Piknik sezonuna hazırlanıyor;4,5`,
pencere:`A;Balkonunu kapatıyor|A;Soğuktan bıktı, pencere yeniliyor;9,10,11|E;Dükkân cephesini yeniliyor|E;Pansiyonunu yeniliyor;3,4,5|K;Okul pencerelerini yeniliyor;6,7,8|F;Plaza cephesi yapıyor|F;Site inşaatını bitiriyor|F;Otel yeniliyor`,
kablo:`A;Evin elektriğini yeniliyor|E;Elektrikçi dükkânını dolduruyor|E;Serasına elektrik çekiyor|K;Köye hat çekiyor|K;Sokak aydınlatması yapıyor|F;Güneş tarlası kuruyor|F;Site inşaatını bitiriyor|F;Fabrika kuruyor|F;Metro hattı döşüyor`,
jant:`E;Lastikçi dükkânı açtı|E;Araba süsleme işine giriyor|K;Araç filosunu yeniliyor|F;Otomobil bayisi açıyor|F;Servis ağını büyütüyor|F;Kiralama filosunu yeniliyor|F;Yarış takımı kuruyor`,
masa:`A;Yeni evli çifte hediye edecek|A;Aile büyüdü, sofraya sığmıyorlar|A;Yeni eve taşınıyor|E;Kahvaltı salonu açıyor|E;Lokantasını yeniliyor|K;Yemekhaneyi yeniliyor|K;Köy odasını döşüyor|F;Örnek daireyi döşüyor|F;Oteli yeniliyor|F;Yeni mağazasını açıyor`,
oyuncak:`A;Doğum günü hediyesi alıyor|A;Bayram hediyesi alıyor;B|E;Oyuncakçı vitrinini yeniliyor|E;Hediyelik dükkânı açtı|K;Anaokulu açıyor;8,9|K;Çocuk şenliği düzenliyor;4|F;Oyun parkı kuruyor|F;Yılbaşı paketi hazırlıyor;11,12`,
parke:`A;Salonunu yeniliyor|A;Yeni eve taşınıyor|E;Dans stüdyosu açıyor|E;Butik açıyor|K;Spor salonunu yeniliyor|K;Tiyatro sahnesini döşüyor|F;Site inşaatını bitiriyor|F;Otel odalarını yeniliyor|F;Ofis katını döşüyor`,
kombi:`A;Kış gelmeden kombi değiştiriyor;9,10,11|A;Yeni eve taşınıyor|E;Tesisatçı dükkânını dolduruyor|E;Kafesini ısıtacak|K;Lojmanları yeniliyor|F;Site inşaatını bitiriyor|F;Doğal gaza geçiyor|F;Kampanya hazırlıyor;9,10`,
romork:`E;Hasada hazırlanıyor;5,6,7|E;Nakliye işine giriyor|E;Arı kovanlarını taşıyacak|K;Köy kooperatifi alıyor|K;Afet ekibine alıyor|F;Taşıma filosu kuruyor|F;Pancar sezonuna hazırlanıyor;8,9|F;Yat taşıyacak;4,5`,
tv:`A;Maçları büyük ekranda izleyecek|A;Yeni eve taşınıyor|A;Anneler günü hediyesi alıyor;4,5|E;Kahvesine alıyor|E;Berber dükkânını yeniliyor|K;Okul sınıflarına alıyor;8,9|K;Hastane odalarına takacak|F;Oteli yeniliyor|F;İndirim gününe hazırlanıyor;10,11|F;Yeni mağazasını açıyor`,
laptop:`A;Üniversiteye başlayan çocuğuna alıyor;8,9|A;Evden çalışacak|E;Muhasebe bürosu açtı|E;İnternetten satış yapacak|K;Öğretmenlere dağıtacak|K;Bilgisayar sınıfı kuruyor;8,9|F;Yazılım ekibini büyütüyor|F;Çağrı merkezi açıyor|F;Bilgisayarlarını yeniliyor`,
cimento:`A;Bahçe duvarı yapıyor|E;Yapı malzemesi satıyor|E;Müteahhit, apartman yapıyor|K;Köprü yapıyor|K;Köy yolunu düzeltiyor|F;Hazır beton santrali kurdu|F;Baraj ihalesini aldı|F;Site temeli atıyor`,
tugla:`A;Bahçesine fırın örüyor;4,5|A;Evine kat çıkıyor|E;Usta, köy evi yapıyor|K;Okul binası yapıyor|F;Site inşaatına başladı|F;Eski taş evleri onarıyor`,
kova:`A;Zeytin toplayacak;10,11|A;Turşu kuruyor;8,9|E;Züccaciye dükkânını dolduruyor|E;Balıkçı, kasa arıyor|K;Temizlik işlerine alıyor|F;Sebze haline kasa lazım|F;Boyasını bunda satacak`,
poset:`E;Manav dükkânı açtı|E;Kuru temizleme dükkânı açtı|K;Belediye çöp poşeti alıyor|F;Kargo paketi yapıyor|F;Fide serasını örtecek;2,3|F;Gıda paketliyor`,
boya:`A;Evini boyatıyor;4,5,6|A;Balkon demirini boyayacak|E;Boyacı ustası iş aldı|E;Boya dükkânı açtı|K;Okulları yeniliyor;6,7,8|K;Yol çizgilerini yeniliyor|F;Site inşaatını bitiriyor|F;Tersanede gemi boyayacak`,
sunger:`A;Eski koltuğunu yeniliyor|E;Döşemeci dükkânı açtı|E;Yatakçı siparişe yetişemiyor|K;Yurt yataklarını yeniliyor;7,8|F;Koltuk fabrikası kurdu|F;Stüdyo ses yalıtımı yapıyor`,
deterjan:`A;Bahar temizliği yapıyor;3,4|A;Halı günü yapacak|E;Oto yıkama açtı|E;Çamaşırhane açtı|K;Hastaneye alıyor|K;Okulları temizliyor;8,9|F;Otel zinciri alıyor|F;Temizlik şirketi büyüyor`,
gubre:`E;Tarlasını ekime hazırlıyor;9,10,2,3|E;Serasını büyütüyor|E;Fındık bahçesine atacak;2,3|K;Çiftçiye dağıtıyor;2,3,9|K;Parkları yeşertiyor;3,4|F;Tarım bayisi açıyor`,
gaz:`E;Kaynak atölyesi kurdu|E;Balıkçı, canlı balık taşıyor|K;Hastane oksijeni bitiyor|F;Tersane siparişi aldı|F;Gazoz fabrikasına lazım|F;Demir kesim işi aldı`,
kagit:`E;Kırtasiyesini dolduruyor;8,9|E;Matbaa açtı|E;Fotokopici açtı|K;Okul kitabı bastırıyor;6,7,8|K;Seçim evrakı basacak|F;Defter üretiyor;5,6,7|F;Dergi çıkarıyor`,
karton:`A;Taşınıyor, koli arıyor|E;Pastane kutusu yaptırıyor|E;Pizzacı açtı|K;Yardım kolisi hazırlıyor|F;İnternet mağazası büyüyor|F;Ayakkabı kutusu yapıyor|F;Yumurta kolisi yapıyor`,
profil:`A;Bahçe kapısı yaptırıyor|E;Demirci ustası iş aldı|E;Sera kuruyor;2,3|K;Oyun parkı yapıyor;4,5|F;Güneş tarlası kuruyor|F;Çelik yapı işi aldı|F;Mobilya ayağı yapıyor`,
bakirb:`E;Klima ustası, sezona hazırlanıyor;4,5|E;Tesisatçı dükkânını dolduruyor|K;Hastane gaz hattı çekiyor|F;Doğal gaz hattı döşüyor|F;Klima üretiyor|F;Otel tesisatını yeniliyor`,
sanziman:`E;Şanzıman ustası, müşterisi bekliyor|E;Kamyonu yolda kaldı|K;Otobüs filosunu onarıyor|F;Traktör üretiyor|F;Ağır vasıta servisi büyüyor|F;İş makinesi yeniliyor`,
bilpar:`A;Oğluna oyun bilgisayarı topluyor|E;Bilgisayarcı dükkânı açtı|E;İnternet kafesini yeniliyor|K;Üniversite laboratuvarı kuruyor;8,9|F;Sunucu odası kuruyor|F;Bilgisayar topluyor`,
hasparca:`E;Torna atölyesi siparişe yetişemiyor|E;Motosiklet yapıyor|K;Üniversite roket takımı istiyor|F;Uçak parçası yapıyor|F;Makine üretiyor|F;Tıbbi cihaz yapıyor`,
lamba:`A;Yeni eve taşınıyor|A;Faturayı düşürmek istiyor|E;Avizeci dükkânı açtı|E;Lokantasını yeniliyor|K;Sokak lambalarını yeniliyor|K;Okulu aydınlatıyor|F;Otel katlarını yeniliyor|F;Depo aydınlatıyor`,
sarj:`A;Evde herkese bir tane alıyor|E;Telefoncu dükkânı açtı|E;Otogarda satacak|K;Kütüphaneye koyuyor|F;Telefon bayisi büyüyor|F;Otel odalarına koyacak`,
gunes:`A;Çatısına panel takıyor|A;Bağ evine elektrik lazım;4,5|E;Sulama pompasını güneşle çalıştıracak;3,4,5|K;Belediye binasına takıyor|K;Köy okuluna takıyor|F;Güneş tarlası kuruyor|F;Fabrika çatısını kaplıyor`,
tezgah:`E;Torna atölyesini büyütüyor|E;Kalıpçı, yeni tezgâh istiyor|K;Meslek lisesine alıyor;7,8|K;Üniversite atölyesi kuruyor|F;Savunma parçası üretecek|F;Otomotiv hattı kuruyor`,
tarim:`E;Ekime hazırlanıyor;8,9,10|E;Tarlasını büyüttü|K;Köy kooperatifi ortak alıyor|K;Çiftçiye destek veriyor;2,3|F;Tarım bayisi açıyor|F;Büyük çiftlik kuruyor`,
ismak:`E;Hafriyat işine girdi|K;Yol yapım ekibine alıyor|K;Karla mücadeleye hazırlanıyor;10,11|F;Baraj ihalesini aldı|F;Taş ocağı açıyor|F;Kiralama filosu kuruyor|F;Metro kazıyor`,
robot:`K;Üniversite robot laboratuvarı kuruyor|F;Otomobil hattını yeniliyor|F;Kaynak işini robota veriyor|F;Paketleme hattı kuruyor|F;Gece vardiyası çalıştıracak|F;Boyahanesini yeniliyor`,
sogutma:`E;Kasap dükkânı açıyor|E;Market dolabını yeniliyor|E;Çiçekçi, sezona hazırlanıyor;4,5|K;Aşı saklayacak|K;Yemekhanesini yeniliyor|F;Market zinciri büyüyor|F;Soğuk depo kuruyor`,
hasta:`A;Dedesine evde bakıyor|E;Medikal dükkânı açtı|K;Yeni hastane açılıyor|K;Huzurevini yeniliyor|K;Sağlık ocağına alıyor|F;Özel hastane kuruyor|F;Evde bakım hizmeti veriyor`,
mikro:`A;Kızı bilim yarışmasına giriyor|E;Diş laboratuvarı kurdu|K;Okul laboratuvarı kuruyor;8,9|K;Üniversite alıyor|K;Hastane laboratuvarını yeniliyor|F;İlaç araştırması yapıyor|F;Süt kalitesini ölçecek`,
alarm:`A;Yazlığını koruyacak;9,10|A;Tatile çıkıyor;6,7|E;Kuyumcu dükkânı açtı|E;Deposunu koruyacak|K;Okullara takıyor;7,8|F;Site güvenliğini kuruyor|F;Banka şubesi yeniliyor|F;Güvenlik şirketi büyüyor`,
kamyon:`E;Kendi kamyonunu alıyor|E;Kooperatife girdi|K;Yol yapım ekibine alıyor|K;Çöp toplama filosunu yeniliyor|F;Nakliye filosunu büyütüyor|F;Limana yük taşıyacak|F;Şantiyeye hafriyat aracı arıyor|E;Damperli kamyon arıyor|F;Taş ocağı işletiyor`,
cerrahi:`E;Medikal dükkânını dolduruyor|K;Yeni ameliyathane açıyor|K;Tıp fakültesi uygulama dersi kuruyor;8,9|F;Özel hastane zinciri büyüyor|F;Ameliyat seti kiralıyor|F;Afet deposu hazırlıyor|F;Veteriner hastanesi kuruyor|E;Diş hekimi, muayenehane açıyor`,
paslan:`E;Lokantasının mutfağını yeniliyor|E;Pastane açıyor|K;Yemekhane kuruyor|K;Okul mutfağını yeniliyor;7,8|F;Otel açılışına yetiştirecek;3,4,5|F;Restoran zinciri büyüyor|F;Uçak ikram mutfağı kuruyor|E;Kasap, tezgâhını yeniliyor|F;Gemi mutfağı yapıyor`,
borcam:`A;Kızının çeyizine alıyor|E;Züccaciye vitrinini yeniliyor|E;Pazar tezgâhına koyuyor|K;Laboratuvarına cam kap arıyor|F;Market kampanyası hazırlıyor;11,12|F;Fırın üreticisi, kapak camı arıyor|E;Mutfak eşyası dükkânı açtı|F;Otel mutfağına alıyor|F;Hediyelik set hazırlıyor`,
elyaf:`E;Tekne tamir ediyor|E;Çatı ustası, yalıtım yapıyor;8,9,10|K;Su deposunu kaplatıyor|F;Türbin kanadı deniyor|F;Tekne üretiyor|F;Boru kaplıyor|F;Karavan yapıyor`,
otobus:`E;Servis aracını yeniliyor;7,8|K;Şehir içi hatlarını yeniliyor|K;Üniversite kampüs hattı kuruyor;8,9|F;Havalimanı servisi işletiyor|F;Turizm filosunu büyütüyor;3,4,5|F;Personel servisini elektrikliye çeviriyor|F;Fuar alanına servis koyuyor|K;Turistik hat açıyor|F;Mazot masrafından kurtulmak istiyor`,
trafo:`E;Elektrik taahhüdü aldı|K;Yeni mahalleye elektrik veriyor|K;Su pompa istasyonu kuruyor|F;Rüzgâr santrali bağlıyor|F;Sanayi bölgesine hat çekiyor|F;Veri merkezi kuruyor|F;Güneş tarlasını şebekeye bağlıyor`,
ilac:`E;Eczane açıyor|E;Ecza deposunu dolduruyor|K;Grip mevsimine hazırlanıyor;9,10,11|K;Sağlık ocaklarına dağıtacak|F;Hastane zincirine veriyor|F;Eczane ağını büyütüyor|F;Yurt dışına yardım yolluyor|E;Köy eczanesi açtı|F;Şantiye revirlerine alıyor`,
krem:`A;Eşine hediye alıyor|E;Kozmetik dükkânı açtı|E;Eczanesine koyuyor|K;Kaplıca tesisinde kullanacak|F;Otel odalarına koyacak|F;Parfümeri zinciri büyüyor|F;Yaz sezonuna hazırlanıyor;4,5,6|E;Güzellik merkezi işletiyor|E;İnternetten satacak|K;Yanık tedavisinde deniyor`,
taki:`A;Oğlunun düğününe takı alıyor;5,6,7,8,9|A;Nişan yüzüğü bakıyor|E;Kuyumcu vitrinini yeniliyor|E;Kapalıçarşı’da dükkân açtı|K;Turnuva madalyası yaptırıyor|F;Mağaza zinciri büyüyor|F;Sevgililer Günü’ne hazırlanıyor;1,2|E;Gümüşçüydü, altına geçiyor|F;Kurumsal hediye hazırlıyor|F;Fuarda sergileyecek`,
kontak:`E;Elektronik tamircisi, stok yapıyor|K;Üniversite uydu projesi yürütüyor|F;Uçak kablosu üretiyor|F;Sunucu üretiyor|F;Tıbbi cihaz yapıyor|F;Otomobil fişi üretiyor|E;Ses cihazı yapıyor|K;Meslek lisesi laboratuvarı kuruyor|F;Ölçü aleti üretiyor`,
turbin:`E;Tepedeki arazisine santral kuruyor|K;Kendi elektriğini üretecek|K;Üniversite enerji sahası kuruyor|F;Rüzgâr santrali kuruyor|F;Deniz üstü santral deniyor|F;Eski türbinlerini yeniliyor|F;Fabrikasının elektriğini kendi üretecek`,
emotor:`E;Klasik arabayı elektrikliye çeviriyor|K;Üniversite yarış aracı yapıyor;4,5,6,7,8|F;Elektrikli minibüs üretiyor|F;Tekne motoru yapıyor|F;Forklift üretiyor|F;Otomobil hattı kuruyor|E;Kendi elektrikli aracını yapıyor|F;Golf aracı üretiyor|F;Asansör yapıyor`,
eoto:`A;İlk elektrikli arabasını alıyor|E;Oto galerisi açtı|E;Taksi durağını yeniliyor|K;Makam araçlarını yeniliyor|F;Kiralama filosu kuruyor|F;Bayi ağını büyütüyor|F;Şirket araçlarını değiştiriyor`,
mrc:`E;Görüntüleme merkezi açıyor|K;Şehir hastanesine alıyor|K;Tıp fakültesine kuruyor|F;Özel hastane kuruyor|F;Gezici sağlık tırı yapıyor|F;Görüntüleme merkezini yeniliyor|E;İkinci şubesini açıyor|K;Araştırma merkezi kuruyor|F;Spor hastanesi açıyor`,
yat:`E;Mavi tura başlıyor;3,4,5|K;Denizcilik okulu alıyor|F;Marinada kiraya verecek;3,4,5|F;Fuarda sergileyecek|F;Otel misafirini gezdirecek|F;Yarış takımı kuruyor|E;Balık turu düzenliyor|K;Deniz araştırması yapacak|F;Ege turu işletiyor`,
enerdep:`E;Güneş tarlasına depo koyuyor|K;Hastaneye yedek güç kuruyor|K;Ada elektriğini yedekliyor|F;Rüzgâr santraline ekliyor|F;Şarj istasyonu ağı kuruyor|F;Veri merkezini kesintiden koruyor|F;Fabrikasına yedek güç kuruyor|E;Soğuk hava deposunu yedekliyor`,
tren:`E;Turistik tren işletiyor;3,4,5|K;Banliyö hattını yeniliyor|K;Yeni hat açılışına hazırlanıyor|F;Şehirler arası sefer başlatıyor|F;Havalimanı hattı işletiyor|F;Vagon kiralıyor|E;Tren restoran kuruyor|K;Üniversite hattı açıyor|F;Yük ve yolcu hattı işletiyor`,
implant:`E;Diş kliniği açıyor|E;Medikal dükkânını dolduruyor|K;Tıp fakültesi alıyor|K;Depremzedelere protez takıyor|F;Ortopedi hastanesi büyüyor|F;Sağlık turizmi yapıyor|F;Diş kliniği zinciri kuruyor|E;Diş laboratuvarı büyüyor`,
ucakmot:`E;Uçak bakım atölyesini büyütüyor|K;Üniversite havacılık merkezi kuruyor|K;Yangın uçaklarını yeniliyor;3,4,5|F;Yeni uçağının motorunu seçiyor|F;Hava yolu yedek motor alıyor|F;Uçak bakım üssü kuruyor|E;Eski uçakları onarıyor|F;Kargo uçağı işletiyor|F;Yedek parça deposu kuruyor`,
radar:`E;Hava ölçüm işi aldı|K;Fırtınayı önceden görecek|K;Havalimanını yeniliyor|K;Kuş göç yollarını izliyor;3,4,9,10|F;Liman trafiğini yönetiyor|F;Havalimanı işletiyor|F;Kıyı güvenliğini kuruyor|E;Özel havaalanı işletiyor|K;Dağ istasyonu kuruyor|F;Gemi filosunu donatıyor`,
lng:`E;Köylere tüpsüz gaz götürüyor|K;Kışa hazırlanıyor;9,10,11|K;Adaya gaz taşıyor|F;Yüzer terminal işletiyor|F;Gemilerini gazla çalıştırıyor|F;Fabrikalarına gaz bağlıyor|E;Kamyonlara gaz dolumu yapıyor|F;Yeni elektrik santrali açıyor|F;Uzun süreli anlaşma arıyor`,
hidrojen:`E;Dolum istasyonu açıyor|K;Hidrojenli otobüs deniyor|K;Üniversite yakıt pili üretiyor|F;Çelik fırınını temiz yakıta çeviriyor|F;Tır filosunu dönüştürüyor|F;Roket yakıtı arıyor|E;Forklift filosunu çeviriyor|K;Adada temiz enerji deniyor|F;Rafineriye veriyor`,
devbat:`E;Araç dönüşüm atölyesi büyüyor|K;Tramvaylara yedek güç koyuyor|F;Elektrikli otomobil üretiyor|F;Batarya değişim istasyonu kuruyor|F;Elektrikli feribot yapıyor|F;İş makinesini elektrikliye çeviriyor|E;Gezici şarj aracı yapıyor|K;Hastaneyi yedekliyor|F;Elektrikli uçak deniyor`,
etir:`E;Uzun yola elektrikli çıkıyor|K;Temizlik filosunu yeniliyor|F;Kargo filosunu elektrikliye çeviriyor|F;Limandan depoya sefer koyuyor|F;Market zincirine mal taşıyor|F;Yakıt masrafından kurtulmak istiyor|E;Nakliye şirketi kuruyor|K;Süt toplama işine alıyor|F;Fabrikalar arası taşıma yapıyor`,
verimrk:`F;Bulut hizmetini büyütüyor|F;Banka kayıtlarını taşıyor|K;Devlet arşivini dijitale geçiriyor|K;Üniversite ortak hesap merkezi kuruyor|F;Oyun sunucularını Türkiye’ye getiriyor|F;Telefon şirketi yeni nesle geçiyor|E;Sunucu kiralama işine giriyor|K;Hastane kayıtlarını tek yerde topluyor|F;Yapay zekâ merkezi kuruyor|F;Video sitesi yayınını hızlandırıyor`,
zekasun:`F;Yapay zekâ asistanı geliştiriyor|K;Üniversite araştırma yapıyor|K;Hava tahminini iyileştirecek|F;Fabrikasında hata yakalayacak|F;Veri merkezini büyütüyor|E;Çeviri uygulaması yapıyor|K;Trafik ışıklarını akıllandırıyor|F;Yeni ilaç arıyor|E;Oyun stüdyosu büyüyor|F;Sürücüsüz araç deniyor`,
modul:`K;Uzay istasyonunu büyütüyor|K;Yerçekimsiz deney yapacak|F;Uzay oteli kuruyor|F;Ay üssüne hazırlanıyor|F;Uydu tamir istasyonu kuruyor|E;Uzay turizmine giriyor|K;Gezegen araştırması yapacak|F;Yörüngede fabrika kuruyor|F;Eski istasyonu yeniliyor|E;Uzay filmi çekecek`,
kuantum:`K;Üniversite hesaplama merkezi kuruyor|K;Hava tahminini iyileştirecek|F;Yeni ilaç arıyor|F;Banka şifrelerini güçlendiriyor|F;Yapay zekâ merkezi kuruyor|E;Yazılım şirketini büyütüyor|E;Yatırımcı buldu, merkez açıyor|K;Uzay hesaplarını yapacak|F;Yeni malzeme arıyor`,
heli:`E;Adalar arası sefer yapıyor|K;Yangın söndürme filosu kuruyor;4,5,6|K;Hava ambulansı alıyor|K;Dağda arama yapacak|F;Petrol platformuna personel taşıyor|F;Hava taksi kuruyor|F;Turistlere şehir turu yaptırıyor|E;Pilot okulu açıyor|K;Kar altındaki köylere ulaşacak|F;Haber ekibi alıyor`,
kamera:`K;Orman yangınlarını erken görecek;4,5,6,7|K;Kayıp dağcıları arayacak|K;Sınır kulesine takacak|F;Liman güvenliğini kuruyor|F;Havalimanına alıyor|F;Boru hattını izleyecek|F;Büyük bir ihale aldı`},
// yurt dışı: kişiler, firma adları, sebepler
ADI={gb:[L_('Londra|Manchester|Leeds|Bristol|Glasgow|Liverpool'),L_('Harris|Olivia|Thomas|Emily|Oğuz|Sibel'),L_('Toptan|Ticaret|Mağazaları|İthalat')],de:[L_('Berlin|Köln|Hamburg|Münih|Stuttgart|Dortmund'),L_('Yusuf|Klaus|Sabine|Hülya|Jonas|Cemile'),L_('Dağıtım|Toptan|Mağazaları|İthalat')],us:[L_('New York|Teksas|Chicago|Boston|Miami|New Jersey'),L_('Miller|Grace|Walter|Deniz|Rosa|Kevin'),L_('Toptan|Ticaret|Mağazaları|İthalat')],ae:[L_('Dubai|Abu Dabi|Şarika'),L_('Halid|Meryem|Raşid|Fatma|Ömer|Nadya'),L_('Lüks|Ticaret|Otelcilik|İthalat')],ru:[L_('Moskova|Soçi|Kazan|Petersburg|Krasnodar'),L_('İvan|Olga|Dmitri|Svetlana|Timur|Anna'),L_('Market|Toptan|Ticaret|İthalat')],
az:[L_('Bakü|Gence|Sumgayıt|Nahçıvan'),L_('Elçin|Aygün|Reşad|Günel|Tural|Sevda'),L_('Market|Toptan|Ticaret|İthalat')],iq:[L_('Erbil|Bağdat|Kerkük|Süleymaniye|Basra'),L_('Ahmed|Şirin|Karvan|Zeynep|Ali|Nesrin'),L_('Toptan|Ticaret|Market|Dağıtım')],eg:[L_('Kahire|İskenderiye|Gize|Port Said'),L_('Mahmud|Nur|Hasan|Leyla|Tarık|Yasemin'),L_('Toptan|Ticaret|Mağazaları|İthalat')],sa:[L_('Riyad|Cidde|Dammam|Medine'),L_('Faysal|Nura|Süleyman|Hind|Bender|Sara'),L_('Ticaret|Otelcilik|Mağazaları|İthalat')],
it:[L_('Milano|Roma|Torino|Napoli|Bolonya'),L_('Marco|Giulia|Paolo|Chiara|Luca|Elena'),L_('Toptan|Ticaret|Mağazaları|İthalat')],es:[L_('Madrid|Barselona|Valensiya|Sevilla|Bilbao'),L_('Carlos|Lucia|Pablo|Carmen|Diego|Marta'),L_('Toptan|Ticaret|Mağazaları|Dağıtım')],fr:[L_('Paris|Lyon|Marsilya|Lille|Strazburg'),L_('Pierre|Camille|Hakan|Sophie|Luc|Nadia'),L_('Dağıtım|Toptan|Mağazaları|İthalat')],nl:[L_('Amsterdam|Rotterdam|Lahey|Utrecht'),L_('Jan|Anouk|Emre|Sanne|Pieter|Lotte'),L_('Dağıtım|Toptan|Ticaret|İthalat')],
cn:[L_('Şanghay|Pekin|Şenzen|Guangzhou'),L_('Wei|Li Na|Chen|Mei|Zhang|Yun'),L_('Toptan|Ticaret|Mağazaları|İthalat')],jp:[L_('Tokyo|Osaka|Nagoya|Kobe'),L_('Kenji|Yuki|Haruto|Sakura|Takeshi|Aiko'),L_('Ticaret|Mağazaları|Dağıtım|İthalat')],
kr:[L_('Seul|Busan|İncheon|Daegu'),L_('Min-jun|Ji-woo|Seo-yeon|Hyun|Soo-ah|Tae'),L_('Toptan|Ticaret|Mağazaları|İthalat')],
tw:[L_('Taipei|Hsinchu|Taichung|Tainan'),L_('Ming|Yi-ting|Chia|Hao|Pei|Wen'),L_('Toptan|Ticaret|Mağazaları|İthalat')],
ch:[L_('Zürih|Cenevre|Basel|Bern'),L_('Urs|Heidi|Reto|Nina|Beat|Lea'),L_('Toptan|Ticaret|Mağazaları|İthalat')],
se:[L_('Stockholm|Göteborg|Malmö|Uppsala'),L_('Erik|Astrid|Lars|Ingrid|Nils|Maja'),L_('Toptan|Ticaret|Mağazaları|İthalat')],
fi:[L_('Helsinki|Tampere|Turku|Oulu'),L_('Mikko|Aino|Juha|Helmi|Antti|Sari'),L_('Toptan|Ticaret|Mağazaları|İthalat')],
no:[L_('Oslo|Bergen|Trondheim|Stavanger'),L_('Olav|Solveig|Henrik|Ida|Magnus|Kari'),L_('Toptan|Ticaret|Mağazaları|İthalat')],
in:[L_('Mumbai|Delhi|Bangalor|Çennai'),L_('Arjun|Priya|Rahul|Ananya|Vikram|Meera'),L_('Toptan|Ticaret|Mağazaları|İthalat')],
br:[L_('Sao Paulo|Rio|Salvador|Curitiba'),L_('João|Beatriz|Rafael|Camila|Thiago|Larissa'),L_('Toptan|Ticaret|Mağazaları|İthalat')],
au:[L_('Sidney|Melbourne|Perth|Brisbane'),L_('Jack|Matilda|Lachlan|Ruby|Cooper|Isla'),L_('Toptan|Ticaret|Mağazaları|İthalat')],
ca:[L_('Toronto|Montreal|Vancouver|Calgary'),L_('Liam|Chloe|Owen|Amelie|Ethan|Claire'),L_('Toptan|Ticaret|Mağazaları|İthalat')],
ar:[L_('Buenos Aires|Rosario|Cordoba|Mendoza'),L_('Martin|Sofia|Facundo|Valentina|Nicolas|Julieta'),L_('Toptan|Ticaret|Mağazaları|İthalat')],
mx:[L_('Meksiko|Monterrey|Guadalajara|Puebla'),L_('Jose|Ximena|Miguel|Regina|Javier|Paola'),L_('Toptan|Ticaret|Mağazaları|İthalat')],
id:[L_('Cakarta|Surabaya|Bandung|Medan'),L_('Budi|Siti|Agus|Dewi|Rizki|Putri'),L_('Toptan|Ticaret|Mağazaları|İthalat')],
za:[L_('Johannesburg|Cape Town|Durban|Pretoria'),L_('Sipho|Thandi|Pieter|Lerato|Johan|Naledi'),L_('Toptan|Ticaret|Mağazaları|İthalat')],
cl:[L_('Santiago|Valparaiso|Concepcion|Antofagasta'),L_('Matias|Francisca|Sebastian|Antonia|Ignacio|Catalina'),L_('Toptan|Ticaret|Mağazaları|İthalat')]},
ADN={d:L_('Büyük bir ihale aldı|Fuarda gördü, denemek istiyor|Fabrikasını yeniliyor|Eski tedarikçisi aksattı|Yeni şube açıyor|Deneme siparişi veriyor|Devlet desteği aldı, yatırım yapıyor|Rakibini geçmek istiyor'),g:L_('Türk mahallesinde dükkân açıyor|Gurbetçi düğününe yetiştirecek|Lokantasının menüsüne ekledi|Türk günü festivalinde satacak|Tatilde tattı, ülkesine istiyor|Market rafında deneyecek|Otel kahvaltısına koyacak|Hediyelik koli yapıyor'),m:L_('Yeni bina yapıyor|Otel yeniliyor|Eski tedarikçisi aksattı|Deneme siparişi veriyor|Büyük bir ihale aldı|Atölyesini büyütüyor|Deposunu dolduruyor'),n:L_('Fabrikasını yeniliyor|Fuarda gördü, denemek istiyor|Yeni bayilik açıyor|Kiralama filosu kuruyor|Büyük bir ihale aldı|Eski modelleri yeniliyor|Deneme siparişi veriyor'),b:L_('Fabrikasına alıyor|Eski tedarikçisi aksattı|Deneme siparişi veriyor|Deposunu dolduruyor|Atölyesini büyütüyor|Yeni ürün çıkarıyor|Fuarda gördü, beğendi'),c:L_('Şantiyesine alıyor|Fabrika kuruyor|Eski tedarikçisi aksattı|Deneme siparişi veriyor|Büyük bir ihale aldı|Fuarda gördü, beğendi|Deposunu dolduruyor'),e:L_('Yeni mağaza açıyor|Fuarda gördü, beğendi|İnternetten satacak|Sezona hazırlanıyor|Oteli döşüyor|Vitrinini yeniliyor|Gurbetçi müşterisi istiyor'),a:L_('Yeni bayilik açıyor|Kiralama filosu kuruyor|Fuarda gördü, denemek istiyor|Büyük bir ihale aldı|Eski modelleri yeniliyor|Teknoloji mağazası açıyor'),s:L_('Büyük bir ihale aldı|Fuarda gördü, denemek istiyor|Sınır güvenliğinde kullanacak|Eski modelleri yeniliyor|Deneme siparişi veriyor|Afet ekibini donatıyor|Kıyılarını izleyecek|Montaj hattını kuruyor'),y:L_('Fabrikasına parça arıyor|Eski tedarikçisi aksattı|Servis ağı kuruyor|Yeni bir model çıkarıyor|Deneme siparişi veriyor|Yedek parça deposu açıyor')},
// ailenin alabileceği en çok sayı; yiyecekte tutara bakılır
AAC={kumas:80,seramik:200,mermer:60,tisort:80,ayakkabi:12,hali:150,koltuk:2,scooter:2,beyaz:3,camasir:2,klima:4,tel:4,traktor:1,oto:1,civata:3,tencere:4,bicak:4,kapi:2,radyator:12,bisiklet:3,folyo:10,pencere:10,kablo:300,masa:2,oyuncak:10,parke:150,kombi:2,tv:3,laptop:3,cimento:2,tugla:2,kova:20,boya:8,sunger:3,deterjan:15,karton:4,profil:20,bilpar:4,lamba:30,sarj:6,gunes:12,hasta:1,mikro:1,alarm:1};
// sebebe uyan meslek, kurum ya da firma türü; yazmayan her türe uyar
const ANR=Object.fromEntries(`Rafı boşaldı:Bakkal,Marketçi,Büfeci,Şarküterici;Menüsünü yeniliyor:Lokantacı,Kahveci,Aşçı,Otelci;Yeni lokanta açıyor:Aşçı,Lokantacı;Serpme kahvaltıya başlıyor:Kahveci,Otelci,Pansiyoncu,Lokantacı;Televizyona çıktı, dükkân doldu taştı:Lokantacı,Aşçı,Şarküterici,Kahveci;Paket servise başlıyor:Lokantacı,Aşçı,Büfeci,Dönerci;Turist kafilesi bekliyor:Otelci,Pansiyoncu,Lokantacı;Kahvehanede okey turnuvası var:Kahveci;Ev yemekleri dükkânı açıyor:Aşçı,Lokantacı;Hafta sonu pazarına çıkacak:Pazarcı;Semt pazarına tezgâh kuracak:Pazarcı;Vitrini yeniliyor:Mağazacı,Esnaf,Spotçu,Bakkal,Marketçi;Veresiye defterini kapattı, stok yapıyor:Bakkal,Marketçi;Yeni dükkân açıyor:Bakkal,Marketçi,Büfeci,Kahveci;Şampiyonluğu kutluyor:Spor Kulübü;Halı saha turnuvası düzenliyor:Spor Kulübü,Belediyesi,Muhtarlığı;Kermes yapacak:Okul Aile Birliği,Yardımlaşma Derneği,Kreşi;Kermeste satacak:Okul Aile Birliği,Yardımlaşma Derneği;Köy hayrı düzenliyor:Muhtarlığı,Köy Kahvesi,Kooperatifi;Yıl sonu gösterisi var:Kreşi,Okul Aile Birliği,Halk Eğitim Merkezi;Çocuk bayramı kutlaması var:Okul Aile Birliği,Kreşi,Belediyesi;Açık hava sineması kuruyor:Belediyesi,Muhtarlığı;Pehlivan güreşlerine hazırlanıyor:Belediyesi,Spor Kulübü;Yağlı direk yarışına hazırlanıyor:Belediyesi,Muhtarlığı;Festivalde stant açıyor:Kooperatifi,Belediyesi,Yardımlaşma Derneği;Cumhuriyet Bayramı töreni var:Belediyesi,Okul Aile Birliği;Öğle yemeği çıkarıyor:Hastanesi,Huzurevi,Öğrenci Yurdu,Kreşi,Aşevi;İhtiyaç sahiplerine koli dağıtacak:Yardımlaşma Derneği,Aşevi,Belediyesi;Toplu düğün yemeği verecek:Belediyesi;Okullar açılıyor, mutfağı dolduruyor:Öğrenci Yurdu,Kreşi;Aşçılık kursu açıyor:Halk Eğitim Merkezi;Toplu iftar verecek:Belediyesi,Aşevi,Yardımlaşma Derneği;Yeni şubesini açıyor:Market,Mağazaları,Kuruyemiş,Mağazacılık,Outlet,Bayilik;Otel açık büfesine koyacak:Otelleri;Otel sezonu açılıyor:Otelleri;Tatil köyü sezonu açıyor:Otelleri;Fabrikalara yemek dağıtıyor:Yemek Şirketi,Catering;Şantiye yemekhanesi kuruyor:Yemek Şirketi,Catering;Gemi mutfağına alacak:Catering,Gıda;Yemekli tren seferine alacak:Catering,Yemek Şirketi;Dizi setine götürecek:Catering,Yemek Şirketi;Otobüs yolcularına ikram edecek:Turizm;İndirim haftasına hazırlanıyor:Market,Mağazaları,Kuruyemiş;Köy ürünlerini kargolayacak:Arıcı,Pazarcı,Çiftçi;İnternetten satışa başladı:Hediyelikçi,Kitapçı,Esnaf;Bayram paketleri hazırlıyor:Şekerci,Lokumcu;Pastane kutusu bastıracak:Pastacı;Kitap toplayıp köy okuluna yollayacak:Okulu,Kültür Evi;Elma hasadına başlıyor:Kooperatifi;Yardım kolisi yapacak:Belediyesi,Yardımlaşma Derneği;Evden eve taşımacılık yapıyor:Nakliyat;Ev yapımı limonata satacak:Büfeci,Kahveci;Zeytinyağını şişeleyecek:Zeytinci;Şerbet dolduracak:Şerbetçi;Kolonya üretiyor:Kolonyacı;Üzüm hasadı bitti, pekmez dolduracak:Kooperatifi;Gül suyu üretiyor:Kooperatifi;Köy sütünü şişeleyecek:Kooperatifi;Maden suyu dolduracak:Gıda,İçecek;Yeni içecek çıkarıyor:Gıda,İçecek;Sirke üretiyor:Gıda;Parfüm deniyor:Kozmetik;Butik otele su şişesi yaptırıyor:Otelleri;Perde dikecek:Perdeci,Terzi;Gelinlik atölyesi açtı:Terzi,Modacı;Koltuk kaplayacak:Döşemeci;Okul forması dikiyor:Terzi;Bindallı dikiyor:Terzi,Modacı;Halk oyunları kıyafeti diktiriyor:Kültür Evi,Okulu,Halk Eğitim Merkezi;Tiyatro kostümü diktiriyor:Kültür Evi,Okulu;Dikiş kursu açıyor:Halk Eğitim Merkezi;Otel nevresimi diktiriyor:Otelleri,Tekstil;Yeni koleksiyon hazırlıyor:Tekstil,Moda;Tekne tentesi yapıyor:Denizcilik;Personel kıyafeti diktiriyor:Tekstil,Ticaret,Sanayi;Dükkânını yeniliyor:Kahveci,Berber,Kasap,Pastacı;Hamam tadilatı yapıyor:Hamamcı;Lokanta mutfağı kuruyor:Lokantacı;Yüzme havuzu yapıyor:Belediyesi;Okul tuvaletlerini yeniliyor:Okulu,Belediyesi;Çeşme yaptırıyor:Muhtarlığı,Belediyesi;Oteli yeniliyor:Otelleri,Mimarlık;Metro durağı kaplıyor:İnşaat,Taahhüt;Merdiven yapacak:Mermerci,Usta;Kasap tezgâhı yeniliyor:Kasap;Heykel atölyesi kurdu:Heykeltıraş;Cami avlusunu döşüyor:Cami Derneği;Meydanı yeniliyor:Belediyesi;Tarihi çeşmeyi onarıyor:Belediyesi,Kültür Evi;Sera iskeleti kuruyor:Seracı,Çiftçi;Çardak yapıyor:Demirci,Usta;Köye su hattı çekiyor:Belediyesi,Sulama Birliği,Muhtarlığı;Sulama hattını yeniliyor:Sulama Birliği,Kooperatifi;Tribün yapıyor:Belediyesi,Spor Kulübü;Yaya köprüsü kuruyor:Belediyesi;Tezgâhını yeniliyor:Pazarcı,Esnaf;Turistlere satacak:Hediyelikçi,Pazarcı;Baskı dükkânı açtı:Matbaacı,Baskıcı;Koşu yarışı düzenliyor:Spor Kulübü,Belediyesi;Yaz okulu açıyor:Okulu,Spor Kulübü,Belediyesi;Mezuniyet tişörtü bastıracak:Okulu,Öğrenci Yurdu;Futbol turnuvası düzenliyor:Spor Kulübü,Belediyesi;Konser ekibini giydiriyor:Organizasyon;Yaz indirimine hazırlanıyor:Mağazacılık,Outlet,Çarşısı;Okul sezonuna hazırlanıyor:Ayakkabıcı,Mağazacı;Kışlıkları diziyor:Ayakkabıcı,Mağazacı;Öğrencilere dağıtacak:Belediyesi,Okulu,Yardımlaşma Derneği;Halk oyunları ekibini giydiriyor:Kültür Evi,Okulu;Yürüyüş kulübü kurdu:Spor Kulübü,Kültür Evi;İşçilerine iş ayakkabısı alıyor:Sanayi,İnşaat,Ticaret;Garson ayakkabısı alıyor:Lokantaları,Otelleri;Sezon sonu indirimi yapacak:Mağazacılık,Outlet,Çarşısı;Bayram öncesi vitrin yapıyor:Çeyizci,Halıcı,Mağazacı;Kilim müzesi açtı:Halıcı,Koleksiyoncu;Pansiyonunu yeniliyor:Pansiyoncu,Otelci;Cami halısını yeniliyor:Cami Derneği;Kütüphanesine serecek:Okulu,Kültür Evi,Belediyesi;Köy odasını döşüyor:Muhtarlığı,Kültür Evi;Otel koridorlarını kaplıyor:Otelleri;Düğün salonu açıyor:Düğün Salonları,Organizasyon;Fuar standına serecek:Organizasyon,Fuarcılık;Tiyatro salonunu yeniliyor:Sahne,Organizasyon;Kafe açıyor:Kahveci,Pastacı;Berber dükkânını yeniliyor:Berber;Diş kliniği açtı:Diş hekimi;Bekleme salonunu yeniliyor:Hastanesi,Belediyesi;Dinlenme odası yapıyor:Hastanesi,Öğrenci Yurdu,Huzurevi;Örnek daireyi döşüyor:İnşaat,Yapı;Dizi seti kuruyor:Film,Yapım;Yeni mağazasını açıyor:Mağazacılık,Ev ve Yaşam;Kiralama işine giriyor:Esnaf,Bisikletçi;Kampüste kullanacak:Üniversitesi,Öğrenci Yurdu;Zabıta ekibine alıyor:Belediyesi;Sahil yolunda kiralayacak:Belediyesi;Kurye ekibini büyütüyor:Kurye,Dağıtım;Fabrika içinde kullanacak:Sanayi;Turistlere kiralayacak:Kiralama,Turizm;Güvenlik ekibine alıyor:Güvenlik;Dondurmacı açıyor:Pastacı,Büfeci;Balıkçı dükkânı açtı:Balıkçı;Öğrenci odalarına koyacak:Öğrenci Yurdu;Aşı dolabı olarak kullanacak:Hastanesi,Sağlık Ocağı;İhtiyaç sahibine verecek:Belediyesi,Yardımlaşma Derneği;Yeni sitede her daireye koyacak:İnşaat,Yapı;Otel odalarına alıyor:Otelleri;Evlilik paketi kampanyası yapıyor:Mağazacılık,Ev ve Yaşam,Çarşısı;Dükkân açıyor:Telefoncu,Bayi;Başarılı öğrencilere verecek:Üniversitesi,Belediyesi,Okulu;Saha ekibine dağıtacak:Orman İşletmesi,Belediyesi,Sulama Birliği;Uzaktan eğitim için alıyor:Üniversitesi,Okulu;Kurye ekibine alıyor:Kurye,Dağıtım;Yılbaşı kampanyası yapıyor:Teknoloji,Bayilik;Hasada yetişmesi lazım:Çiftçi;Eskisi tarlada kaldı:Çiftçi;Pancar sezonuna hazırlanıyor:Çiftçi;Üyelerine ortak alıyor:Kooperatifi,Ziraat Odası,Sulama Birliği;Yol kenarlarını temizleyecek:Belediyesi;Uygulama bahçesinde kullanacak:Üniversitesi,Ziraat Lisesi;Zeytinlik satın aldı:Tarım,Gıda,Holding;Tarla kiralama işine giriyor:Tarım,Kiralama;Tarım fuarında sergileyecek:Bayilik,Fuarcılık;Orman yangınlarını izleyecek:Orman İşletmesi;Arama kurtarmada kullanacak:Arama Kurtarma Derneği;Tarım arazisini haritalayacak:Ziraat Odası,Üniversitesi;Deprem bölgesini inceleyecek:Üniversitesi,Arama Kurtarma Derneği;Baraj ve suyolunu izleyecek:Sulama Birliği;Harita çekimi yapacak:Haritacılık,Teknoloji;Boru hattını izleyecek:Enerji;Kıyı güvenliğinde kullanacak:Güvenlik,Denizcilik;Teknoloji fuarında sergileyecek:Teknoloji,Fuarcılık;Uzak köylere ilaç taşıyacak:Sağlık,Lojistik;Galerisini dolduruyor:Galerici;Taksi durağını yeniliyor:Taksici;Sürücü kursu açıyor:Sürücü hocası;Zabıta araçlarını yeniliyor:Belediyesi;Çekilişle bağış topluyor:Yardımlaşma Derneği;Hasta taşımada kullanacak:Hastanesi,Belediyesi;Kiralama filosunu büyütüyor:Filo,Kiralama;Havalimanında kiralayacak:Filo,Kiralama;Düğün arabası kiralıyor:Kiralama,Organizasyon`.split(';').map(x=>{const[a,b]=x.split(':');return[a,b.split(',')]}));
const ANL={};for(const k in ANE)ANL[k]=ANE[k].split(/[|\n]/).map(x=>x.split(';'));
// 2027 ramazanı şubatın ilk haftasında başlar, her yıl 11 gün erkene gelir
const raG=d=>((37-11*Math.floor(d/360)-d%360)%360+360)%360,ayOk=(a,d=S.d)=>!a||(a=='R'?raG(d)<=30:a=='B'?raG(d-30)<=20:a.split(',').includes(1+Math.floor(d/30)%12+''));
AFS.b=L_('Kimya|Plastik|Kâğıt|Ambalaj|Ticaret|Tedarik|Sanayi');AES.b=L_('Usta|Esnaf|Bakkal|Matbaacı|Nalbur|Çiftçi');AKU.b=L_('Belediyesi|Kooperatifi|Okulu|Hastanesi|Yurdu|Üniversitesi');AFS.n=L_('Makine|Sanayi|Mühendislik|Otomasyon|Ticaret|Taahhüt');AES.n=L_('Usta|Esnaf|Çiftçi|Tamirci|Atölyeci');AKU.n=L_('Belediyesi|Üniversitesi|Hastanesi|Meslek Lisesi|Kooperatifi|Sanayi Sitesi');AFS.c=L_('Yapı Market|İnşaat|Sanayi|Metal|Ticaret|Tedarik|Taahhüt');AES.c=L_('Nalbur|Hırdavatçı|Züccaciyeci|Usta|Tesisatçı|Esnaf');AKU.c=L_('Belediyesi|Kooperatifi|Okulu|Hastanesi|Sanayi Sitesi|Yurdu');
const firma=(r,g,l=AFS[g])=>ADI[r]?rnd(ADI[r][1])+' '+rnd(ADI[r][2]):rnd(r=='k'&&Math.random()<.6?AFK:AFI)+' '+rnd(l);
// adı ve sebebi son görülenlerden farklı seçer
function taze(f,k,n){const l=S[k]=S[k]||[];let x=f();for(let i=0;i<30&&l.includes(x);i++)x=f();S[k]=[x,...l].slice(0,n);return x}
function alici(mk,p,n,v){const g=P[p].g;if(ADI[mk]){const[s,k,t]=ADI[mk];return{who:taze(()=>{const y=rnd(s);return Math.random()<.4?y+'’'+'dan '+rnd(k):y+' '+rnd(t)},'wl',30).replace(/^(.*)’dan /,(m,y)=>y+'’'+ek4(y)+' '),nd:taze(()=>rnd(ADN[g]),'nl',12)}}
 const aile=g=='g'?v<6e4:n<=(AAC[p]||0),l=ANL[g=='g'?AIK.split(' ').includes(p)?'ik':'mu':p].filter(x=>(x[0]!='A'||aile)&&ayOk(x[2])),nd=taze(()=>{const oz=l.filter(x=>x[2]);return rnd(oz.length&&Math.random()<.35?oz:l)[1]},'nl',12),t=l.find(x=>x[1]==nd)[0];
 return{nd,who:taze(()=>t=='A'?rnd(ASO)+' ailesi':t=='E'?rnd(ANR[nd]||AES[g])+' '+rnd(AKI):t=='K'?rnd(AYE)+' '+rnd(ANR[nd]||AKU[g]):firma(mk,g,ANR[nd]),'wl',30)}}
// ayrılma eki: Berlin’den, Moskova’dan, Kazan’dan
const ek4=s=>{if(s=='Manchester')return'dan';const u=(s.toLocaleLowerCase('tr').match(/[aıoueiöü]/g)||['a']).pop();return(/[çfhkpsşt]$/.test(s)?'t':'d')+('aıou'.includes(u)?'an':'en')};
const board=()=>Math.min(9,3+Math.ceil(prods().length*1.5)+Math.floor(S.hq.paz/2));
const mks=p=>[...new Set([...locs(p).map(l=>C[l.c].r),...Object.keys(MK).filter(k=>S.lic[k])])];
const round5=n=>n>500?Math.round(n/50)*50:n>50?Math.round(n/10)*10:n>20?Math.round(n/5)*5:Math.max(1,Math.round(n));
function newOff(o={}){const ps=prods();if(!ps.length)return;const cnt=p=>S.os.filter(o=>!o.on&&o.p==p).length;ps.sort((a,b)=>cnt(a)-cnt(b)||Math.random()-.5);const p=o.p||ps[0],fs=ofP(p),f=rep(p),m=mks(p),home=C[f.c].r,mk=o.mk||(Math.random()<.5?home:rnd(m)),b=S.dm[p+mk]??demM(f,mk)*.4,u=uv(p);
 const dy=Math.max(P[p].R/P[p].w/30,fs.reduce((a,x)=>a+Math.max(capM(x),P[p].R/P[p].w)/30,0)),big=mk==home?1:1.6,n=o.n||round5(Math.min(b,Math.max(dy*(.5+Math.random()*3)*big,stk(p)*(.15+Math.random()*.6)))/u);if(n*u>b)return;S.dm[p+mk]=b-n*u;
 const tm=o.n?0:rnd([0,0,2,4]),pf=o.pf||(.92+Math.random()*.2+tm*.012)*(1+(bufM('dem')-1)*.3),cur=MK[mk][1],q=n*u,v=q*priceF(f,mk)*pf/(cur=='try'?1:S.kr[cur]);
 const jv=cur=='try'?v:v*S.kr[cur];S.os.push({id:S.nid++,p,mk,...alici(mk,p,n,jv),n,q,got:0,v,cur,pf,tm:mk==home||cur=='try'?tm:MK[mk][7]+(tm>2?2:0),t:2+Math.floor(Math.random()*3),due:3+Math.floor(Math.random()*3)+(q/dy>4?3:0),on:0})}
function market(q){for(const p of prods())for(const mk of mks(p)){const f=rep(p),D=demM(f,mk);S.dm[p+mk]=Math.min(D*.4,(S.dm[p+mk]??D*.4)+D/30*q)}
 S.oq=Math.min(8,S.oq+q*6);while(S.oq>=1){S.oq--;if(S.os.filter(o=>!o.on).length<board())newOff()}}
// günün bir parçası (q: 0-1): üretim, satış, inşaat
function flow(q){const broke=S.cash<-ekh();if(!broke)yanAl();S.en=Math.min(100,S.en+100*q);
 for(const f of S.fs){
  if(f.b){if(f.b.on){f.b.t-=q;if(f.b.t<=1e-6){f.b.on=0;f.b.st++;if(f.b.st>=ST.length){const self=f.b.self;f.b=null;f.w=self?0:P[f.p].w;if(self)S.me=f.id;f.ma=S.d;hmY(f);if(!gone)snd('big');say(C[f.c].ad+' '+(f.p=='iha'?'İHA':P[f.p].ad.toLocaleLowerCase('tr'))+' fabrikası üretime başladı')}else say(C[f.c].ad+': '+ST[f.b.st-1][0]+' tamam')}}if(!f.own&&f.b)owe('kira',rentM(f)/30*q,fN(f));continue}
  if(f.up){f.up.t-=q;if(f.up.t<=1e-6){const u=f.up;f.up=null;if(u.k=='n')f.n++;else if(u.k=='au')f.au++;else if(u.k=='rb'){const a=need(f);f.rb=(f.rb||0)+1;u.x=rbAz(f,a-need(f))}else if(u.k=='mk'){f.q=u.q;f.z=0;f.bk=0}else if(u.k=='b'){f.w=u.w;f.mo=70;hmY(f)}else if(u.k=='p'){hdSat(f);const g=GOF[f.p],m=f.hm*rW(f.p)*mv(f);f.p=u.p;f.kp=0;if(S.sa)delete S.sa[f.id];f.yk=0;f.st=0;f.ym=f.yc=0;f.pk={};f.pc={};if(GOF[f.p]==g)f.hm=m/(rW(f.p)*mv(f));else f.hm=f.hc=f.ko=f.kl=0;hmY(f);f.kn={};f.w=Math.min(f.w,kad(f))}say(C[f.c].ad+': '+(u.k=='n'?'yeni hat devrede':u.k=='au'?'otomasyon devrede':u.k=='rb'?'robot çalışmaya başladı'+(u.x?', '+u.x+' işçinin işini yapıyor':''):u.k=='mk'?'yeni makineler devrede':u.k=='b'?low(P[f.p].ad)+' bandı hazır, kadrosu işe başladı':'yeni ürüne geçildi'))}}
  const p=P[f.p],stMax=stM(f),T=f.td;
  f.why=f.dr?'Durduruldu':f.bk>0?'Makine tamirde':f.up?.k=='p'?'Ürün değişiyor':f.up?.k=='mk'?'Makine değişiyor':f.up?.k=='b'?'Bant kuruluyor':!staff(f)?'Çalışan yok':broke?'Para bitti':!f.oto&&f.hm<1?'Hammadde bitti':!f.oto&&!yK(f)&&f.ym<1?'Yan malzeme bitti':avP(f)<1?'Parça bitti':S.kt&&supL(f,dayR(f)/20)<.01?'Tedarik gelmedi':'';
  if(!f.why){const sh=tasSh(f),own=capM(f)/30*(1-sh)*q,hs=Math.min(1,avl(f)/(own||1)),ro=Math.min(hs,Math.max(0,stMax-f.st)/(own||1));make(f,own*ro*supL(f,own*ro));f.low=hs<1?1:0;f.full=f.st>=stMax*.99?1:0;if(sh){const x=S.tas.fee/S.tas.T*q;cg('fas',x,S.tas.who);add(f,'fas',x);S.all+=x}}
  else if(tasSh(f))S.tas.miss=(S.tas.miss||0)+q;
  if(!(f.kp>1))for(const d of S.deals)if(d.oto&&d.f==f.id&&d.k!='m')for(const[x,v]of pull(f.p,C[f.c].r,Math.min(d.v/30*q,Math.max(0,dlW(d))),0,f.id)){d.got+=v;if(x.d?.t=='tas'){const t=v*d.pf*tsh();owe('depo',t,d.who+' sözleşmesi');add(f,'tr',t)}}
  if(f.st>stMax)f.st=stMax}
 for(const o of S.os)if(o.on&&!o.ok)fill(o);
 const n=nowT();for(const s of S.sh)if(s.d<=n+1e-6){{const n=(s.who||MK[s.mk][0])+(s.p?', '+amt(s.p,s.q)+' '+pAd(s.p):'');if(s.cur=='try')cg('sat',s.v,n);else if(S.auto)cg('sat',s.v*S.kr[s.cur]*.985,n);else{S.w[s.cur]+=s.v;kay('sat',0,n+'. Döviz hesabına',fx(s.cur,s.v))}}if(!gone)snd('buy');say((s.who||MK[s.mk][0])+' ödedi, +'+fx(s.cur,s.v))}
 S.sh=S.sh.filter(s=>s.d>n+1e-6);S.os=S.os.filter(o=>!o.ok);depots(q);areas(q);market(q)}
// malı yapar, hammadde ve elektriği öder
function make(f,own){const p=P[f.p];own=Math.min(own,avl(f));const ec=own*p.en*bufM('en');let rc=0;
 const al=(s,m,k,pr,n)=>{const t=Math.min(own,f[s]);if(t>0){const v=f[m]*t/f[s];f[s]-=t;f[m]-=v;rc+=v}if(own-t>1e-6){const v=(own-t)*pr*OTO*(s=='hm'?ktM(GOF[f.p]):1);owe(k,v,n);rc+=v}};
 {const t=Math.min(own,f.hm),o=f.hm>0?t*Math.min(1,(f.ko||0)/f.hm):0;f.ko=Math.max(0,(f.ko||0)-o);if(own>0)f.kl=(f.kl||0)+(o/own-(f.kl||0))*Math.min(1,own/(dayR(f)*4))}
 al('hm','hc','ham',mP(f),fN(f)+', sürekli tedarik');al('ym','yc','yan',yP(f),fN(f)+', sürekli tedarik');
 if(PRS[f.p]){let k=0,z=0;for(const[q,n]of PRS[f.p]){const v=own*prV(f,n,q),[t,y]=prAl(f,q,v);rc+=y;k+=t;z+=v}f.yk=(f.yk||0)+(k/(z||1)-(f.yk||0))*Math.min(1,own/(dayR(f)*5))}
 owe('en',ec,fN(f));add(f,'raw',rc);add(f,'en',ec);f.st+=own;f.td.made=(f.td.made||0)+own;f.td.cost=(f.td.cost||0)+rc+ec}
// hm ana hammadde, ym yan malzeme: ikisi de "kaç ₺'lik mal çıkar" diye tutulur. yo: yan malzeme kendiliğinden gelir
// yan malzeme müdürü (S.ymd) ya da bu işe bakan depo müdürü: eldeki ana hammaddeye yetecek kadar alır, en çok 7 günlük
const YOM=38e3,yMg=()=>!!(S.ymd||S.lo.mg&&S.lo.tk.yan),yK=f=>f.yo||yMg();
function yanAl(){if(!yMg())return;for(const f of open_()){if(f.oto||f.up?.k=='p'||f.up?.k=='b')continue;const d=dayR(f),h=Math.min(d*7,S.rw.some(a=>!(a.b>0)&&!a.dk&&GOF[a.p]==GOF[f.p])?d*7:f.hm),x=h-f.ym,v=x*yP(f);if(h<1||f.ym>=Math.min(d,h*.5)||S.cash<v)continue;
 const n=fN(f)+' için '+yanL(f,x).map(([ad,m,b])=>mik(m,b)+' '+low(ad)).join(', ');cg('yan',-v,n);mj('yan',n,-v);f.ym+=x;f.yc+=v}}
const OTO=1.05,dayR=f=>Math.max(capM(f),P[f.p].R/P[f.p].w*C[f.c].sk*f.q)/30,avl=f=>Math.min(f.oto?Infinity:f.hm,f.oto||yK(f)?Infinity:f.ym,avP(f)),hmD=f=>f.hm/dayR(f),ymD=f=>f.ym/dayR(f),rawD=f=>yK(f)?hmD(f):Math.min(hmD(f),ymD(f)),
 fN=f=>P[f.p].ad+', '+C[f.c].ad,rOut=f=>['Hammadde bitti','Yan malzeme bitti','Parça bitti','Tedarik gelmedi'].includes(f.why),
 bt=f=>yK(f)||ymD(f)>hmD(f)+2?'m':hmD(f)>ymD(f)+2?'y':'b', // hangisi eksik: ana (m), yan (y), ikisi (b)
 rawC=(f,d,t=bt(f))=>dayR(f)*d*((t!='y'?mP(f)*ktM(GOF[f.p]):0)+(t!='m'?yP(f):0))*(d>=15?.95:1);
// tedarik sorunu varken en çok kaç günlük alınır
const ktD=(f,d)=>bt(f)=='y'?d:ktX(GOF[f.p])=='gec'?0:ktX(GOF[f.p])=='kit'?hmD(f)>=3?0:Math.min(3,d):d;
// sorundan etkilenen fabrikalar ve işleyen alanlar; kendi malı yeten etkilenmez
const ktF=(g=S.kt?.g)=>g?g.startsWith('p.')?prK(g.slice(2))<.9?prL(g.slice(2)):[]:rCov(g)<.9?rUse(g).filter(staff):[]:[],ktI=(g=S.kt?.g)=>g&&!g.startsWith('p.')&&rCov(g)<.9?rIsl(g):[];
function ktDay(){const k=S.kt;if(k){if(k.w>0){if(--k.w<=0&&!gone)say(ktA(k.g)+': '+KTT[k.k][0]+' başladı')}else if(--k.t<=0){say(ktA(k.g)+' piyasası normale döndü');S.kt=null;S.ktd=S.d}return}
 if(gone||S.tut||S.d<25||S.d-(S.ktd||0)<15||S.ev!==null||Math.random()>.08)return;
 const l=[...new Set([...open_().filter(staff).flatMap(f=>[GOF[f.p],...(PRS[f.p]||[]).map(x=>'p.'+x[0])]),...S.rw.filter(a=>!(a.b>0)&&srcK(a)).map(a=>srcK(a)[0])])];if(!l.length)return;ktGo(l[Math.floor(Math.random()*l.length)],['zam','kit','gec'][Math.floor(Math.random()*3)])}
function ktGo(g,k){S.kt={g,k,w:2,t:KTT[k][2]};const n=ktF().length+ktI().length;if(!n){say(ktA(g)+': '+KTT[k][0]+' var, kendi malın yettiği için seni etkilemiyor');return}
 dlg(ktA(g)+': '+KTT[k][0],`<p>2 gün sonra başlayacak, ${KTT[k][2]} gün sürecek. ${KTT[k][1]}</p><p>Etkilenen: ${[...new Set([...ktF().map(f=>P[f.p].ad),...ktI().map(a=>RG[GOF[a.p]][6])])].join(', ')}. Şimdi stok yaparsan ya da kendin üretirsen rahat edersin.</p>`,[['Stok yap','kts'],['Tamam','x','alt']])}
/* kira zammı: kiralık fabrika ve araziye üç ayda bir, taşeron depoya da arada bir. Aynı anda tek zam konuşulur (S.kz) */
const KZG=90,kzA=()=>{if(S.kz?.k=='t')return{k:'t'};return S.kz&&kirL().find(z=>z.k==S.kz.k)},kzN=z=>z.t=='f'?P[z.o.p].ad+' fabrikası':RG[GOF[z.o.p]][6];
function kzYap(x=S.kz?.z){const z=kzA();S.kz=null;if(!z||!(x>0))return;if(z.k=='t'){S.tsz=Math.min(.05,(S.tsz||0)+.01);S.tsd=S.d;say('Taşeron depo payı '+tsP()+' oldu');return}z.o.km=Math.min(2.2,(z.o.km||1)*(1+x));z.o.kg=S.d;say(kzN(z)+' kirası %'+num(x*100)+' arttı')}
function kzDay(){if(gone)return;if(S.kz){if(--S.kz.t<=0)kzYap();return}const l=kirL().filter(z=>z.t!='i');for(const z of l)z.o.kg??=S.d;const ts=S.ds.some(d=>d.t=='tas')||S.rw.some(a=>(a.dp||0)>1);if(ts)S.tsd??=S.d;
 if(gone||S.tut||S.kt||S.ev!==null||S.d-(S.kzd||0)<12||Math.random()>.25)return;const o=l.filter(z=>S.d-z.o.kg>=KZG&&(z.o.km||1)<2.2).sort((a,b)=>a.o.kg-b.o.kg)[0];
 if(o){S.kzd=S.d;S.kz={k:o.k,z:(6+Math.floor(Math.random()*9))/100,t:4};dlg('Kiraya zam geldi',`<p>${kSah(o.o)}, ${low(kzN(o))} için %${num(S.kz.z*100)} zam istiyor. ${yer(o.o.c)}.</p><p>Kiran ayda ${tl(o.r)}, zamla ${tl(o.r*(1+S.kz.z))} olur.</p>`,[['Kabul et','kzk'],['Pazarlık yap','kzt','alt'],['Satın almaya bak','kza','alt']])}
 else if(ts&&S.d-S.tsd>=KZG&&(S.tsz||0)<.05){S.kzd=S.d;S.kz={k:'t',z:.01,t:4};dlg('Taşeron depoya zam geldi',`<p>Depocu payını ${tsP()} yerine %${num((tsh()+.01)*100)} yapmak istiyor.</p>`,[['Kabul et','kzk'],['Pazarlık yap','kzt','alt']])}}
const kadC=f=>{const g={...f,w:P[f.p].w,solo:0};return rawC(g,7)+fixM(g).wage*WK*2},RES=15e4;
function buyRaw(f,d,t=bt(f)){const x=dayR(f)*d,k=d>=15?.95:1;
 if(t!='y'){const v=x*mP(f)*ktM(GOF[f.p])*k;cg('ham',-v,fN(f)+' için '+hmA(f,x)+' '+low(RG[GOF[f.p]][0]));f.hm+=x;f.hc+=v}
 if(t!='m'){const v=x*yP(f)*k;for(const[ad,n,b,s]of yanL(f,x))cg('yan',-v*s,fN(f)+' için '+mik(n,b)+' '+low(ad));f.ym+=x;f.yc+=v}}
/* ---------- depolar: fabrikanın küçük deposu, satın alınan, yaptırılan ya da taşeron depo ---------- */
const PN=p=>Math.max(30,P[p].m2/6),pv=p=>P[p].R/PN(p),pal=(p,v)=>v/pv(p); // palet
const DS=[['Küçük depo',50,1,4],['Orta depo',200,3,5],['Büyük depo',1000,8,7],['Lojistik merkezi',8000,30,10]],tsh=()=>.07+(S.tsz||0),tsP=()=>'%'+num(tsh()*100);
/* depoya gelen işler: başkasının malını günlük ücretle saklamak ve depodan kendisi alan müşteri */
const eU=d=>(d.em||[]).reduce((a,e)=>a+e.pl,0),eMax=d=>d.t=='tas'?0:Math.floor(Math.max(Math.min(40,DS[d.k][1]),DS[d.k][1]*d.w/DS[d.k][2])),eRoom=d=>Math.floor(Math.min(eMax(d)-eU(d),dCap(d)-dUse(d))+1e-6);
const eDay=d=>(d.em||[]).reduce((a,e)=>a+e.fee,0)*Math.min(1,eMax(d)/(eU(d)||1)),eRate=c=>1.2*(C[c].rent*4.6+360)/30,myD=()=>okD().filter(d=>d.t!='tas');
const EW=['Mobilyacı Selim','Kitapçı Derya','Nalbur Kemal','İnternet mağazası','Fuar şirketi','Züccaciyeci Aysel','Oyuncakçı Tarık','İthalatçı Murat','Beyaz eşya bayisi','Kooperatif','Saatçi Rıza','Antikacı Pervin','Bisikletçi Hakan','Çiçekçi Sultan','Matbaacı İlyas','Kampçı Ferhat','Müzik evi','Tiyatro topluluğu','Düğün organizasyonu','Kırtasiyeci Gönül','Eczane deposu','Yayınevi','Spor salonu','Arıcı Dursun','Tekne sahibi Turgut','Halıcı Necati','Seracı Meryem','Sirk ekibi','Taşınan aile','Film ekibi','Lastikçi Bekir','Zeytinci Fadime'],EG=['Mobilya','Kitap','Hırdavat','Kargo kolisi','Fuar standı','Cam eşya','Oyuncak','İthal koli','Beyaz eşya','Çuval','Duvar saati','Antika','Bisiklet','Saksı ve toprak','Kâğıt','Kamp malzemesi','Enstrüman','Sahne dekoru','Masa ve sandalye','Defter ve kalem','Tıbbi malzeme','Dergi','Spor aleti','Boş kovan','Tekne malzemesi','Halı','Fide kasası','Sirk çadırı','Ev eşyası','Set malzemesi','Lastik','Boş teneke'];
function newEm(d){const i=Math.floor(Math.random()*EW.length),pl=Math.max(4,round5((Math.random()<.35?40:Math.max(40,eMax(d)*.8))*(.12+Math.random()*.3))),T=7+Math.floor(Math.random()*18),pf=.82+Math.random()*.36-(T>18?.04:0);S.di.push({id:S.nid++,d:d.id,i,pl,T,pf,fee:pl*eRate(d.c)*pf,t:3+Math.floor(Math.random()*3)})}
function takeEm(o){const d=dOf(o.d);if(!d||eRoom(d)<o.pl)return 0;(d.em=d.em||[]).push({id:o.id,i:o.i,pl:o.pl,T:o.T,t:o.T,fee:o.fee});S.di=S.di.filter(x=>x!=o);return 1}
function newKp(d){const mk=C[d.c].r,l=Object.keys(d.st).filter(p=>pal(p,d.st[p])>=1);if(!l.length||S.os.some(o=>o.kp==d.id&&!o.on))return;const p=rnd(l),u=uv(p),b=S.dm[p+mk]??demM(rep(p),mk)*.4,n=round5(Math.min(b,d.st[p]*(.2+Math.random()*.5))/u),q=n*u;if(q>b||q>d.st[p])return;S.dm[p+mk]=b-q;const pf=.95+Math.random()*.12;
 S.os.push({id:S.nid++,p,mk,kp:d.id,...alici(mk,p,n,q),n,q,got:0,v:q*priceF(rep(p),mk)*pf,cur:MK[mk][1],pf,tm:0,t:3+Math.floor(Math.random()*2),due:3,on:0})}
function emDay(){for(const d of myD()){const x=eDay(d);cg('em',x,C[d.c].ad+' deposu');S.emw+=x;S.all+=x;for(const e of d.em||[])if(--e.t<=0)say(EW[e.i]+' malını aldı, depoda '+num(e.pl)+' palet yer açıldı');d.em=(d.em||[]).filter(e=>e.t>0);if(!S.tut){if(S.di.filter(o=>o.d==d.id).length<3&&Math.random()<.4)newEm(d);if(Math.random()<.35)newKp(d)}}
 S.di=S.di.filter(o=>--o.t>0&&dOf(o.d))}
const depC=(c,k,t)=>{const m=DS[k][1]*1.2,h=m*(C[c].rent*45*bx(c)+4000);return t=='al'?h:t=='yap'?m*2800+(arM(c)>=m?0:m*LP(c)*1.1):0};
// kendi alanlarından çıkıp depoya konan hammadde (a.od), deponun en çok yarısını kaplar
const rDo=a=>{let t=0;for(const k in a.od||{})t+=a.od[k];return t},rEl=a=>a.st+(a.dp||0)+rDo(a),rPl=(p,v)=>{const g=RG[GOF[p]];return v/g[3]/PLT[g[2]]},dRw=d=>{let t=0;for(const a of S.rw)if(a.od?.[d.id])t+=rPl(a.p,a.od[d.id]);return t},
rwKoy=a=>{for(const d of okD().filter(d=>d.t!='tas'&&(C[d.c].yd||0)==(C[a.c].yd||0)).sort((x,y)=>(y.id==S.mrk)-(x.id==S.mrk)||duz(a.c,x.c)-duz(a.c,y.c))){if(a.st<1)break;const q=Math.min(a.st,Math.max(0,Math.min(dCap(d)-dUse(d),dCap(d)*.5-dRw(d)))/rPl(a.p,1));if(q<1)continue;a.st-=q;(a.od??={})[d.id]=(a.od[d.id]||0)+q;owe('nak',q*rDst(a.c,d.c),RG[GOF[a.p]][0]+', depona')}},
rwCek=(a,x,to)=>{let t=0,tr=0;for(const k in a.od||{}){const d=dOf(k),y=Math.min(a.od[k],x-t);if(y>0){a.od[k]-=y;t+=y;tr+=y*rDst(d?d.c:a.c,to)}if(a.od[k]<1e-6)delete a.od[k]}return[t,tr]};
/* S.hd: dışarıdan alınıp depoda duran hammadde. {f fabrika, d depo, x ana malzeme, c bedeli, y yan malzeme, yc bedeli}; x ve y f.hm gibi "kaç ₺'lik mal çıkar" */
const HDG=30,HDI=.92,hdL=f=>(S.hd||[]).filter(e=>e.f==f.id),hdP=(f,x,y)=>rPl(f.p,x*rW(f.p)*mq(f))+pal(f.p,y)*.3,hdU=d=>(S.hd||[]).reduce((a,e)=>{const f=e.d==d.id&&fO(e.f);return a+(f?hdP(f,e.x,e.y):0)},0),hdX=(f,k='x')=>hdL(f).reduce((a,e)=>a+e[k],0);
const hdN=(f,g=HDG)=>{const x=dayR(f)*g,y=yK(f)?0:x;return{x,y,p:hdP(f,x,y),v:x*mP(f)*ktM(GOF[f.p])*HDI+y*yP(f)*HDI}}, // g günlük alım: miktar, palet, bedel
 hdS=(f,d)=>Math.min(HDG,Math.floor((dCap(d)-dUse(d))/hdN(f,1).p)), // depoya kaç günlük sığar
 hdD=f=>okD().filter(d=>d.t!='tas'&&(C[d.c].yd||0)==(C[f.c].yd||0)&&hdS(f,d)>=5).sort((a,b)=>(b.id==S.mrk)-(a.id==S.mrk)||duz(f.c,a.c)-duz(f.c,b.c))[0];
function hdAl(f,d){const g=hdS(f,d),n=hdN(f,g),x=n.x*mP(f)*ktM(GOF[f.p])*HDI,y=n.y*yP(f)*HDI;cg('ham',-x,fN(f)+' için '+hmA(f,n.x)+' '+low(RG[GOF[f.p]][0])+', depoya');if(y)cg('yan',-y,fN(f)+' için '+g+' günlük yan malzeme, depoya');
 const e=hdL(f).find(e=>e.d==d.id);if(e){e.x+=n.x;e.c+=x;e.y+=n.y;e.yc+=y}else(S.hd??=[]).push({f:f.id,d:d.id,x:n.x,c:x,y:n.y,yc:y});hdDay()}
// fabrikada 3 günlükten az kalınca depodan 7 güne tamamlanır, taşıması ay sonunda ödenir
function hdDay(){for(const e of S.hd||[]){const f=fO(e.f),d=dOf(e.d);if(!f){e.x=e.y=0;continue}if(f.b||!d)continue;const r=dayR(f);let v=0;
 for(const[k,c,h,m]of[['x','c','hm','hc'],['y','yc','ym','yc']])if(f[h]<r*3&&e[k]>0){const t=Math.min(e[k],r*7-f[h]),b=e[c]*t/e[k];f[h]+=t;f[m]+=b;e[k]-=t;e[c]-=b;v+=b}
 if(v>0){const t=v*rDst(d.c,f.c)*(d.id==S.mrk?.75:1);owe('nak',t,'Depodan hammadde, '+fN(f));add(f,'tr',t)}}
 S.hd=(S.hd||[]).filter(e=>e.x>1||e.y>1)}
// ürün değişir ya da fabrika kapanırsa depodaki malzemesi %20 eksiğine geri verilir
function hdSat(f){const v=hdL(f).reduce((a,e)=>a+e.c+e.yc,0);if(v>0){cg('mal',v*.8,'Depodaki hammadde geri verildi, '+fN(f));S.hd=S.hd.filter(e=>e.f!=f.id)}}
const dUse=d=>hdU(d)+dRw(d)+Object.entries(d.st).reduce((a,[p,v])=>a+pal(p,v),0)+S.tp.reduce((a,t)=>a+(t.d==d.id?pal(t.p,t.q):0),0)+eU(d),dCap=d=>d.t=='tas'?150:DS[d.k][1],dN=d=>d.t=='tas'?0:DS[d.k][2],dV=d=>d.t=='tas'?0:depC(d.c,d.k,'al')*.6;
const okD=()=>S.ds.filter(d=>!(d.b>0)),dOf=i=>S.ds.find(d=>d.id==i);
const dWage=d=>d.w*wage(C[d.c]),LOM=45e3,vCost=()=>S.vs.reduce((a,v)=>a+VH[v.k][2]*.006*GDR,0),depL=()=>[['dmaas',S.ds.reduce((a,d)=>a+dWage(d),0)],['mud',S.lo.mg?LOM:0,'Depo ve satış müdürü'],['mud',S.ymd?YOM:0,'Yan malzeme müdürü'],['arac',vCost()],['amaas',S.rw.reduce((s,a)=>s+(a.b>0?0:a.w*wage(C[a.c])),0)],['akira',S.rw.reduce((s,a)=>s+rLs(a),0)],['abakim',S.rw.reduce((s,a)=>s+(a.b>0?0:rI(a.p,a.n)*.005*GDR),0)]],depM=()=>S.ds.reduce((a,d)=>a+dWage(d),0)+(S.lo.mg?LOM:0)+(S.ymd?YOM:0)+vCost()+rwM();
function newDep(c,k,t){S.ds.push({id:S.nid++,c,k,t,w:0,st:{},b:t=='yap'?DS[k][3]:0,n:Math.max(0,...S.ds.filter(d=>d.c==c).map(d=>d.n||1))+1})}
/* araçlar: aktarma ve yurt içi sevkiyat */
const VH=[['İkinci el kamyonet',8,65e4],['Kamyonet',12,15e5],['Kamyon',28,34e5],['Tır',60,65e5]];
const freeV=()=>S.vs.filter(v=>v.b<=nowT()+1e-6).sort((a,b)=>VH[b.k][1]-VH[a.k][1]),moveC=(f,q,u=0)=>Math.max(400,q*P[f.p].wt*.2)*DUZ[u][1];
// uzaklık basamağı: [ad, taşıma çarpanı, yol günü]
const DUZ=[['Aynı ilde',1,.1],['Aynı bölgede',1.6,.2],['Başka bölgede',2.4,.35],['Deniz ya da sınır ötesinde',5,.9]],duz=(a,b)=>ilOf(a)==ilOf(b)?0:C[a].r!=C[b].r?3:C[a].bl==C[b].bl?1:2,
// malın gideceği depolar, en ucuzu önde. f.dd: seçilen depo, 0 merkez depo, yoksa en yakın, -2 hep en yakın, -1 kendiliğinden gönderme. Yurt dışıyla arası ancak elle seçilince
mrkD=()=>S.mrk?S.ds.find(d=>d.id==S.mrk&&d.t!='tas'&&!(d.b>0)):null,depF=f=>{const s=d=>d.id==f.dd?-9:d.id==S.mrk&&!f.dd?-5:duz(f.c,d.c)+(d.t=='tas'?.5:0);return okD().filter(d=>d.id==f.dd||(C[d.c].yd||0)==(C[f.c].yd||0)).sort((a,b)=>s(a)-s(b))};
// fabrikadan depoya bir sefer: boş araç varsa onunla, yoksa nakliyeciyle
const trip=f=>{const d=depF(f).filter(d=>dCap(d)-dUse(d)>=Math.min(1,dCap(d)*.02))[0];if(!d||f.st<pv(f.p)*.05)return null;const u=duz(f.c,d.c),ta=d.t=='tas',v=ta?null:freeV()[0],q=Math.min(f.st,(dCap(d)-dUse(d))*pv(f.p),(v?VH[v.k][1]:28)*pv(f.p));return{d,v,q,u,g:ulk(f.c)==ulk(d.c)?DUZ[u][2]:ylT(ulk(f.c),ulk(d.c)),c:ulk(f.c)!=ulk(d.c)?ylC(f.p,ulk(f.c),ulk(d.c),q).t:ta&&!u?0:moveC(f,q,u)*(v?.25:1)*(ta||d.w>=dN(d)?1:1.25)*(d.id==S.mrk?.75:1)}}; // personeli eksik depoda yükü nakliyeci indirir
function move(f){const t=trip(f);if(!t)return 0;const g=t.g,a=ulk(f.c),b=ulk(t.d.c),n='Fabrikadan depoya, '+C[f.c].ad;if(a!=b){const c=ylC(f.p,a,b,t.q);if(S.cash<c.t)return 0;cg('nak',-c.n,n);cg('gumruk',-c.g,n)}else owe('nak',t.c,n);add(f,'tr',t.c);f.st-=t.q;if(t.v)t.v.b=nowT()+g*2;S.tp.push({v:t.v?t.v.id:0,f:f.id,d:t.d.id,p:f.p,q:t.q,b,s:nowT(),e:nowT()+g});return t.q}
function depots(q){const n=nowT(),sk=[];S.tp=S.tp.filter(t=>{if(t.e>n+1e-6)return 1;const d=dOf(t.d);if(d){d.st[t.p]=(d.st[t.p]||0)+t.q;if(kapB(t.f,t.p))saEk(t.f,t.q)}else sk.push(t);return 0});saDay();for(const t of sk)putIn(t.p,t.q,1,t.f,t.b||(fO(t.f)?ulk(fO(t.f).c):undefined));
 for(const d of S.ds)if(d.b>0&&(d.b-=q)<=1e-6){d.b=0;if(!gone)snd('big');say(C[d.c].ad+' deposu bitti')}
 if(S.ds.length)for(const f of open_()){if(f.dd==-1&&!f.kp)continue;for(let k=0;k<6&&f.st>stM(f)*.4;k++){const t=trip(f);if(!t||f.st<stM(f)*(!f.kp&&(t.u||t.d.t!='tas'&&t.d.w<dN(t.d))?.7:.4)||S.tp.filter(x=>x.f==f.id).length>4+t.u*4)break;if(!move(f))break}}}
// mal koyacak yer arar, sığmayan S.bek listesinde yer açılmasını bekler
// malın geldiği bant şu an satışa kapalı mı (ürünü değiştiyse mal artık onun değil), depoya giren kapalı malı yaz
const kapB=(i,p)=>{const f=i&&fO(i);return!!f?.kp&&f.p==p},saEk=(i,v)=>{(S.sa??={})[i]=(S.sa[i]||0)+v};
function putIn(p,v,dep,i,u){const z=kapB(i,p),F=()=>{for(const f of ofP(p)){if(u&&ulk(f.c)!=u||z&&f.id!=i)continue;const t=Math.min(v,Math.max(0,stM(f)-f.st));f.st+=t;v-=t}},D=()=>{for(const d of okD()){if(u&&ulk(d.c)!=u)continue;const t=Math.min(v,Math.max(0,dCap(d)-dUse(d))*pv(p));if(t>0){d.st[p]=(d.st[p]||0)+t;v-=t;if(z)saEk(i,t)}}};if(dep){D();F()}else{F();D()}if(v>(u?1e-6:1)){const b=S.bek.find(b=>b.p==p&&(b.k||0)==(z?i:0)&&b.u==u);if(b)b.v+=v;else S.bek.push({...z?{p,v,k:i}:{p,v},...u?{u}:{}})}return v}
// kapanan deponun malı: önce öteki depolar ve fabrikalar, sığmayanı toptancıya
function depBos(st,u){for(const p in st)if(st[p]>1){const b=S.bek.filter(b=>b.p==p).map(b=>({...b})),l=kpL(p).filter(f=>S.sa?.[f.id]>0),T=l.reduce((a,f)=>a+S.sa[f.id],0),n=Math.min(st[p],Math.max(0,T-dSt(p))),f=ofP(p)[0];let x=0;for(const[i,y]of l.map(f=>[f.id,n*S.sa[f.id]/T]))if(y>0){S.sa[i]-=y;x+=putIn(p,y,1,i,u)}if(st[p]>n)x+=putIn(p,st[p]-n,1,undefined,u);if(x>1){S.bek=[...S.bek.filter(b=>b.p!=p),...b];cg('sat',x*(f?priceF(f,C[f.c].r):1)*.8,'Toptancı, '+pAd(p))}}}
/* ---------- ülkeler arası sevkiyat ----------
 S.yl yoldaki mal {id,p,a,b,q,t gün,c ödenen,ks kapalı bantların payı,w gümrükte bekliyor}, S.yh düzenli parça hattı {p,a,b}.
 Mal çıkışta stoktan düşer, nakliye ve gümrük peşin, varınca önce parçayı kullanan fabrikalara (30 günlük), sonra o bölgenin depolarına girer */
const ylF=(p,a,b)=>({n:trP({p,c:a=='t'?MIR:ydC(a)},b,0),g:.6*(a=='t'?MK[b][5]:b=='t'?MK[a][5]:Math.max(MK[a][5],MK[b][5]))}), // 1 ₺'lik malın nakliyesi ve gümrüğü (gümrük maliyet bedelinden)
 ylC=(p,a,b,q)=>{const x=ylF(p,a,b),n=Math.max(2e3,q*x.n),g=q*x.g;return{n,g,t:n+g}},ylHi=(p,u)=>{const l=(S.yh||[]).filter(h=>h.p==p&&h.b==u).map(h=>ylF(p,h.a,u));return l.length?Math.min(...l.map(x=>x.n+x.g)):0},
 ylT=(a,b)=>a=='t'?MK[b][6]:b=='t'?MK[a][6]:Math.ceil((MK[a][6]+MK[b][6])*.6),
 ylAd=u=>u=='t'?'Türkiye':MK[u][0],ylD=u=>okD().filter(d=>ulk(d.c)==u),
 ylN=(f,p,g)=>Math.max(0,dayR(f)*g*prV(f,PRS[f.p].find(x=>x[0]==p)[1],p)-(f.pk?.[p]||0)), // fabrikanın g günlük parça eksiği
 ylW=(p,u)=>(S.yl||[]).reduce((s,x)=>s+(x.b==u&&x.p==p?x.q:0),0),
 ylNeed=(p,u)=>prL(p,u).reduce((s,f)=>s+ylN(f,p,30),0),
 ylR=(p,u)=>{const l=(S.yl||[]).filter(x=>x.b==u),g=[...new Set(l.map(x=>x.p))],used=g.reduce((s,k)=>s+pal(k,Math.max(0,ylW(k,u)-ylNeed(k,u))),0),free=ylD(u).reduce((s,d)=>s+Math.max(0,dCap(d)-dUse(d)),0);return Math.max(0,ylNeed(p,u)-ylW(p,u))+Math.max(0,free-used)*pv(p)}, // her parçanın fabrika yeri ayrı, depo paleti ortak
 ylB=p=>[...new Set(['t',...Object.keys(S.yg||{}),...open_().map(f=>ulk(f.c)),...okD().map(d=>ulk(d.c))])].filter(u=>prL(p,u).length||ylD(u).length); // malın gidebileceği bölgeler
// bölgenin stokundan q ₺ mal alır, önce satışa açık olan. Kapalı bantların payını döndürür
function ylAl(p,u,q){const l=locs(p).filter(l=>ulk(l.c)==u),z=kpD(p)/(dSt(p)||1),kap=y=>y.f?y.f.kp?1:0:z,T=l.reduce((s,y)=>s+y.o[y.k],0),A=l.reduce((s,y)=>s+y.o[y.k]*(1-kap(y)),0),g=A>0?Math.min(1,q/A):0,h=T-A>1e-9?Math.min(1,Math.max(0,q-A)/(T-A)):0,ks={};let D=0;
 for(const y of l){const v=y.o[y.k],x=v*kap(y)*h;y.o[y.k]=Math.max(0,v-v*(1-kap(y))*g-x);if(x>0){if(y.f)ks[y.f.id]=(ks[y.f.id]||0)+x;else D+=x}}
 if(D>0){const f=kpL(p).filter(f=>S.sa?.[f.id]>0),e=S.se?.[p]?.[0]||0,B=f.reduce((s,x)=>s+S.sa[x.id],0)+e;if(B>0){for(const x of f){const v=D*S.sa[x.id]/B;S.sa[x.id]-=v;ks[x.id]=(ks[x.id]||0)+v}if(e){S.se[p][0]-=D*e/B;ks.e=D*e/B}}}
 saDay();return ks}
const ylValid=(p,a,b)=>!!P[p]&&a!=b&&(a=='t'||!!YDU[a])&&(b=='t'||!!YDU[b]),ylMax=(p,a,b)=>ylValid(p,a,b)?Math.min(stkU(p,a),ylR(p,b)):0;
function ylGo(p,a,b,q){if(!ylValid(p,a,b)||!Number.isFinite(q)||!(q>1e-6)||q>ylMax(p,a,b)+1e-6)return 0;q=Math.min(q,ylMax(p,a,b));const c=ylC(p,a,b,q);if(S.cash<c.t)return 0;const n=ylAd(a)+' - '+ylAd(b)+', '+pAd(p);cg('nak',-c.n,n);if(c.g>0)cg('gumruk',-c.g,n);
 const ks=ylAl(p,a,q);(S.yl??=[]).push({id:S.nid++,p,a,b,q,t:ylT(a,b),c:c.t,ks});return q}
// varan mal. Fabrikaya giren parça, kendi bandından alınmış gibi iki tarafa da yazılır
function ylIn(s){const q0=s.q,u=s.c/q0;let v=s.q;for(const f of prL(s.p,s.b)){const x=Math.min(v,ylN(f,s.p,30));if(!(x>0))continue;(f.pk??={})[s.p]=(f.pk[s.p]||0)+x;(f.pc??={})[s.p]=(f.pc[s.p]||0)+x*(1+u);const g=ofP(s.p).find(g=>ulk(g.c)==s.a);if(g){add(g,'sale',x);g.td.sold=(g.td.sold||0)+x;g.td.sale=(g.td.sale||0)+x}v-=x}
 for(const d of ylD(s.b)){const x=Math.min(v,Math.max(0,dCap(d)-dUse(d))*pv(s.p));if(!(x>0))continue;d.st[s.p]=(d.st[s.p]||0)+x;v-=x;
  for(const i in s.ks||{}){const y=s.ks[i]*x/q0;if(i=='e'){if(S.fs.some(f=>f.p==s.p&&f.kp))((S.se??={})[s.p]??=[0,2])[0]+=y}else if(kapB(+i,s.p))saEk(i,y)}}
 const k=v/q0;s.q=v>1e-6?v:0;s.c*=k;for(const i in s.ks||{})s.ks[i]*=k;saDay();return q0-v}
const ylH=h=>{const n=prN(h.p,h.b)/30,var_=stkU(h.p,h.b)+prL(h.p,h.b).reduce((s,f)=>s+(f.pk?.[h.p]||0),0)+ylW(h.p,h.b);return{n,v:var_,d:n>0?var_/n:99,q:Math.min(n*14,Math.max(0,stkU(h.p,h.a)-prN(h.p,h.a)/6),ylR(h.p,h.b))}}; // günlük ihtiyaç, eldeki ve yoldaki, gönderilecek
function ylHat(p,a,b){if(!ylValid(p,a,b)||!PRK.includes(p)||!prL(p,b).length||S.yh.some(h=>h.p==p&&h.a==a&&h.b==b))return 0;S.yh.push({p,a,b});return 1}
function ylKes(p,a,b){S.yh=S.yh.filter(h=>!(h.p==p&&h.a==a&&h.b==b))}
const ylSatV=s=>s.q*priceF({...rep(s.p),c:s.b=='t'?MIR:ydC(s.b)},s.b)*.8;
function ylSat(i){const s=S.yl.find(s=>s.id==i&&s.w&&s.t<=0);if(!s)return 0;const v=ylSatV(s);S.yl=S.yl.filter(x=>x!=s);cg('sat',v,'Gümrükte toptancı, '+pAd(s.p));S.all+=v;return v}
function ylDay(){for(const s of S.yl||[])if(--s.t<=0){const w=s.w,x=ylIn(s);s.w=s.q>0?1:0;if(x>0&&!w)say(ylAd(s.b)+': '+P[s.p].ad+' geldi'+(s.q>0?', bir kısmı gümrükte yer bekliyor':''));else if(s.w&&!w)say(P[s.p].ad+' gümrükte bekliyor, '+ylAd(s.b)+' deposunda yer yok')}S.yl=(S.yl||[]).filter(s=>s.q>0);
 for(const h of S.yh||[]){h.r='';const x=ylH(h);if(!(x.n>0)){h.r='Kullanan fabrika yok';continue}if(x.d>=ylT(h.a,h.b)+7)continue;if(x.q<x.n*2){h.r=ylR(h.p,h.b)<x.n*2?'Varışta yer yok':'Gönderecek mal az';continue}if(S.cash<ylC(h.p,h.a,h.b,x.q).t){h.r='Kasada nakliye parası yok';continue}ylGo(h.p,h.a,h.b,x.q)}}
// 13.4 öncesi kayıt: parçası başka ülkeden kendiliğinden gelen fabrikalara düzenli hat kurulur, üretim durmaz
function ylEski(){S.yl??=[];S.yh??=[];const U=[...new Set(['t',...Object.keys(S.yg||{}),...open_().map(f=>ulk(f.c)),...okD().map(d=>ulk(d.c))])];for(const p of PRK)for(const b of U)if(prN(p,b)>0){const e=prN(p,b)-prU(p,b);if(!(e>0))continue;const a=U.filter(a=>a!=b&&(prU(p,a)>0||stkU(p,a)>0)).sort((x,y)=>prU(p,y)-prN(p,y)-prU(p,x)+prN(p,x))[0];if(a){ylHat(p,a,b);const f=prL(p,b);for(const g of f)if(!g.po&&!yMg())g.po=1}}}
/* ---------- teknoloji transferi ----------
 ülkenin uzman olduğu ürünü orada TKG gün üretince bilgisi satın alınır; o ürünün hammaddesi öbür fabrikalarda TKO ucuzlar.
 S.tkg['ülke:ürün'] üretilen gün, S.tki süren transfer {p,k,t}, S.tkn alınanlar */
const TKG=30,TKO=.1,tkK=(k,p)=>k+':'+p,tkB=p=>Math.round(P[p].R*.35/1e5)*1e5,tkS=(k,p)=>S.tkn?.[p]?4:(S.tki||[]).some(x=>x.p==p)?3:(S.tkg?.[tkK(k,p)]||0)>=TKG?2:(S.tkg?.[tkK(k,p)]||0)>0||open_().some(f=>ulk(f.c)==k&&f.p==p)?1:0; // 0 fabrika yok, 1 sayılıyor, 2 alınabilir, 3 sürüyor, 4 alındı
function tkAl(k,p){if(!YDU[k]||!P[p]||!C[ydC(k)].sp.includes(p)||tkS(k,p)!=2||S.cash<tkB(p))return 0;cg('arge',-tkB(p),'Teknoloji transferi, '+P[p].ad);(S.tki??=[]).push({p,k,t:10});return 1}
function tkDay(){const g=new Set();for(const f of open_()){const k=ulk(f.c);if(k!='t'&&C[f.c].sp.includes(f.p)&&(f.yd?.made||0)>0)g.add(tkK(k,f.p))}for(const x of g)if((S.tkg?.[x]||0)<TKG){(S.tkg??={})[x]=(S.tkg[x]||0)+1;if(S.tkg[x]==TKG&&!S.tkn?.[x.split(':')[1]])say(P[x.split(':')[1]].ad+' teknolojisi artık alınabilir, '+ylAd(x.split(':')[0]))}
 for(const x of S.tki||[])if(--x.t<=0){(S.tkn??={})[x.p]=1;say(P[x.p].ad+' teknolojisi geldi, hammaddesi %10 ucuzladı');if(!gone)snd('big')}if(S.tki)S.tki=S.tki.filter(x=>x.t>0)}
function bekDay(){const l=S.bek;S.bek=[];for(const b of l)putIn(b.p,b.v,0,b.k,b.u)}
/* ---------- hammadde alanları: tarla, çiftlik, ocak. Çıkan mal önce kendi fabrikalarına gider ----------
 tür: ad, hasat arası gün, bir dönümün aylık malı ₺, yapılan iş, bölge verimi önemli mi */
const RK={t:['Tarla',5,12e4,'Hasat',1],b:['Bahçe',5,12e4,'Hasat',1],s:['Sera',3,3e5,'Hasat',1],c:['Çiftlik',1,25e4,'Toplama',1],a:['Arılık',4,2e5,'Hasat',1],m:['Orman',3,8e4,'Kesim',1],o:['Ocak',1,2e5,'Kazı',0],h:['Hurda sahası',1,4e5,'Toplama',0],y:['Atölye',2,8e5,'Teslim',0],d:['Dev tesis',2,2e7,'Teslim',0]};
// hammadde: ad, tür, birim, birim fiyatı ₺ (tahmini), verimli bölgeler, kullanan ürünler, tesis adı
const RG={pancar:['Şeker pancarı','t','ton',2800,'ic-anadolu','gazoz lokum seker','Pancar tarlası'],bugday:['Buğday','t','ton',7000,'ic-anadolu guneydogu-anadolu','makarna un','Buğday tarlası'],patates:['Patates','t','kilo',14,'ic-anadolu kibris','cips donuk','Patates tarlası'],pamuk:['Pamuk','t','kilo',38,'guneydogu-anadolu ege akdeniz','kumas tisort','Pamuk tarlası'],
portakal:['Portakal','b','kilo',25,'akdeniz ege kibris','suyu','Portakal bahçesi'],kayisi:['Kayısı','b','kilo',25,'akdeniz ege kibris dogu-anadolu','kayisi','Kayısı bahçesi'],uzum:['Üzüm','b','kilo',30,'ege akdeniz kibris','pekmez','Üzüm bağı'],yascay:['Yaş çay','b','kilo',26,'karadeniz','cay','Çay bahçesi'],zeytin:['Zeytin','b','kilo',60,'ege marmara akdeniz kibris','yag','Zeytin bahçesi'],ic:['Fındık içi','b','kilo',210,'karadeniz','findik','Fındık bahçesi'],fistik:['Antep fıstığı','b','kilo',420,'guneydogu-anadolu','baklava','Antep fıstığı bahçesi'],
domates:['Domates ve biber','s','kilo',18,'akdeniz ege marmara','salca konserve','Domates serası'],sut:['Süt','c','litre',18,'marmara dogu-anadolu kibris','hellim dondurma cikolata yogurt','İnek çiftliği'],yun:['Yün','c','kilo',70,'ic-anadolu dogu-anadolu','hali','Koyun çiftliği'],deri:['Deri','c','adet',650,'ic-anadolu dogu-anadolu marmara','ayakkabi','Sığır çiftliği'],petek:['Petek balı','a','kilo',220,'karadeniz ege dogu-anadolu kibris','bal','Arı kovanları'],agac:['Ağaç','m','m³',4200,'karadeniz akdeniz','ambalaj koltuk','Kesim ormanı'],
kum:['Kum','o','ton',900,'','cam ekran gunes','Kum ocağı'],kil:['Kil','o','ton',700,'','seramik tugla','Kil ocağı'],blok:['Blok mermer','o','ton',4500,'','mermer','Mermer ocağı'],hurda:['Hurda','h','ton',9500,'','celik insdem fren blok plaka sanziman','Hurda sahası'],sac:['Çelik sac','y','ton',28000,'','civata tencere bicak kapi raf radyator bisiklet konteyner kombi romork profil hasparca tarim sogutma hasta','Haddehane'],alu:['Alüminyum','y','kilo',130,'','folyo pencere jant tv laptop mikro tren','Alüminyum tesisi'],kereste:['Kereste','y','m³',9500,'','parke masa oyuncak','Kereste atölyesi'],parca:['Gövde malzemesi','y','koli',9000,'','beyaz camasir klima scooter tel traktor iha oto zirhli govde kamera tezgah ismak robot kamyon otobus eoto','Metal atölyesi'],bakir:['Bakır','o','kilo',480,'','motor kompresor kart ihamotor kablo bakirb bilpar lamba alarm trafo','Bakır ocağı'],lityum:['Lityum','o','kilo',900,'','batarya enerdep','Lityum ocağı'],kaucuk:['Kauçuk','y','kilo',95,'','lastik','Kauçuk tesisi'],kirec:['Kireç taşı','o','ton',650,'','cimento','Kireç ocağı'],plastik:['Plastik granül','y','kilo',55,'','kova poset sarj','Geri dönüşüm tesisi'],kimya:['Kimyasal hammadde','y','kilo',78,'','boya sunger deterjan gubre gaz','Kimya tesisi'],seluloz:['Selüloz','y','ton',26000,'','kagit karton','Selüloz tesisi'],
bor:['Bor','y','ton',26000,'','borcam elyaf','Bor işleme tesisi'],krom:['Krom','o','ton',17000,'','paslan cerrahi','Krom madeni'],altin:['Altın','o','gram',6190,'','taki kontak','Altın madeni'],bitki:['Tıbbi bitki','s','kilo',640,'akdeniz ege marmara','ilac krem','Tıbbi bitki serası'],karbon:['Karbon elyaf','y','kilo',5800,'','turbin yat heli','Karbon elyaf tesisi'],nadir:['Nadir toprak elementi','o','kilo',21000,'','emotor mrc radar','Nadir toprak madeni'],titan:['Titanyum','y','kilo',9500,'','implant ucakmot','Titanyum tesisi'],
dgaz:['Doğal gaz','d','bin m³',14000,'','lng hidrojen','Deniz gaz sahası'],katot:['Batarya malzemesi','d','kilo',1600,'','devbat etir','Batarya malzemesi tesisi'],silis:['Yüksek saflıkta silisyum','d','kilo',24000,'','verimrk zekasun','Silisyum saflaştırma tesisi'],uzay:['Uzay metali','d','kilo',2400000,'','modul kuantum','Uzay madenciliği üssü']};
/* işleyen alanlar: çıkardığı mal için başka bir alanın malını kullanır [kaynak, 1 ₺'lik malda payı].
   Kaynak kendi alanından gelirse para verilmez, gelmezse dışarıdan alınır */
const SRC={sac:['hurda',.37],kereste:['agac',.38],parca:['sac',.3],seluloz:['agac',.36]},srcK=a=>SRC[GOF[a.p]];
/* alan ekipmanı: her biri verimi %8 artırır (a.ek), bedeli alanın büyüklüğüne göre */
const EKP={t:['Damla sulama','Yeni traktör','Gübre ve toprak bakımı'],b:['Damla sulama','Don koruma pervanesi','Hasat makinesi'],s:['Isıtma sistemi','Otomatik sulama','Topraksız tarım'],c:['Yem deposu','Otomatik suluk','Veteriner odası'],a:['Gezici kovan aracı','Bal süzme makinesi','Kışlık kovan örtüsü'],m:['Kesim ekibi makineleri','Tomruk vinci','Fidanlık'],o:['Kırıcı makine','Taşıma bandı','Yeni iş makinesi'],h:['Mıknatıslı vinç','Kesme makası','Ayırma bandı'],y:['Yeni ocak','Otomatik hat','Kalite laboratuvarı'],d:['Uzaktan kontrol odası','Yedek hat','Araştırma merkezi']},EKV=[.12,.16,.2],EKY=.08;
const ekN=a=>(a.ek||[]).reduce((s,x)=>s+(x||0),0),ekF=(a,i)=>rI(a.p,a.n)*EKV[i],aY=a=>rYb(a.c,a.p)*(1+EKY*ekN(a));
// alan türleri ayrı başlıklarda durur
const RKT=[['Bahçe, tarla ve sera','bts'],['Arıcılık','a'],['Hayvancılık','c'],['Ormancılık','m'],['Maden ve taş ocağı','o'],['Atölye ve hurda','hy'],['Dev tesisler','d']];
/* tek tek artırılan şeyler: ad, çoğul başlık, birinin aylık verimi, fiil. Alanın büyüklüğü (a.n) bunların sayısından çıkar */
const RBR={petek:['kovan','Kovanlar',40,'al'],sut:['inek','İnekler',600,'al'],yun:['koyun','Koyunlar',17,'al'],deri:['sığır','Sığırlar',4,'al'],portakal:['ağaç','Ağaçlar',40,'dik'],kayisi:['ağaç','Ağaçlar',40,'dik'],uzum:['asma','Asmalar',16,'dik'],yascay:['çay fidanı','Fidanlar',32,'dik'],zeytin:['ağaç','Ağaçlar',24,'dik'],ic:['ağaç','Ağaçlar',8,'dik'],fistik:['ağaç','Ağaçlar',4,'dik']};
const GOF={};for(const g in RG)for(const p of RG[g][5].split(' '))GOF[p]=g;
const rB1=p=>{const g=GOF[p];return RBR[g]?RBR[g][2]*RG[g][3]/rU(p):0},rBn=(p,n)=>rB1(p)?Math.max(1,Math.round(n/rB1(p))):0,rBt=(p,n)=>rB1(p)?num(rBn(p,n))+' '+RBR[GOF[p]][0]:''; // bir tanesinin a.n payı, kaç tane, yazısı
// dev tesiste iş makinede: işçi payı az, malzeme ve bakım payı o kadar çok
const RIN=.4*GDR,RWW=.2,rDv=p=>RG[GOF[p]][1]=='d',rWw=p=>RWW*(rDv(p)?.05:1),rIp=p=>RIN+(rDv(p)?RWW*.95:0),RCO=.68*GDR; // tohum, yem, mazot payı; maaş payı; deftere yazılan maliyet
// bir ürüne giren malzemenin payı. Parçası ayrı alınan üründe parçanın payı düşülür, yoksa kendi üretimi dışarıdan almaktan pahalıya gelir
const rU=p=>P[p].R*rW(p)*KRS[p][0]*.5; // bir birim, bir hattın hammaddesinin yarısını çıkarır
const rY=(c,p)=>{const g=RG[GOF[p]],x=C[c];if(!RK[g[1]][4])return 1;return(g[4].split(' ').includes(x.bl)||x.sp.some(q=>GOF[q]==GOF[p])?1.15:'cay findik baklava'.includes(p)?.6:.9)*(x.q==90&&x.ilc?.85:1)};
const YB=1.25,rYb=(c,p)=>rY(c,p)*YB; // bölge verimi yazıda rY, çıkan malda rYb
const rDn=(p,n)=>Math.max(1,Math.ceil(rU(p)*n/RK[RG[GOF[p]][1]][2])),rDP=c=>C[c].rent*1500*(S.lx[C[c].bl]||1);
const MINI=.5,rSelf=(p,n)=>n<.75&&rU(p)*n*RWW<36e4, // en çok üç kişilik iş tek başına döner
 rDpC=a=>rU(a.p)*a.n*aY(a), // taşeron depo bir aylık malı alır
 rNd=(c,p,n)=>rSelf(p,n)?0:Math.max(1,Math.round(rU(p)*n*rWw(p)/wOld(C[c]))),rI=(p,n)=>GDR*rU(p)*n*Math.min(2.7,.6+Math.sqrt(n))*(KLH[GOF[p]]?2:1); // küçük iş ucuz, büyük iş pahalı
const rLand=(c,p,n,o)=>o==2?0:o?rDn(p,n)*rDP(c):rDn(p,n)*rDP(c)*.018,rLs=a=>a.own?0:rDn(a.p,a.n)*C[a.c].rent*1500*.006*GDR*(a.km||1);
const rKd=a=>rSelf(a.p,a.n)?1:Math.min(1,a.w/rNd(a.c,a.p,a.n)),rSon=a=>Math.max(0,r4(20-a.n)),rStp=a=>Math.min(rSon(a),a.n<.5?.3:a.n<1?Math.max(.1,r1(1-a.n)):a.n<2?.5:1),r1=n=>Math.round(n*10)/10,r4=n=>Math.round(n*1e4)/1e4; // kadro oranı, bir büyütmenin payı
const rV=a=>rU(a.p)*a.n*aY(a)*rKd(a); // aylık çıkan mal, ₺
const rFix=a=>a.b>0?rLs(a):a.w*wage(C[a.c])+rLs(a)+rI(a.p,a.n)*.005*GDR,rwM=()=>S.rw.reduce((s,a)=>s+rFix(a),0);
const rCap=a=>rU(a.p)*a.n*aY(a)*.7,rVal=a=>rI(a.p,a.n)+(a.own?rDn(a.p,a.n)*rDP(a.c)*.9:0)+rEl(a)*.5+(a.ekv||0)*.5;
const rDst=(a,b)=>GDR*(ilOf(a)==ilOf(b)?.02:C[a].bl==C[b].bl?.05:C[a].r==C[b].r?.09:C[a].yd||C[b].yd?.25:.15);
const rUse=g=>open_().filter(f=>GOF[f.p]==g),rIsl=g=>S.rw.filter(a=>!(a.b>0)&&srcK(a)?.[0]==g),rIsN=g=>rIsl(g).reduce((s,a)=>s+rU(a.p)*a.n*rKd(a)*srcK(a)[1],0),rNeed=g=>rUse(g).reduce((s,f)=>s+dayR(f)*30*rW(f.p)*mv(f),0)+rIsN(g);
// bu alanın aynı malı kullanan fabrikalara yetmesi için gereken büyüklük (öteki alanların payı düşülür)
const rFul=a=>{const g=GOF[a.p],o=S.rw.filter(x=>x!=a&&GOF[x.p]==g).reduce((s,x)=>s+rU(x.p)*x.n*aY(x),0),k=Math.ceil((rNeed(g)-o)/(rU(a.p)*aY(a))*2)/2;return Math.min(20,Math.max(a.n,k))};
const rCov=g=>{const n=rNeed(g);return n?Math.min(1,S.rw.reduce((s,x)=>s+(GOF[x.p]==g&&!x.dk?rV(x):0),0)/n):0};
const rE0=p=>(KR0[p]||KRS[p][0])/KRS[p][0]/(1-(PSH[p]||0));
function hmKuc(){let iade=0;for(const g of new Set(S.rw.map(a=>GOF[a.p]))){const l=rUse(g),nd=k=>l.reduce((s,f)=>s+dayR(f)*rW(f.p)*mv(f)*(k?rE0(f.p):1),0);
 for(const a of S.rw)if(GOF[a.p]==g&&rE0(a.p)>1){const e=rE0(a.p),r=nd(1)?nd(0)/nd(1):1/e,v0=rVal(a),st=a.st,dp=a.dp;a.st=a.dp=0;const v1=rVal({...a,n:a.n*e});a.n=Math.max(.1,r4(a.n*e*r));if(a.up)a.up=r4(a.up*e*r);a.w=a.w?Math.max(1,Math.min(a.w,rNd(a.c,a.p,a.n)||1)):0;iade+=Math.max(0,v1-rVal(a));a.st=st;a.dp=dp}}if(iade>1)cg('diger',iade,'Hammadde alanı küçüldü, farkı iade');return iade}
// büyük alanların malını sanayici kapışır, tüccar daha iyi fiyat verir
const TUC=.55,tuC=p=>KLH[GOF[p]]?.8:TUC,TUD=.62,tuD=p=>Math.max(TUD,tuC(p)), // kendi depondan toptan: alıcı pazarlıksız yükler, tüccardan iyi verir
 rTop=(a,k=1)=>k*((a.st+(a.dp||0)*(1-tsh()))*tuC(a.p)+rDo(a)*tuD(a.p))*GDR*ixr(a.p)*kalF(geQ('h:'+GOF[a.p])); // fazlasını tüccar alır
// alanın bekleyen malının k kadarını satar
function rSat(a,k=1){const v=rTop(a,k),m=rEl(a)*k;a.st*=1-k;a.dp=(a.dp||0)*(1-k);for(const d in a.od||{})if((a.od[d]*=1-k)<1e-6)delete a.od[d];cg('sat',v,'Toptan, '+rAmt(a.p,m)+' '+low(RG[GOF[a.p]][0]));S.all+=v;return v}
// miktar yazısı: her mal kendi birimiyle; kilo bini geçince ton olur
const PLT={ton:1,gram:1e5,'bin m³':50,kilo:1000,litre:1000,adet:200,'m³':2,koli:50},rN1=n=>n<10?n.toLocaleString('tr-TR',{maximumFractionDigits:1}):num(Math.round(n)),rUn=p=>{const u=RG[GOF[p]][2];return u=='ton'?'kilo':u},rPn=p=>PLT[RG[GOF[p]][2]]*(RG[GOF[p]][2]=='ton'?1000:1);
const rAmt=(p,v)=>{const g=RG[GOF[p]],n=v/g[3],t=g[2]=='ton'?n:g[2]=='kilo'?n/1000:0;return t>=1?rN1(t)+' ton':rN1(g[2]=='ton'?n*1000:n)+' '+rUn(p)};
const hmA=(f,x)=>rAmt(f.p,x*rW(f.p)*mq(f)),plT=f=>mP(f)/(rW(f.p)*mq(f))*RG[GOF[f.p]][3]*PLT[RG[GOF[f.p]][2]];
// bir ayın hesabı: v çıkan, cost gider, use fabrikaların alabildiği, sv piyasaya göre kalan
const rEst=(c,p,n,own)=>{const a={c,p,n,own,w:rNd(c,p,n)},v=rV(a),l=rUse(GOF[p]),nd=rNeed(GOF[p]),d=l.length?Math.min(...l.map(f=>rDst(c,f.c))):0,use=Math.min(v,nd),x=ixr(p)*GDR,m=nd?(l.reduce((s,f)=>s+mP(f)*dayR(f)*30,0)+rIsN(GOF[p])*x)/nd:x,h0=S.rw.reduce((s,q)=>s+(q.b>0?0:rV(q)*GDR*ixr(q.p)),0),hv=hvT(h0+v*x)-hvT(h0),cost=rU(p)*n*rIp(p)+rFix(a)+hv,fz=tuC(p)*(1-tsh())*x,pv=use*m+(v-use)*x;return{v,nd,use,d,cost,hv,w:a.w,tr:use*d,pv,faz:(v-use)*(x-fz),sv:use*(m-d)+(v-use)*fz-cost}};
// kendi hammadde alanı olan fabrika yan malzemesiz durmasın: fabrika sonradan açılsa da, ürünü değişse de tedarik açılır
const hmY=f=>{if(!f.oto&&!f.yo&&S.rw.some(a=>GOF[a.p]==GOF[f.p]))f.yo=1};
function newRw(c,p,n,own){for(const f of S.fs)if(GOF[f.p]==GOF[p]&&!f.oto)f.yo=1;if(own==2)useA(c,rDn(p,n)*1000);S.rw.push({id:S.nid++,c,p,n,own:own?1:0,w:0,b:{t:4,b:4,s:4,c:3,a:2,m:3,o:5,h:2,y:4,d:8}[RG[GOF[p]][1]],gr:0,t:0,st:0,up:0})}
// önce hammaddesi en az kalan fabrikaya verir, aynı malı kullanan fabrikalar eşitlenir
function rGive(a){const all=rEl(a);if(all<1||a.dk)return;const l=rUse(GOF[a.p]).filter(staff).map(f=>({f,k:dayR(f)*rW(f.p)*mv(f),d:hmD(f)})).filter(x=>x.d<14.8);if(!l.length)return;
 l.sort((x,y)=>x.d-y.d);let L=l[0].d,K=0,st=all,n=0;for(;n<l.length&&st>0;n++){K+=l[n].k;const nx=n+1<l.length?l[n+1].d:15,q=Math.min(st,(nx-L)*K);L+=q/K;st-=q;if(L<nx-1e-9){n++;break}}
 const u=l.slice(0,n).map(x=>({f:x.f,q:(L-x.d)*x.k})).filter(x=>x.q>0),T=u.reduce((s,x)=>s+x.q,0);if(T<K*.2&&all>K*.2)return;
 for(const{f,q}of u){const s0=Math.min(a.st,q),[o,ot]=rwCek(a,q-s0,f.c),s=s0+o,tr=(q-o)*rDst(a.c,f.c)+ot+(q-s)*tsh()*GDR;a.st-=s0;a.dp=Math.max(0,(a.dp||0)-(q-s));f.ko=(f.ko||0)+q/(rW(f.p)*mv(f));f.hm+=q/(rW(f.p)*mv(f));f.hc+=q*RCO+tr;owe('nak',tr-(q-s)*tsh()*GDR,'Tarladan '+fN(f));owe('depo',(q-s)*tsh()*GDR,low(RG[GOF[f.p]][0])+' saklama');a.gv=(a.gv||0)+q}a.st=Math.max(0,a.st)}
// malın fabrikaya gidip gitmediği ve gitmiyorsa sebebi: [renk, yazı]
const rwf=f=>f.why||(f.full?'Ürün deposu dolu':'');
function rwDr(a){if(!(a.b>0)&&!rKd(a)&&rEl(a)<1)return['bad','İşçi bekliyor'];if(a.dk)return['goodt','Depoda birikiyor'];const l=rUse(GOF[a.p]),w=l.filter(staff);if(!l.length)return rIsl(GOF[a.p]).length?['goodt',RG[GOF[rIsl(GOF[a.p])[0].p]][6]+' işliyor']:S.fs.some(f=>f.b&&GOF[f.p]==GOF[a.p])?['','Fabrikan kuruluyor']:['bad','Kullanan fabrikan yok'];if(!w.length)return['bad','Fabrikanda çalışan yok'];
 if(w.some(f=>hmD(f)<14.5))return['goodt','Fabrikana gidiyor'];const d=w.find(f=>!rwf(f));return d?['goodt','Fabrikanın deposu dolu']:['bad','Fabrikan duruyor']}
// işleyen alan kaynağını önce senin alanlarından alır, alabildiğini döndürür
function srcAl(g,s,a){let t=0;for(const x of S.rw)if(GOF[x.p]==g&&!x.dk&&!(x.b>0)&&s-t>1e-6)for(const k of['st','dp']){const y=Math.min(x[k]||0,s-t);if(y>0){x[k]-=y;t+=y;x.gv=(x.gv||0)+y;owe('nak',y*rDst(x.c,a.c),low(RG[g][0])+', '+RG[GOF[a.p]][6])}if(k=='dp'&&s-t>1e-6&&x.od){const[y,tr]=rwCek(x,s-t,a.c);t+=y;x.gv=(x.gv||0)+y;owe('nak',tr,low(RG[g][0])+', '+RG[GOF[a.p]][6])}}return t}
function areas(q){const broke=S.cash<-ekh();for(const a of S.rw){if(a.b>0){if((a.b-=q)<=1e-6){a.b=0;if(a.up){a.n+=a.up;a.up=0}a.w=Math.max(a.w,rNd(a.c,a.p,a.n));if(!gone)snd('big');say(C[a.c].ad+': '+RG[GOF[a.p]][6]+' hazır')}rGive(a);continue}
  if(a.ut>0&&(a.ut-=q)<=1e-6){const w0=rNd(a.c,a.p,a.n);a.ut=0;a.n=r4(a.n+a.up);a.up=0;a.w+=Math.max(0,rNd(a.c,a.p,a.n)-w0);if(!gone)snd('big');say(C[a.c].ad+': '+RG[GOF[a.p]][6]+' büyüdü')}
  if(!broke&&rKd(a)&&a.st+a.gr<rCap(a)){let v=rV(a)/30*q;const u=v/aY(a),sk=srcK(a);if(sk){const s=u*sk[1],t=srcAl(sk[0],s,a),r=ktR(sk[0]),k=s>0?(t+(s-t)*r)/s:1;owe('alan',u*k*Math.max(0,RIN-sk[1]*GDR),RG[GOF[a.p]][6]+', '+C[a.c].ad);owe('ham',(s-t)*r*GDR*ktM(sk[0]),RG[GOF[a.p]][6]+' için '+low(RG[sk[0]][0]));a.sk=(a.sk||0)+(t/(s||1)-(a.sk||0))*Math.min(1,q/3);v*=k}else owe('alan',u*rIp(a.p),RG[GOF[a.p]][6]+', '+C[a.c].ad);a.gr+=v;S.hv=(S.hv||0)+v*GDR*ixr(a.p);a.t+=q/RK[RG[GOF[a.p]][1]][1]}
  if(a.t>=1){a.t%=1;a.st+=a.gr;a.gr=0}rGive(a);if(a.st>=1)rwKoy(a);if(!a.no&&a.st>0){const m=Math.min(a.st,Math.max(0,rDpC(a)-(a.dp||0)));a.dp=(a.dp||0)+m;a.st-=m}}}
/* taşerona üretim: bütçe ver, denetle, malı al */
const TU=[['Merdiven altı atölye',.72,.34],['Mahalle atölyesi',.76,.18],['Usta işi imalat',.8,.06]],tuB=p=>[.06,.18,.5].map(x=>Math.round(P[p].R*x/1e4)*1e4);
const TSK=f=>f&&C[f.c].r=='k'?1.1:.99,tsEst=(f,k,b)=>{const g=b/TU[k][1]/TSK(f),m=C[f.c].r,pr=priceF(f,m)-trP(f,m,0),x=r=>g*(1-r)*pr-b,r0=TU[k][2]*.9;return{lo:g*(1-TU[k][2]*1.4),hi:g*(1-TU[k][2]*.4),raw:x(r0),chk:x(r0/4)-2*Math.max(1500,b*.012),ratio:x(r0)/b}};
function giveTs(p,k,b){cg('tas',-b,TU[k][0]+', '+pAd(p));const T=3+Math.floor(Math.random()*3);S.ts.push({id:S.nid++,p,k,b,T,t:T,r:Math.random()*TU[k][2]+TU[k][2]*.4,n:0,l:-1})}
const chkC=t=>Math.max(1500,t.b*.012);
function tsDay(){for(const t of S.ts)if(--t.t<=0){t.ok=1;const f=ofP(t.p)[0],g=t.b/TU[t.k][1]/TSK(f),v=g*(1-t.r),o=putIn(t.p,v);if(f)add(f,'tas',t.b);S.tl=[{p:t.p,k:t.k,v,r:t.r,b:t.b,d:S.d},...(S.tl||[])].slice(0,3);say(TU[t.k][0]+' '+amt(t.p,v)+' teslim etti'+(t.r>.05?', '+pc(t.r)+' bozuk çıktı':'')+(o>1?'. Sığmayan mal yer açılmasını bekliyor':''))}S.ts=S.ts.filter(t=>!t.ok)}
const stM=f=>Math.max(P[f.p].R*f.n*.12,P[f.p].up*.9);
// bir günün maaşı, kirası ve öteki düzenli gideri deftere yazılır; oyun kapalıyken duran fabrika gider yazmaz
function gider(){for(const f of open_()){if(gone&&(f.why||f.full))continue;const x=fixM(f),g=mgrC(f),n=fN(f);if(f.why)x.mt=0,x.ov=g; // çalışmayan fabrika bakım ve ofis gideri yazmaz
  owe('maas',x.wage/30,n+(f.w?', '+f.w+' işçi':''));owe('kira',x.rent/30,n);owe('bakim',x.mt/30,n);owe('mud',g/30,'Fabrika müdürü, '+C[f.c].ad);owe('ofis',(x.ov-g)/30,n);for(const k of['wage','rent','mt','ov'])add(f,k,x[k]/30)}
 for(const[k,v,n]of depL()){owe(k,v/30,n||'');S.odp+=v/30}}
const malT=()=>S.fs.reduce((a,f)=>a+(f.b?0:f.st),0)+S.ds.reduce((a,d)=>a+Object.values(d.st).reduce((x,y)=>x+y,0),0); // eldeki malın raf değeri
function newDay(){gider();S.d++;gdK=1;S.fr=0;hfB=S.d%7?0:1;ebS();
 for(const k in S.kr)S.kr[k]=cl(S.kr[k]*(1+gs()*.013+(FX0[k]/S.kr[k]-1)*.006),FX0[k]*.75,FX0[k]*1.35);
 for(const k in P)S.ix[k]=cl(ixr(k)*(1+gs()*.014)+(1-ixr(k))*.012,.72,1.45);
 for(const k in BL)S.lx[k]=cl((S.lx[k]||1)*(1.0009+gs()*.007),.6,9);
 for(const a of S.ar)if(Math.random()<.0025){a.k*=1.5;say(C[a.c].ad+' arsana imar geldi, değeri yarı yarıya arttı')}
 S.buf=S.buf.filter(b=>--b.t>0);
 if(S.cash<0)owe('ek',-S.cash*.001);const broke=S.cash<-ekh();if(broke)S.neg++;else S.neg=0;
 for(const f of S.fs){if(f.b)continue;f.yd=f.td;f.td={};
  f.mo=cl(f.mo+(WT[f.wt][2]-(f.mg||meW(f)?0:4)-(broke?25:0)-f.mo)/14,0,100);
  if(f.mo<40&&f.w>0){f.qt+=(40-f.mo)/400*f.w/3;if(f.qt>=1){f.w=Math.max(0,f.w-Math.floor(f.qt));f.qt%=1}}
  if(f.ana){const a=anF(f);f.mg=a.mg;f.ml=a.ml;f.tk=a.tk}
  if(nt(f)&&f.up?.k!='b')boss(f);
  if(f.bk>0)f.bk--;else if(f.z&&Math.random()<.02){f.bk=1;const c=.006*GDR*P[f.p].I*f.n;cg('tamir',-c,fN(f));add(f,'oth',c);say(C[f.c].ad+': makine bozuldu, 1 gün duruyor')}
  }
 // alınan işin süresi alındığı saatten sayılır; oyuncu yokken durur. Geciken işin malı alındığı yere, önce depoya döner
 for(const o of S.os){if(!o.on){if(--o.t<=0)o.ok=1;continue}o.bit??=nowT()-1+o.t;if(gone){o.bit++;continue}o.t=Math.ceil(o.bit-nowT()-1e-6);if(o.t>0)continue;
  o.ok=1;const x=jobTl(o)*.1,y=putIn(o.p,o.got,1);cg('ceza',-x,o.who+' malı zamanında alamadı');const f=ofP(o.p)[0];if(f)add(f,'oth',x);say(o.who+' malı zamanında alamadı, '+tl(x)+' ceza');
  S.gec=[{d:S.d,who:o.who,p:o.p,n:o.n,got:o.got,x,y:y>1?1:0},...(S.gec||[])].slice(0,3)}S.os=S.os.filter(o=>!o.ok);
 if(gone){for(const d of[...S.deals].sort((a,b)=>(a.k=='m')-(b.k=='m')))if(fO(d.f)&&!(fO(d.f).kp>1))awy.soz+=giveDl(d,0,1);for(const d of S.deals)if(d.k=='m')d.end++} // oyuncu yokken sözleşmeye depodan mal verilir, yetmezse bekler
 for(const d of[...S.deals])if(d.k=='m'&&fO(d.f)&&!(fO(d.f).kp>1)&&!dlDone(d)&&dlA(d)<uv(fO(d.f).p)*.5&&avA(fO(d.f).p,d.f)>=dlA(d))giveDl(d,0,1); // küsurat kalmasın
 for(const d of[...S.deals])if(fO(d.f)&&dlDone(d))dlEnd(d,'Mal tamam',1);
 for(const d of S.deals)if(d.k=='m'&&S.d>=d.end){const f=fO(d.f),x=dlA(d)*d.pf*.2;cg('ceza',-x,d.who+' sözleşmesi yetişmedi');if(f)add(f,'oth',x);dlEnd(d,'Yetişmedi, '+tl(x)+' ceza')}
 saDay();bekDay();ylDay();tkDay();tsDay();emDay();isDay();tzDay();hdDay();lojik();ktDay();kzDay();geDay();mrDay();ihDay();btDay();
 if(S.tas){if(--S.tas.t<=0){say('Fason iş tamamlandı');S.tas=null}else if((S.tas.miss||0)>4){cg('ceza',-S.tas.fee*.2,S.tas.who+' işi geri çekti');say(S.tas.who+' işi geri çekti, tazminat ödedin');S.tas=null}}
 if(S.d%7==0){hafta();hfB=0;for(const a of S.rw){a.lg=a.gv||0;a.gv=0}}
 if(S.d%30==0){month();gdM();if(!S.tut&&!gone&&S.fs.length&&viA(S.d))say(AY[Math.floor(S.d/30)%12]+' vergi indirim ayı, vergin %'+Math.round(viO()*100)+' düşük')}gdK=0;
 if(S.ev===null&&!S.tut&&open_().length&&S.d%5==3&&!gone&&Math.random()<.5)S.ev=Math.floor(Math.random()*EV.length);
 if(!gone){vgOde();vgUy()}
 if(S.neg>=EKG)seize()}
const day=()=>{flow(1-S.fr);newDay()};
/* oyun kapalıyken en çok GLR gün (30 gerçek dakika) işler, sonra zaman durur. Bu sürede gelir durmaz: biten hammadde dışarıdan gelir, o gün üretilen mal toptancıya gider.
   Çıkarken depoda olan mala (bs) dokunulmaz, sözleşmelerin malı ayrılır */
const GLR=36,satOk=()=>open_().some(f=>staff(f))||S.is.length>0||(S.tz||[]).some(a=>a.lv)||S.ds.some(d=>(d.em||[]).length);
function awDay(bs){const o=[],O=[];for(const f of open_())if(staff(f)){if(!f.oto&&Math.min(f.hm,yK(f)?Infinity:f.ym)<dayR(f)){f.oto=1;o.push(f)}if(!prO(f)&&avP(f)<dayR(f)){f.po=1;O.push(f)}}
 const beforeY=(S.yl||[]).map(s=>({id:s.id,p:s.p,q:s.q}));day();for(const s of beforeY){const q=s.q-((S.yl||[]).find(x=>x.id==s.id)?.q||0);if(q>0)bs[s.p]=(bs[s.p]||0)+q}for(const f of o)f.oto=0;for(const f of O)f.po=0;
 for(const p of new Set(open_().filter(f=>staff(f)&&!f.kp).map(f=>f.p))){let x=Math.max(0,avA(p)-(bs[p]||0)-rsv(p,1)),q=0;const L=ofP(p).filter(f=>!f.kp),cut=(b,k,n)=>{n=Math.min(n,b[k]||0);if(n>0){b[k]-=n;q+=n;x-=n}};
  for(const f of L)cut(f,'st',Math.max(x,f.st+dayR(f)-stM(f)));if(x>1)for(const l of locs(p))if(x>1&&!l.f?.kp)cut(l.o,l.k,x);
  if(q<1)continue;const f=L[0],v=q*priceF(f,C[f.c].r)*.8;cg('sat',v,'Sen yokken toptancıya, '+pAd(p));add(f,'sale',v);f.td.sold=(f.td.sold||0)+q;f.td.sale=(f.td.sale||0)+v;S.all+=v;awy.sat+=v}}
/* haftalık: süreli sözleşme teslimi ve devlet kredisinin işçi şartı */
function hafta(){for(const d of S.deals)if(d.k!='m'){const f=fO(d.f);if(!f||f.b)continue;dlPay(d,Math.max(0,d.got-(d.pd||0)));if(gone&&d.got<d.v*WK*.95){d.pd=d.got;continue}if(d.got<d.v*WK*.95&&d.age>0){const c=(d.v*WK-d.got)*.3;cg('ceza',-c,d.who+', eksik teslimat');add(f,'oth',c);d.no++;say(d.who+': eksik teslimat cezası '+tl(c))}else d.ok++;d.age++;d.got=Math.min(d.pre||0,d.v*WK);d.pre=(d.pre||0)-d.got;d.pd=d.got;d.t--}
 for(const d of S.deals)if(d.no>=3)dlEnd(d,'Müşteri bozdu');else if(d.k!='m'&&(d.t<=0||dlA(d)<1))dlEnd(d,'Süresi doldu');dvW()}
/* ay sonu: biriken giderler, vergi ve taksit birlikte ödenir */
/* ---------- büyük tesisler (S.tz): her seviye yeni bir ürün açar. Malı sahanın deposunda birikir, oyuncu fiyatı iyiyken satar ya da sürekli alıcıya bağlar.
   TZ: ad, holding değeri şartı, 1. seviye bedeli, yer, faydası [anahtar, seviye başı, yazı], ürünler [ad, birim, fiyat]. Yurt dışındakiler o ülkenin parasıyla (u: ülke), bedel ve fiyat o para cinsinden
   a: {k, lv, b: kurulan seviyenin kalan günü, st: stoklar, oto, m: bu ay, kz: toplam kazanç, bed: ödenen (kendi parasıyla)} */
const TZM=[1,.7,.9,1.2,1.5],TZN=13,TZG=.55,TZA=.92,TZK=.8,TZD=5e10,TZ={
geri:['Geri dönüşüm tesisi',1e8,2.5e7,'ankara',['ham',.01,'Fabrikalarının hammaddesi %{} ucuz'],[['Kâğıt balyası','ton',6200],['Cam kırığı','ton',4100],['Plastik granül','ton',36e3],['Alüminyum külçe','ton',98e3],['Bakır külçe','ton',36e4]]],
enerji:['Enerji santrali',4e8,1e8,'konya',['en',.05,'Fabrikalarının elektriği %{} ucuz'],[['Güneş elektriği','MWh',3300],['Rüzgâr elektriği','MWh',3300],['Jeotermal ısı','MWh',2100],['Akşam elektriği','MWh',5200],['Yeşil hidrojen','ton',31e4]]],
gubre:['Gübre ve tohum tesisi',1e9,2.5e8,'samsun',['gid',.02,'Yiyecek ve içecek hammaddesi %{} ucuz'],[['Azotlu gübre','ton',19e3],['Fosfatlı gübre','ton',27e3],['Sıvı gübre','ton',41e3],['Sertifikalı tohum','ton',62e3],['Tarım ilacı','ton',24e4]]],
demir:['Demir çelik tesisi',5e9,1.2e9,'hatay',['cel',.03,'Çelik ürünlerinin ve yedek parçanın hammaddesi %{} ucuz'],[['Kütük demir','ton',23e3],['İnşaat demiri','ton',27500],['Yassı çelik','ton',36e3],['Çelik boru','ton',48e3],['Paslanmaz çelik','ton',14e4]]],
petro:['Petrokimya tesisi',1.5e10,3.5e9,'adana',['yan',.04,'Fabrikalarının yan malzemesi %{} ucuz'],[['Etilen','ton',44e3],['Polietilen','ton',56e3],['Polipropilen','ton',59e3],['Sentetik kauçuk','ton',88e3],['Karbon elyaf','ton',98e4]]],
rafine:['Petrol rafinerisi',3e10,7.5e9,'izmir',['tr',.04,'Nakliyen %{} ucuz'],[['Asfalt','ton',26e3],['Motorin','ton',52e3],['Benzin','ton',56e3],['Jet yakıtı','ton',61e3],['Madeni yağ','ton',12e4]]],
tersane:['Tersane ve liman',5e10,1.2e10,'yalova',['ydf',.02,'Yurt dışına sattığın mal %{} pahalı'],[['Balıkçı gemisi','gemi',6e7],['Römorkör','gemi',18e7],['Feribot','gemi',42e7],['Kuru yük gemisi','gemi',9e8],['Tanker','gemi',1.8e9]]],
cip:['Çip fabrikası',8e10,2e10,'kocaeli',['hz',.01,'Bütün bantların %{} hızlı'],[['Sensör','kutu',42e3],['Güç çipi','kutu',88e3],['Bellek','kutu',15e4],['İşlemci','kutu',48e4],['Yapay zekâ çipi','kutu',2.6e6]]],
ucak:['Uçak fabrikası',1.2e11,3e10,'eskisehir',['fy',.01,'Bütün malların %{} pahalı satılır'],[['Eğitim uçağı','uçak',16e7],['Yangın söndürme uçağı','uçak',55e7],['Kargo uçağı','uçak',1.4e9],['Bölgesel jet','uçak',1.9e9],['Yolcu uçağı','uçak',4.2e9]]],
uzay:['Uzay üssü',2e11,5e10,'sinop',['tz',.03,'Büyük tesislerinin malı %{} pahalı satılır'],[['Roket motoru','motor',9e7],['Küp uydu','uydu',2.2e8],['Gözlem uydusu','uydu',1.6e9],['Haberleşme uydusu','uydu',6e9],['Uydu fırlatma','fırlatma',4e9]]],
// 250 milyardan 10 trilyona. Parasını daha geç çıkarır (tzNk). Sonuncusunun seviyesi bitmez (7. alan)
sebeke:['Akıllı elektrik ve şarj ağı',2.5e11,6e10,'bursa',['en',.03,'Fabrikalarının elektriği %{} ucuz'],[['Akıllı sayaç','kutu',95e3],['Dağıtım panosu','pano',8.5e5],['Hızlı şarj istasyonu','istasyon',2.4e6],['Şehir bataryası','ünite',3.8e7],['Deniz altı kablosu','km',9e7]]],
lojist:['Kıtalararası lojistik merkezi',5e11,1.2e11,'mersin',['tr',.03,'Nakliyen %{} ucuz'],[['Soğuk konteyner','konteyner',9.5e5],['Kargo robotu','robot',3.5e6],['Liman vinci','vinç',4.2e8],['Otomatik depo','depo',6.5e8],['Kargo treni','tren',1.1e9]]],
haber:['Uydu haberleşme merkezi',1e12,2.5e11,'ankara',['ydf',.02,'Yurt dışına sattığın mal %{} pahalı'],[['Uydu anteni','kutu',22e4],['Yer istasyonu','istasyon',1.8e8],['İnternet uydusu','uydu',9e8],['Konum uydusu','uydu',7.5e9],['Uydu filosu','filo',3e10]]],
kampus:['Küresel üretim kampüsü',2.5e12,6e11,'gaziantep',['ham',.01,'Fabrikalarının hammaddesi %{} ucuz'],[['Yapay zekâlı makine','makine',3.5e8],['Robotlu üretim hattı','hat',9e8],['Dev pres','pres',1.4e9],['Hazır fabrika','fabrika',4e9],['Akıllı fabrika','fabrika',2.4e10]]],
mega:['Mega fabrika şehri',5e12,1.2e12,'manisa',['fy',.01,'Bütün malların %{} pahalı satılır'],[['Uçan taksi','araç',1.6e8],['Metro seti','tren',5e9],['Güneş çiftliği','çiftlik',2.2e10],['Deniz rüzgâr çiftliği','çiftlik',3e10],['Yüzen şehir','şehir',1.5e11]]],
tekno:['Holding Teknoloji Kampüsü',1e13,2.5e12,'istanbul',['hz',.01,'Bütün bantların %{} hızlı'],[['Kuantum çip','kutu',6e7],['İnsansı robot','robot',2.5e8],['Yapay zekâ beyni','ünite',4e9],['Ay üssü modülü','modül',1.5e11],['Füzyon santrali','santral',2e11]],0,1]};
// yurt dışı özel işleri: ülke: ad, bedel (o ülkenin parasıyla), ürünler
const TZU={iq:['Hurma bahçesi',8e5,[['Hurma','ton',1900],['Hurma özü','ton',4200],['Hurma çikolatası','ton',9800]]],az:['Petrol kuyusu',2e6,[['Ham petrol','varil',125],['Doğal gaz','bin m³',620],['Madeni yağ','ton',2900]]],eg:['Pamuk çiftliği',1.6e6,[['Uzun elyaf pamuk','ton',3600],['İnce iplik','ton',7800],['Nevresim takımı','takım',85]]],gb:['Çay harmanı evi',2.4e6,[['Paket çay','koli',46],['Özel harman','koli',130],['Hediye kutusu','koli',310]]],es:['Zeytinyağı evi',4.5e6,[['Dökme zeytinyağı','ton',5200],['Sızma zeytinyağı','ton',8400],['Gurme şişe','koli',210]]],nl:['Lale serası',7e6,[['Kesme lale','koli',38],['Lale soğanı','koli',95],['Nadir tür','koli',420]]],ru:['Nikel madeni',1.1e9,[['Nikel cevheri','ton',9200],['Saf nikel','ton',154e4],['Paladyum','kg',29e5]]],sa:['Deniz suyu arıtma tesisi',9e7,[['İçme suyu','bin m³',4300],['Sanayi suyu','bin m³',6100],['Deniz tuzu','ton',560]]],it:['Moda evi',3.6e7,[['Deri çanta','çanta',640],['El yapımı ayakkabı','çift',480],['Takım elbise','takım',1900]]],fr:['Parfüm evi',6.5e7,[['Kolonya','koli',540],['Parfüm','koli',2100],['Özel seri parfüm','koli',9400]]],ae:['Altın atölyesi',4.3e8,[['Gram altın','kutu',56e3],['Altın takı','kutu',98e3],['Külçe altın','kilo',51e4]]],cn:['Ekran paneli tesisi',1.3e9,[['Televizyon paneli','kutu',5200],['Telefon ekranı','kutu',9100],['Katlanır ekran','kutu',23e3]]],de:['Spor otomobil atölyesi',2.9e8,[['Klasik otomobil','araç',14e4],['Spor otomobil','araç',26e4],['Yarış otomobili','araç',95e4]]],jp:['Robot laboratuvarı',7.8e10,[['Robot kol','adet',52e5],['Hizmet robotu','adet',98e5],['İnsansı robot','adet',31e6]]],us:['Veri merkezi',7.8e8,[['Sunucu kirası','sunucu',5400],['Bulut hizmeti','paket',21e3],['Yapay zekâ hesabı','paket',14e4]]],
in:['Baharat evi',4.5e8,[['Zerdeçal','ton',16e4],['Karabiber','ton',65e4],['Safran','kilo',26e4]]],id:['Kauçuk ve palmiye çiftliği',1.05e11,[['Palmiye yağı','ton',1.9e7],['Doğal kauçuk','ton',3.3e7],['Lateks eldiven','koli',6.5e5]]],ar:['Soya çiftliği',6.5e9,[['Soya fasulyesi','ton',6.2e5],['Soya yağı','ton',1.9e6],['Soya proteini','ton',3.4e6]]],br:['Kahve çiftliği',3.8e7,[['Çekirdek kahve','çuval',2200],['Kavrulmuş kahve','koli',780],['Kapsül kahve','koli',1350]]],mx:['Otomobil parçası fabrikası',3.1e8,[['Araç kablosu','takım',5200],['Araç koltuğu','takım',9800],['Ön konsol','adet',14500]]],
ca:['Ahşap ev fabrikası',2.5e7,[['Çam kereste','m³',420],['Ahşap duvar paneli','koli',980],['Hazır ahşap ev','ev',185e3]]],no:['Somon çiftliği',2.3e8,[['Taze somon','ton',92e3],['Füme somon','ton',26e4],['Somon havyarı','ton',52e4]]],se:['Rulman fabrikası',4e8,[['Rulman','koli',4200],['Kamyon rulmanı','koli',11e3],['Rüzgâr türbini rulmanı','adet',62e4]]],za:['Platin ve elmas madeni',8.6e8,[['Platin','kilo',97e4],['Ham elmas','karat',2800],['Pırlanta','karat',42e3]]],fi:['Telekom fabrikası',5.5e7,[['5G anteni','kutu',5200],['Baz istasyonu','adet',38e3],['Şehir şebekesi','şehir',19e5]]],
au:['Lityum madeni',1.2e8,[['Lityum cevheri','ton',1350],['Lityum hidroksit','ton',17e3],['Pil malzemesi','ton',31e3]]],cl:['Bakır madeni',1e11,[['Bakır konsantresi','ton',2.4e6],['Saf bakır','ton',1.2e7],['Bakır tel','ton',1.35e7]]],ch:['Saat atölyesi',1.35e8,[['Kol saati','kutu',5200],['Altın saat','adet',14500],['Özel seri saat','adet',92e3]]],kr:['Bellek çipi fabrikası',4.6e11,[['Bellek çipi','kutu',1.9e6],['Sunucu belleği','kutu',7.5e6],['Yapay zekâ belleği','kutu',3.2e7]]],tw:['Mikroçip fabrikası',1.9e10,[['Otomobil çipi','kutu',62e3],['Telefon işlemcisi','kutu',31e4],['Yapay zekâ çipi','kutu',2.4e6]]]};
for(const u in TZU){const[ad,b,l]=TZU[u];TZ['y_'+u]=[ad,Math.round(b*FX0[MK[u][1]]*3.5/1e7)*1e7,b,'yd-'+u,['mk',.02,MK[u][0]+' için sattığın mal %{} pahalı'],l,u]}
const tzO=k=>(S.tz||[]).find(a=>a.k==k),tzC=k=>TZ[k][6]?MK[TZ[k][6]][1]:'try',tzKr=k=>TZ[k][6]?S.kr[tzC(k)]:1,tzMx=k=>TZ[k][7]?1/0:TZ[k][5].length,tzUr=a=>Math.min(a.lv,TZ[a.k][5].length),
 // sınırsız tesis: 5'ten sonra her seviye bir öncekinden TZB kat pahalı, üretimi TZQ katına çıkarır. Faydası TZF seviyede durur
 TZB=1.6,TZQ=1.35,TZF=10,tzKt=k=>TZ[k][7]?TZQ**Math.max(0,(tzO(k)?.lv||0)-TZ[k][5].length):1,tzNk=k=>TZ[k][6]?1:TZ[k][1]>=1e12?1.5:TZ[k][1]>=2.5e11?1.25:1,tzFl=a=>Math.min(a.lv,TZF),
 tzF=(k,l)=>TZ[k][2]*(l>4?TZM[4]*TZB**(l-4):(TZ[k][6]?[1,.8,1.1]:TZM)[l]),tzT=(k,l)=>Math.round((10+5*Math.min(l,TZF))*(TZ[k][6]?1:1+Object.keys(TZ).indexOf(k)*.1)), // l: 0 ilk kuruluş
 tzE=(t,c=1)=>{if(!S.tz?.length)return 1;let m=1;for(const a of S.tz)if(TZ[a.k][4][0]==t)m*=1+c*tzFl(a)*TZ[a.k][4][1];return m},tzMk=mk=>{const a=S.tz?.length&&tzO('y_'+mk);return a?1+.02*a.lv:1},
 tzV=(k,i)=>tzF(k,i)/TZN/tzNk(k)/(1-TZG)*tzKt(k),tzQ=(k,i)=>tzV(k,i)/30/TZ[k][5][i][2],tzTam=(k,i)=>TZ[k][5][i][2]*(TZ[k][6]?FX0[tzC(k)]:1)>=1e6, // aylık normal ciro, günlük üretim, tane tane mi satılır
 tzCap=(k,i)=>Math.max(30*tzQ(k,i),tzTam(k,i)?2:0),tzN=(a,i)=>tzTam(a.k,i)?Math.floor((a.st[i]||0)+1e-6):a.st[i]||0,
 // fiyat dalgası: her ürünün kendi temposu var, normalin %22 altı ile üstü arasında gezer
 tzW=(k,i,d=S.d)=>{let h=i*37+11;for(const c of k)h=(h*31+c.charCodeAt(0))%9973;return 1+.22*Math.sin(2*Math.PI*(d/(40+h%31)+h%97/97))},
 tzP=(k,i,d)=>TZ[k][5][i][2]*tzW(k,i,d)*tzE('tz'),
 tzKil=k=>tzO(k)||value()>=TZ[k][1]?0:TZ[k][1],tzLic=k=>!TZ[k][6]||!!S.lic[TZ[k][6]],
 tzVal=a=>((a.bed||0)*.7+TZ[a.k][5].reduce((s,x,i)=>s+(a.st[i]||0)*x[2]*.5,0))*tzKr(a.k),tzTop=()=>(S.tz||[]).reduce((s,a)=>s+tzVal(a),0),
 tzGd=a=>{let v=0;for(let i=0;i<tzUr(a);i++)if((a.st[i]||0)<tzCap(a.k,i)-1e-6)v+=tzV(a.k,i)*TZG;return v*tzKr(a.k)}, // aylık gideri, ₺
 tzNet=a=>{let v=0;for(let i=0;i<tzUr(a);i++)v+=tzV(a.k,i)*(TZA*tzE('tz')-TZG);return v*tzKr(a.k)}; // sürekli alıcıyla ayda kalan
const TZE=[['tzh',.6],['tzm',.25],['tzb',.15]];
// satış parası: yurt dışındaki iş kendi parasıyla kazandırır
function tzGel(a,v,not){const c=tzC(a.k),l=v*tzKr(a.k);if(!(v>0))return 0;if(c=='try')cg('tz',v,not);else if(S.auto)cg('tz',v*S.kr[c]*.985,not);else{S.w[c]+=v;kay('tz',0,not+'. Döviz hesabına',fx(c,v))}a.m.ci+=l;S.all+=l;return v}
function tzSat(a,i,or){const n=tzN(a,i),x=TZ[a.k][5][i];if(!(n>0))return 0;a.st[i]-=n;return tzGel(a,n*(or?x[2]*or*tzE('tz'):tzP(a.k,i)),TZ[a.k][0]+', '+tzMik(a.k,i,n)+' '+low(x[0]))}
const tzMik=(k,i,n)=>(n<10&&!tzTam(k,i)?n.toLocaleString('tr-TR',{maximumFractionDigits:1}):num(Math.floor(n+1e-6)))+' '+TZ[k][5][i][1];
// bedel öder: yurt dışı işi o ülkenin parasıyla yazılır, istenirse kasadan ₺ (o günün kuru), istenirse cüzdandaki dövizle ödenir (dv)
const tzTl=(k,v)=>v*tzKr(k),tzDv=(k,v)=>!!TZ[k][6]&&(S.w[tzC(k)]||0)>=v;
function tzPay(k,v,not,dv){const c=tzC(k),t=tzTl(k,v);if(dv){if(!tzDv(k,v))return 0;S.w[c]-=v;cg('dov',t,fx(c,v)+' cüzdandan')}else if(!(S.cash>=t))return 0;cg('tzk',-t,not+(TZ[k][6]?', '+fx(c,v):''));return 1}
function tzKur(k,dv){const a=tzO(k),l=a?a.lv:0;if(a&&(a.b>0||l>=tzMx(k))||tzKil(k)||!tzLic(k))return 0;const v=tzF(k,l);if(!tzPay(k,v,TZ[k][0]+', '+(l+1)+'. seviye',dv))return 0;const o=a||{k,lv:0,st:[],oto:0,m:{ci:0,gi:0},kz:0,bed:0};if(!a)(S.tz??=[]).push(o);o.bed+=v;o.b=o.T=tzT(k,l);return 1}
function tzDay(){for(const a of S.tz||[]){const[ad,,,,,l]=TZ[a.k],kr=tzKr(a.k);if(a.b>0&&--a.b<=0){a.b=0;a.lv++;const y=l[a.lv-1];if(y)a.st[a.lv-1]=0;say(ad+' '+a.lv+'. seviyede, '+(y?low(y[0])+' üretimi başladı':'üretimi arttı'));if(!gone)snd('big')}
 for(let i=0;i<tzUr(a);i++){const q=tzQ(a.k,i),n=Math.min(q,Math.max(0,tzCap(a.k,i)-(a.st[i]||0)));if(n>0){const g=tzV(a.k,i)/30*TZG*n/q*kr;for(const[e,r]of TZE)owe(e,g*r,ad);a.m.gi+=g}
  if(gone&&!a.oto){if(n>0)tzGel(a,n*l[i][2]*TZK*tzE('tz'),ad+', '+low(l[i][0])+', sen yokken');continue}a.st[i]=(a.st[i]||0)+n;if(a.oto)tzSat(a,i,TZA)}}}
function tzMonth(tot,vp){let z=0;for(const a of S.tz||[]){const x=a.m.ci-a.m.gi,v=vp(a);a.lm=x-v;a.kz=(a.kz||0)+x-v;z+=x;a.m={ci:0,gi:0}}tot.net+=z;tot.tz=(S.tz||[]).length?z:0}
/* haftalık vergi: her oyun ayının vergisi S.vb'de birikir (g gelir, k kalkınma, h hammadde, n ay sayısı, b borç kalan), gerçek zamanla haftada bir alınır.
   S.vgs sıradaki ödeme anı. Kasa yetmezse kalan b'ye geçer: her ay sonunda kesilir, ödenmeyene ayda VGG gecikme eklenir */
const VGT=7*864e5,VGG=.04,vbS=()=>S.vb??={g:0,k:0,h:0,n:0,b:0},vbT=()=>{const v=S.vb;return v?v.g+v.k+v.h+v.b:0},vgKl=()=>{const h=Math.max(0,(S.vgs||0)-Date.now())/36e5;return h>=24?Math.floor(h/24)+' gün '+Math.floor(h%24)+' saat':h>=1?Math.floor(h)+' saat':'1 saatten az'};
// son güne bırakmadan ödeyen birikmiş vergiden %5 az öder, borçta indirim olmaz
const VEI=.05,vbE=()=>(S.vgs||0)-Date.now()>864e5,vbI=()=>{const v=S.vb;return v&&vbE()?(v.g+v.k+v.h)*VEI:0};
function vbKes(m,not){const v=vbS(),t=vbT();if(!(t>=1)||!(m>=1))return 0;const o=Math.min(1,m/t);for(const[k,n]of[['b','Önceki haftadan kalan vergi'],['g','Gelir vergisi'],['h','Hammadde vergisi'],['k','Kalkınma payı']])if(v[k]>0){cg('vergi',-v[k]*o,n+not);v[k]*=1-o}if(o==1)v.n=0;return t*o}
function vgOde(){const n=Date.now();if(!(S.vgs>0)||S.vgs>n+VGT)S.vgs=n+VGT;if(n<S.vgs)return;S.vgs=n+VGT;S.vgu=0;const v=vbS(),t=vbT(),ay=v.n;if(t<1)return;vbKes(Math.min(t,Math.max(0,S.cash)),', haftalık');const k=vbT();
 if(k>=1)S.vb={g:0,k:0,h:0,n:0,b:k};snd(k>=1?'no':'buy');dlg('Haftalık vergi günü',`<p><b>${tl(t-k)}</b> vergi ödendi${ay?', '+ay+' oyun ayının vergisi':''}.</p>`+(k>=1?`<p class="bad">Kasan yetmedi, ${tl(k)} borç kaldı. Her ay sonunda kasandan kesilir, ödenmeyene ayda %4 gecikme eklenir.</p>`:'<p class="s">Sıradaki ödeme gerçek zamanla 1 hafta sonra.</p>'),[['Tamam','x','buy']])}
function vgUy(){if(!S.vgu&&vbT()>=1&&S.vgs-Date.now()<864e5){S.vgu=1;say('Haftalık vergi '+vgKl()+' sonra, birikmiş vergin '+tl(vbT()))}}
function month(){{const v=vbS();if(v.b>=1){const m=Math.min(v.b,Math.max(0,S.cash));if(m>=1)cg('vergi',-m,'Haftalık vergiden kalan borç');v.b=(v.b-m)*(1+VGG);if(v.b<1)v.b=0}}let tot={sale:0,cost:0,tax:0,net:0};const vg=vgH(S.d-1);S.vgn=Math.min(VGA,(S.vgn||0)+1);const vp=o=>vg.l.find(x=>x[0]==o)?.[2]||0;
 gdZ=1;for(const k in S.ow){const l=Object.entries(S.owd).filter(x=>x[0].startsWith(k+'|')),t=l.reduce((a,x)=>a+x[1],0);if(t>0)for(const[y,v]of l)cg(k,-v/t*S.ow[k],y.slice(k.length+1));else cg(k,-S.ow[k])}gdZ=0;S.ow={};S.owd={};
 for(const f of S.fs){if(f.b)continue;const m=f.m;
m.pre=mPre(m);m.tax=vp(f);m.net=m.pre-m.tax;f.kz=(f.kz||0)+m.net;
  tot.sale+=(m.sale||0)+(m.fas||0);tot.net+=m.pre;f.lm=m;f.m={}}
 tot.dep=S.odp;tot.net-=S.odp;S.odp=0;
 tot.em=S.emw;tot.net+=S.emw;S.emw=0;
 isMonth(tot,vp);tzMonth(tot,vp);
 tot.vk=vg.k;tot.gv=vg.gv;tot.hv=vg.hv;tot.tax=vg.v+vg.gv+vg.hv;tot.net-=tot.tax;S.hv=0;{const v=vbS();v.h+=vg.hv;v.g+=vg.v;v.k+=vg.gv;v.n++}
 const dv=rivT()*DIV;cg('tem',dv);tot.net+=dv;tot.div=dv;
 if(S.ipo&&tot.net>0){const o=tot.net*S.ipo;cg('ort',-o);tot.net-=o;tot.ort=o}
 krW(tot);tot.mal=(malT()-S.mg0)*.8;S.mg0=malT();
 S.hist=[...S.hist,Math.round(tot.net)].slice(-12);S.last=tot;if(open_().length)say('Ay kapandı: '+(tot.net>=0?'+':'')+tl(tot.net))}
function seize(){S.neg=0;const l=[...S.fs].sort((a,b)=>(a.b?a.paid*.6:inv(a))-(b.b?b.paid*.6:inv(b)));const f=l[0];
 if(!f&&S.is.length){const a=S.is.reduce((x,y)=>iVal(x)<iVal(y)?x:y);cg('mal',iVal(a)*.5,'Banka sattı, '+iAd(a));S.is=S.is.filter(x=>x!=a);if(!gone)dlg('Banka el koydu',`<p>Ek hesap ${EKG} gün boyunca aşıldı. ${iAd(a)} satıldı.</p>`,[['Anladım','x']])}
 if(!f&&!S.is.length&&S.tz?.length){const a=S.tz.reduce((x,y)=>tzVal(x)<tzVal(y)?x:y);cg('mal',tzVal(a)*.6,'Banka sattı, '+TZ[a.k][0]);S.tz=S.tz.filter(x=>x!=a);if(!gone)dlg('Banka el koydu',`<p>Ek hesap ${EKG} gün boyunca aşıldı. ${TZ[a.k][0]} satıldı.</p>`,[['Anladım','x']])}
 if(f){const v=(f.b?(f.paid||0)*.4:inv(f)*.45);cg('mal',v,'Banka sattı, '+fN(f));drop(f);if(!gone)dlg('Banka el koydu',`<p>Ek hesap ${EKG} gün boyunca aşıldı. ${C[f.c].ad} ${(f.p=='iha'?'İHA':P[f.p].ad.toLocaleLowerCase('tr'))} fabrikası ${tl(v)} bedelle satıldı.</p>`,[['Anladım','x']]);S.sz=gone?f.p:0}
 if(!S.fs.length&&S.cash+S.rw.reduce((s,a)=>s+rVal(a),0)+isT()+tzTop()<3e6)S.bust=1}
function drop(f){hdSat(f);const bn=bnL(f);if(bn.length){bn[0].ana=0;bn[0].ba=f.ba||0;for(const b of bn.slice(1))b.ana=bn[0].id}for(const d of S.deals)if(d.f==f.id)dlSet(d);if(S.me==f.id)S.me=0;if(f.b&&f.mir)S.mir.on=0;S.fs=S.fs.filter(x=>x!=f);S.deals=S.deals.filter(d=>d.f!=f.id);if(S.tas?.f==f.id)S.tas=null;if(fid==f.id)fid=0;S.os=S.os.filter(o=>o.on||ofP(o.p).length)}
/* ---------- anlaşma ve taşeron teklifleri ---------- */
// sözleşme ve fason müşterisi
const sozF=(r,g)=>taze(()=>firma(r,g),'wl',30);
const slots=()=>Math.min(8,3+Math.floor(S.hq.paz/2)+Math.floor(open_().length/3));
// anlaşma malını elden teslim: d.pre gelecek haftalara sayılan, d.pd bu haftadan parası alınan
const dlA=d=>d.k=='m'?d.q-d.got:d.v*WK*d.t-d.got-(d.pre||0),dlW=d=>d.k=='m'?dlA(d):d.v*WK-d.got;
// sözleşme biter: k 'm' miktarlı (mal tamamlanınca), yoksa süreli (tarihi gelince)
let hfB=0; // gün döndü ama haftanın hesabı henüz kapanmadı: süreli sözleşmenin d.t'si bir hafta geride
const dlDay=d=>d.k=='m'?d.end??S.d+d.t*7:S.d-S.d%7-hfB*7+7*d.t;
// erken teslim primi: kalan süreye göre bedelin %1'i ile %5'i arası. Eksik hafta varsa prim yok
const dlE=d=>Math.max(0,dlDay(d)-S.d),dlR=d=>{const n=dlE(d);return n<1||d.no?0:Math.min(.05,.01+.04*n/((d.t+(d.k=='m'?0:d.age||0))*7))};
const dlDone=d=>dlA(d)<Math.max(1,uv(fO(d.f).p)*.02);
function dlEnd(d,why,ok){const pr=ok?dlR(d):0,pa=dlSet(d,pr);const er=pr&&d.pm?dlE(d):0;S.deals=S.deals.filter(x=>x!=d);const f=fO(d.f);S.dh=[{who:d.who,p:f?.p,k:d.k,why,ok:ok||why=='Süresi doldu'?1:0,d:S.d,pa,er,pm:d.pm},...(S.dh||[])].slice(0,4);say(d.who+' sözleşmesi bitti. '+why+(pa?'. Paran geldi, +'+pa:'')+(er?', erken teslim primin +'+d.pm:''))}
function signDl(i){const d=S.od.splice(i,1)[0];if(!d)return;if(d.k=='m')d.end=S.d+d.t*7;S.deals.push(d);return d}
function giveDl(d,all,oto){const f=fO(d.f),u=uv(f.p),h=oto?avA(f.p,f.id):stk(f.p),ih=all?dlA(d):dlW(d); // kalan bir tanenin altındaysa da verilir, yoksa sözleşme hiç bitmezdi
 const n=h>=ih-1e-6?ih:h>=dlW(d)-1e-6&&h<u?dlW(d):Math.floor(h/u+1e-6)*u;if(!(n>1e-6))return 0;let g=0,ps=0;for(const[x,v]of pull(f.p,C[f.c].r,n,0,oto?f.id:0)){g+=v;if(x.d?.t=='tas')ps+=v*d.pf*tsh()}
 const w=Math.min(g,Math.max(0,dlW(d))),lp=d.k!='m'&&dlA(d)-g<1?Math.max(0,d.got-(d.pd||0)):0,v=dlPay(d,g+lp);d.got+=w;d.pd=(d.pd||0)+w+lp;d.pre=(d.pre||0)+g-w;cg('depo',-ps,d.who+' sözleşmesi');if(ps)add(f,'tr',ps);f.td.sold=(f.td.sold||0)+g;f.td.sale=(f.td.sale||0)+v;f.td.cost=(f.td.cost||0)+ps;if(dlDone(d))dlEnd(d,'Mal tamam',1);return v-ps}
// yurt dışı sözleşmesi: d.mk ülke, d.kr imza günkü kur. Para o ülkenin parasıyla gelir, nakliyesi teslimde kesilir
const dlTr=d=>d.mk?trP(fO(d.f),d.mk,0):0,dlN=d=>d.pf-dlTr(d),dlF=(d,x)=>x*d.pf/(d.mk&&MK[d.mk][1]!='try'?d.kr:1),dlC=d=>d.mk?MK[d.mk][1]:'try';
function dlPay(d,x){if(!(x>0))return 0;const f=fO(d.f),v=dlL(d,x),tr=x*dlTr(d);d.bk=(d.bk||0)+x;cg('nak',-tr,d.who+' sözleşmesi, '+(d.mk?MK[d.mk][0]:''));if(tr&&f)add(f,'tr',tr);if(f)add(f,'sale',v);S.all+=v;return v-tr}
// biriken bedel: d.bk ile henüz yazılmamış haftalık teslimler (got - pd)
const dlL=(d,x)=>dlF(d,x)*(S.kr[dlC(d)]||1),dlB=d=>(d.bk||0)+(d.k=='m'?0:Math.max(0,d.got-(d.pd||0))),dlT=()=>S.deals.reduce((a,d)=>a+(fO(d.f)?dlL(d,dlB(d)):0),0);
// sözleşmenin bütün parası bir kerede, bittiği gün gelir
function dlSet(d,pr){if(d.k!='m'){dlPay(d,Math.max(0,d.got-(d.pd||0)));d.pd=d.got}const x=d.bk||0,k=dlC(d),y=dlF(d,x);d.bk=0;if(!(x>0))return'';
 const ode=(v,n)=>{if(k=='try')cg('sat',v,n);else if(S.auto)cg('sat',v*S.kr[k]*.985,n);else{S.w[k]+=v;kay('sat',0,n+'. Döviz hesabına',fx(k,v))}};ode(y,d.who+' sözleşmesinin parası');
 if(pr){const f=fO(d.f),v=y*pr,l=v*(S.kr[k]||1);ode(v,d.who+', erken teslim primi');if(f)add(f,'sale',l);S.all+=l;d.pm=fx(k,v)}return fx(k,y)}
// bitene kadar cepten çıkacak hammadde, elektrik ve nakliye
const dlM=d=>{const f=fO(d.f);return Math.max(0,dlA(d))*(rawP(f)+P[f.p].en+dlTr(d))};
const dlU=f=>Object.keys(S.lic).filter(k=>S.lic[k]&&MK[k]&&k!=C[f.c].r);
function mkUl(){const l=open_().flatMap(f=>dlU(f).map(k=>({f,k}))).sort(()=>Math.random()-.5),s=new Set(),out=[];for(const{f,k}of l){if(s.has(k)||out.length>2)continue;s.add(k);const M=Math.random()<.5,t=M?3+Math.floor(Math.random()*3):4+Math.floor(Math.random()*3),v=Math.round(capM(f)*(.25+Math.random()*.4)/1e4)*1e4;
 if(v>0)out.push({k:M?'m':undefined,q:M?v*WK*t:0,f:f.id,mk:k,kr:S.kr[MK[k][1]]||1,who:alici(k,f.p,Math.round(v/uv(f.p)),v).who,v,pf:priceF({...f,rt:1},k)*(.94+Math.random()*.1)*SZG,t,got:0,ok:0,no:0,ng:0,age:0})}return out}
// sözleşme miktarı tam adet olur: 3,3 motor yerine 3 motor. Haftada bir tane bile çıkmayan üründe miktarlı sözleşmeye döner
function dlTam(d){const f=fO(d.f),u=uv(f.p),cap=capM(f),r=x=>{const n=Math.max(1,Math.round(x/u+1e-9));return n};
 if(d.k!='m'){const w=d.v*WK;if(w>=u*.75){let n=r(w);if(n>1&&n*u/WK>cap)n--;d.v=n*u/WK;return d}d.k='m';d.q=w*d.t}
 let n=r(d.q);if(n>1&&n*u>cap*WK*d.t)n--;d.q=n*u;while(d.q>cap*WK*d.t*.95&&d.t<26)d.t++;d.v=d.q/(WK*d.t);return d}
function mkDeals(){const o=open_();S.od=o.length?[[.5,.97,2,'m'],[.75,1,4,'m'],[.3,.97,4],[.8,1.02,6]].map(([a,p,t,k])=>{const f=rnd(o),r=C[f.c].r;const v=Math.round(capM(f)*a/1e4)*1e4;return{k,q:k?v*WK*t:0,f:f.id,who:sozF(r,P[f.p].g),v,pf:p*(r=='k'?1.06:1)*SZG,t,got:0,ok:0,no:0,ng:0,age:0}}).filter(d=>d.v>0).concat(mkUl()).map(dlTam):[]}
// fason teklifleri: ücret, aynı malı kendin satsan kalacak paraya göre belirlenir. Çoğu ondan iyi, acil iş en iyisi, arada kötüsü de çıkar
const fsW=(f,v)=>v*Math.max(.12,priceF(f,f.mk)-rawP(f)-P[f.p].en*bufM('en')-trP(f,f.mk,f.air));
function mkTas(){const o=open_().filter(f=>f.up?.k!='b'&&capM(f)>0);S.to=o.length?[.25,.45,.7].map((sh,i)=>{const f=rnd(o),ac=i<2&&Math.random()<.3?1:0,T=ac?7:7*(1+Math.floor(Math.random()*4)),v=capM(f)*sh*T/30,x=ac?1.3+Math.random()*.2:i==1?1.08+Math.random()*.22:.88+Math.random()*.4;return{f:f.id,who:sozF(C[f.c].r,P[f.p].g),sh,T,t:T,v,ac,fee:Math.max(1e4,Math.round(fsW(f,v)*x/1e3)*1e3)}}):[]}
// parça anlaşması: kalıp parası bir kere ödenir, sonra eksik parçayı atölye piyasadan %12 ucuza yapar
const ptC=k=>Math.max(2e4,Math.round(prN(k)*.1/1e4)*1e4),ptS=k=>prN(k)*(1-prK(k))*PCM*(1-PTS);
/* ---------- haberler ---------- */
const big=()=>Math.max(6e3,open_().reduce((a,f)=>a+P[f.p].R*f.n*frac(f),0)*.02),spd=(x,t)=>()=>{const c=big()*x;cg('olay',-c,EV[S.ev]?.[0]);if(t)t()},bf=(k,m,t)=>()=>S.buf.push({k,m,t:Math.ceil(t/4)});
const EV=[['Elektrik zammı geldi','Sanayi tarifesi bu ay yükseldi.',['Tasarruf yatırımı yap',()=>tl(big()*1.2)+' öde, zam seni etkilemesin',spd(1.2)],['Zammı öde','15 gün enerji %35 pahalı',bf('en',1.35,60)]],
['İşçiler zam istiyor','Pazar pahalı, kira yüksek diyorlar.',['Ara zam ver',()=>tl(big()*1.5)+' öde, moral yükselsin',spd(1.5,()=>open_().forEach(f=>f.mo=Math.min(100,f.mo+15)))],['Bekleyin de','Moral her fabrikada 18 puan düşer',()=>open_().forEach(f=>f.mo=Math.max(0,f.mo-18))]],
['Nakliyeciler kontak kapattı','Mazot zammına tepki var.',['Özel filo kirala',()=>tl(big()*1.3)+' öde, yollar açık kalsın',spd(1.3)],['Pahalı taşı','8 gün nakliye 1,8 kat',bf('tr',1.8,30)]],
['Kuraklık haberi','Hammadde fiyatları fırladı.',['Şimdiden stok yap',()=>tl(big()*1.4)+' öde, fiyatın sabit kalsın',spd(1.4)],['Göze al','11 gün hammadde %14 pahalı',bf('raw',1.14,45)]],
['Televizyon ekibi geldi','Üretimi ekrana taşımak istiyorlar.',['Tanıtım yap',()=>tl(big()*1.6)+' öde, 11 gün talep %30 artsın',spd(1.6,bf('dem',1.3,45))],['Kısa röportaj','4 gün talep %10 artar',bf('dem',1.1,15)]],
['Vergi denetimi','Müfettişler defterleri istedi.',['Mali müşavir tut',()=>tl(big()*.9)+' öde, sorun çıkmasın',spd(.9)],['Kendin hallet','Yarı ihtimalle ceza yersin',()=>{if(Math.random()<.5){cg('ceza',-big()*2.4,'Vergi denetimi');say('Eksik evrak çıktı, ceza kesildi')}else say('Denetim temiz geçti')}]],
['Kayınço iş istiyor','“Abi ben her işi yaparım” diyor.',['İşe al','Kimse memnun değil, moral 6 düşer ama evde huzur var',()=>open_().forEach(f=>f.mo=Math.max(0,f.mo-6))],['Harçlık ver, gönder',()=>tl(big()*.4)+' gider',spd(.4)]],
['Rakip fiyat kırdı','Aynı ürünü ucuza satıyorlar.',['Reklamla karşılık ver',()=>tl(big()*1.5)+' öde, müşterin kalsın',spd(1.5)],['Bekle, yorulurlar','11 gün talep %22 düşer',bf('dem',.78,45)]],
['Kediler depoya yerleşti','Forklift şoförü yavruları uyandırmak istemiyor.',['Mama al, kalsınlar',()=>tl(big()*.15)+' öde, moral 8 artsın',spd(.15,()=>open_().forEach(f=>f.mo=Math.min(100,f.mo+8)))],['Bahçeye taşı','Bir şey değişmez',()=>{}]]];
const FAL=['Fincanda bir gemi var. Mal yola çıkmış, para geliyor.','Üç vakte kadar bir imza görünüyor.','Bir kuş, ağzında haber. Müşteri memnun kalmış.','Yolun açık, dibinde kabarmış bir kasa var.','Uzun boylu biri seni kıskanıyor. Rakip olabilir.','Balık çıktı. Kısmet büyük.'];
/* ---------- biçim ---------- */
const UN=['','\u00a0Bin','\u00a0Mn','\u00a0Mr','\u00a0Tn','\u00a0Kt','\u00a0Kn','\u00a0Sk'];
function num(n){if(n<0)return'−'+num(-n);if(!isFinite(n))return'∞';let i=0;while(n>=1e3&&i<UN.length-1&&(i||n>=1e4)){n/=1e3;i++}return n.toLocaleString('tr-TR',{maximumFractionDigits:i?(n<10?2:n<100?1:0):0})+UN[i]}
const tl=n=>num(n)+'\u00a0₺',fx=(k,n)=>k=='try'?tl(n):FXN[k][1]+num(n),kf=x=>x.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:x<.1?4:x<5?3:2}),pc=x=>'%'+Math.round(x*100);
const amt=(p,v)=>{const n=v/(P[p].up*.6);return(n<10?n.toLocaleString('tr-TR',n<1?{maximumSignificantDigits:1}:{maximumFractionDigits:1}):num(Math.round(n)))+' '+P[p].u};
const AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'],date=d=>`${d%30+1} ${AY[Math.floor(d/30)%12]} ${2027+Math.floor(d/360)}`;
const ayS=m=>!isFinite(m)||m<=0?'hiç':m>=24?(m/12).toLocaleString('tr-TR',{maximumFractionDigits:1})+' yıl':Math.ceil(m)+' ay';

// hammaddeden çıkan ürün: 'yapar' miktar, 'rBir' tek cümlelik oran (100 kilo meyve ile 67 litre meyve suyu)
const pAd=p=>p=='iha'?P[p].ad:low(P[p].ad),yapar=(p,v,k=1)=>amt(p,v/(rW(p)*k)),
 rBir=(p,k=KRS[p][0])=>{const g=RG[GOF[p]],u=g[2],h=low(g[0]),b=g[3]/(rW(p)*k),n=b/uv(p),s=x=>x.toLocaleString('tr-TR',{maximumFractionDigits:x<10?1:0});
 if(n<1&&P[p].up>=1e4)return`1 ${P[p].u=='adet'||pAd(p).includes(P[p].u)?'':P[p].u+' '}${pAd(p)} için ${s(1/n)} ${u} ${h} gerekir`;
 let q=1;if(u!='ton')while(q*n<10&&q<1000)q*=10;return`${q==1000&&u=='kilo'?'1 ton':num(q)+' '+u} ${h} ile ${pAd(p).includes(P[p].u)?amt(p,b*q).replace(P[p].u,''):amt(p,b*q)+' '}${pAd(p)} çıkar`};
