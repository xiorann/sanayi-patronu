# 13.4 planı (yarım iş, sürüm çıkınca bu dosya silinir)

Dal: `claude/ulkeler-arasi`, 13.3'ün üstünde. Hangi adımın bittiği en alttaki listede.

## Ülkeler arası tedarik
- Kural: mal çıkış ülkesinin stokundan düşer, nakliye ve gümrük peşin ödenir, yol süresi bitince varış ülkesine girer. Aynı mal iki kez sayılmaz.
- Bölge: Türkiye ve Kıbrıs tek bölge (`ulk(c)=='t'`), her yabancı ülke ayrı bölge.
- Parça artık yalnız aynı bölgedeki fabrikaya kendiliğinden gider. Başka ülkedeki parça sevkiyatla gider. Bugün parça ülkeler arasında bedavaya yakın ve anında geçiyor, düzeltilen bu.
- `S.yl`: yoldaki sevkiyatlar. `{id,p,a,b,q,t,c,ks}`: ürün, çıkış, varış, miktar, kalan gün, ödenen, satışa kapalı bantların payı.
- `S.yh`: düzenli hatlar `{p,a,b}`. Varış ülkesinin elindeki ve yoldaki parça azalınca 14 günlük gönderir. Kasada para yoksa göndermez.
- Varış: önce parçayı kullanan fabrikalara (30 günlüğe kadar), sonra o ülkedeki depolara. Yer yoksa gümrükte bekler, oyuncu orada satabilir.
- Nakliye `trP` ile, gümrük `MK[ülke][5]`, süre `MK[ülke][6]`.
- Eski kayıt: parçası başka ülkeden gelen fabrikalar için düzenli hat kendiliğinden kurulur, üretim durmaz.
- Ekran: Depo > Ülkeler arası.

## Teknoloji transferi
- Bir ülkenin uzman olduğu ürünü orada 30 gün üreten oyuncu, bilgisini bir kez ücret ödeyip alır.
- Etkisi: o ürünün hammaddesi öbür ülkelerdeki fabrikalarda %10 ucuz. Uzman ülkede %20 ucuzluk aynı kalır.
- `S.tkn`: alınanlar, `S.tkg`: üretilen gün, `S.tki`: süren transferler.
- Ekran: Holding > Yurt dışı > ülke.

## Durum
- [ ] core.js: bölgesel parça stoku, sevkiyat, düzenli hat
- [ ] core.js: teknoloji transferi
- [ ] Eski kayıt geçişi
- [ ] Ekranlar
- [ ] Testler, VER 134 ve NEW notları
