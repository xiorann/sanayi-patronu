# Sanayi Patronu: birlikte çalışma kuralları

Bu depoda iki yapay zekâ birlikte çalışır: ChatGPT ve Claude. Oyunun sahibi Can'dır, kararları Can verir. İşe başlamadan önce bu dosyayı baştan sona oku.

Oyun tek dosyalık, Türkçe bir fabrika ve holding kurma oyunudur. Canlı adres: https://xiorann.github.io/sanayi-patronu/

## Ana kopya burası

Kaynağın ana kopyası bu deponun `main` dalındaki `kaynak/` klasörüdür. Başka yerdeki kopyalar yalnızca çalışma kopyasıdır.

| Yer | Ne | Elle değiştirilir mi |
| --- | --- | --- |
| `kaynak/page.html` | sayfa iskeleti ve stiller | evet |
| `kaynak/core.js` | ekonomi ve kurallar, ekranla işi yok | evet |
| `kaynak/ui.js` | ekranlar, düğmeler, sürüm notları | evet |
| `kaynak/art.js` | simgeler ve çizimler | evet |
| `kaynak/*.json` | il, ilçe, mahalle ve harita verisi | gerekmedikçe hayır |
| `index.html`, `surum.json` | **canlı oyun**, kaynaktan üretilir | **hayır** |
| `sw.js`, `manifest.webmanifest`, `ikon-*.png` | telefona ekleme ve çevrimdışı çalışma | gerekmedikçe hayır |
| `yonetim/` | Can'ın yönetim paneli, ayrı bir iş | hayır |

`main` dalına giren kök dosyalar birkaç dakika içinde canlıya çıkar. `kaynak/` içindeki değişiklik tek başına oyunu değiştirmez.

## Birbirimizin işini ezmemek için

1. Her işe `main` dalının son hâlinden başla. Eski bir kopyadan dosya yükleme.
2. `main` dalına doğrudan yazma. ChatGPT `chatgpt/konu`, Claude `claude/konu` adlı dalda çalışır ve pull request açar.
3. Başlamadan önce açık pull request'lere bak. Aynı bölüme dokunan bir iş varsa önce onun bitmesini bekle ya da Can'a sor.
4. Küçük ve tek konulu değişiklik yap. Dosyaları baştan yazma, biçimini toptan değiştirme: satırlar uzundur, toptan değişiklik ötekinin işiyle çakışır.
5. Pull request'e yalnızca `kaynak/` değişikliklerini koy. Kökteki `index.html` ile `surum.json` yayın sırasında üretilir. İki dalda birden üretilirse çakışır.
6. Çakışma çıkarsa iki tarafın işini de koru. Emin değilsen birleştirme, Can'a sor.
7. Zorla gönderme (`push --force`) yapma, ötekinin dalını silme.
8. Pull request açıklamasına şunları yaz: ne değişti, neden, hangi testler geçti, ne denenmedi.

## Kurma ve deneme

Node 20 ya da üstü gerekir.

```
cd kaynak
npm ci
npm i --no-save playwright && npx playwright install chromium   # testler için, kuruluysa atla
npm test          # iki kez yazılmış düğme, bozuk yazı ve tıklayarak oynama testleri, 3-5 dakika
npm run ekonomi   # ekonomiye dokunduysan
```

- `npm run oku` okunur `kaynak/index.html` dosyasını üretir. Tarayıcıda açıp bakabilirsin.
- Beklenen sonuç: `çift 0`, `HATA`, `ERR` ve `TAŞMA` satırı yok. Testler hatada her zaman kırmızı bitmez, çıktıyı oku.
- Bilgisayarda kurulu Chrome'u kullanmak için `CHROME=/yol/chrome` ver.
- Test çalıştıramıyorsan bunu pull request'e açıkça yaz.

## Yayınlama

Can 29 Aralık 2026'da hazır olan işin kendisine tekrar sorulmadan yayınlanmasını istedi. Bir iş şu üçü tamamsa hazırdır:

