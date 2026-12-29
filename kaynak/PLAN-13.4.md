# 13.4 planı (yarım iş, sürüm çıkınca bu dosya silinir)

Başlangıç: `claude/ulkeler-arasi` (`b6181f4`), 13.3'ün üstünde. Devir dalı: `chatgpt/ulkeler-arasi`. Hangi adımın bittiği en alttaki listede.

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
- [x] core.js: bölgesel parça stoku, sevkiyat, düzenli hat
- [x] core.js: teknoloji transferi
- [x] Eski kayıt geçişi (13.2 kaynak kodundan üretilmiş yapay kayıt, 13.4 kayıt tekrar açılışı)
- [x] Ekranlar (Depo > Ülkeler arası; Holding > Yurt dışı > teknoloji; gerçek mobil tarayıcı testi açık)
- [x] Hedefli çekirdek/ekran içeriği testleri, VER 134 ve NEW notları
- [ ] Tam tarayıcı paketi, 320/390 px, tıklayarak oynama; ikinci inceleme ve yayın onayı

Test: `npm run test:ulkeler`. Yalnız kaynak değişti, canlı dosyalar/main değişmedi. 13.2 test kaydı `9a2a96c` kaynak kodundan yapay olarak üretildi; gerçek oyuncu kaydı değildir.