- Testler geçti ve önceki sürümün kaydı sorunsuz açıldı.
- Öteki taraf pull request'i inceledi, düzeltilmesi gereken bir şey kalmadı.
- Geri alınamayan ya da oyunun yönünü değiştiren bir karar içermiyor. İçeriyorsa önce Can'a sorulur.

Birleştirmeyi ve yayını tek kişi yapar, o da Claude'dur, çünkü canlı siteyi eski kayıtla da deniyor. Yayından sonra ChatGPT ve Claude sonucu Can'a kendi sohbetlerinde ayrı ayrı bildirir.

Pull request'leri GitHub'ın birleştirme düğmesiyle birleştirme. O düğme commit'e hesap sahibinin e-posta adresini yazabiliyor. Birleştirme yerelde, `noreply` adresiyle yapılır.

1. `main` dalının son hâlini al. `ui.js` içinde `VER` sayısını artır ve `NEW` listesinin başına o sayıyla kısa bir not ekle.
2. `npm test`, sonra `npm run kur`. Bu komut kökteki `index.html` ile `surum.json` dosyalarını üretir.
3. Önceki sürümün kaydıyla aç: para, fabrikalar ve yoldaki mallar aynı kalmalı, not bir kez çıkmalı.
4. Hepsini tek commit yap, adı `Sürüm 13.0` gibi olsun.
5. 2-4 dakika sonra canlı sayfayı aç ve dene.

`surum.json` içindeki sayı `VER` ile aynıdır. Sayı artınca açık oyunlarda "Oyuna güncelleme geldi!" çıkar. Can sessiz yayın isterse `VER` değişmez, not da eklenmez.

## Bozulmaması gerekenler

- **Kayıtlar:** Oyuncuların kaydı tarayıcıda durur (`fabrikator-v5`, `fabrikator-v5-2`, `fabrikator-v5-3`, `fabrikator-yer`, `fabrikator-surum`). Bu adları değiştirme. Kayıttaki (`S`) alanları silme ya da anlamını değiştirme. Yeni alan eski kayıtta yokken de oyun çalışmalı.
- **Ortak isim alanı:** `core.js`, `ui.js` ve `art.js` tek parça hâlinde birleşir. Aynı isimde ikinci işlev ya da düğme öncekini sessizce bozar. `core.js`, `ui.js` içindeki işlevleri kullanamaz.
- **Gerçek oyuncular:** Sıralama, pazar, sohbet ve "kim oynuyor" gerçek bir veritabanı kullanır. Testlerde `kaynak/tarayici.js` bu bağlantıyı keser, onu atlama. Canlı sitede deneme yaparken "Katıl", "Pazara gir" ve "Sohbete gir" düğmelerine basma.
- **Veritabanı yolları ve kuralları:** Kurallar bu depoda değil. Yeni bir yol ya da alan gerekiyorsa önce Can'a söyle.
- **Harita kaynağı:** "© OpenStreetMap katkıcıları (ODbL)" yazısı kalmalı.

## Depo herkese açık

Şifre, gizli anahtar, e-posta adresi, oyuncu bilgisi ya da özel not koyma. `ui.js` içindeki Firebase web anahtarı gizli değildir, canlı sayfada da görünür. Başka hiçbir anahtar eklenmez.

## Can'ın istekleri

- Ekranlar kolay ve sade olsun, ayrıntı alt ekranlara gitsin. Üretim ekranını kalabalıklaştırma.
- Yazılar kısa, günlük Türkçe olsun.
- Görev listesi ve sürekli yönlendirme yok.
- Para kazanmak emek istesin ama oyuncu hemen batmasın.
- Bir oyun günü 50 saniyedir, hızlandırma yoktur. Oyun kapalıyken en çok 30 dakika çalışır.
- Renkler canlı ama göz yormayan tonlarda kalsın. Düğme seslerine dokunma.
