# Skor denetimi — dağıtım öncesi
Bu ayrı sunucu işlevi oyunun mevcut kayıt biçimine, ekonomisine veya canlı HTML'ine dokunmaz. Bir skorun oluşturulması, değeri değişmesi veya silinmesi olaylarını sunucu zamanıyla kaydeder. Aynı skorun periyodik gönderimi kayıt üretmez. Olay yeniden teslim edilirse aynı anahtar kullanılır; tamamlanmış kayıt ve inceleme kararı ezilmez.

- `skorGecmisi`: değer değişimlerinin önce/sonra hali; silinen skorun son değeri; oyun günü ve fabrika sayısı, hesap ve holding adı.
- `guvenlik`: silme, ilk yüksek skor, büyük tutar/oran farkı, 100 trilyon eşiği veya geçersiz skor gibi olaylar; mevcut panel taslağındaki `u,t,k,d` biçimi. Ayrıntılar: `tur, once, sonra, fark, nedenler`.
- Eşikler inceleme amaçlıdır. Yasal üretim ve yönetici işlemleri de raporlanabilir. Skor, doğrulanmış kasa bakiyesi değildir. Otomatik ban, para geri alma veya oyuncu sıfırlaması yoktur.
- Yönetici paneli daha önceki taslakta yalnız neden ve hesap kimliğini gösteriyor. Önce/sonra tutarlarının panelde de gösterilmesi ayrı panel işidir. Firebase Data ekranında ayrıntılar okunabilir.

## Güvenlik ve sınırlamalar
`kurallar-ek.json` mevcut rules nesnesine **iki dal olarak birleştirilecek örnektir**; tüm kuralların yerine geçmez. Üst düğümlerde daha geniş okuma/yazma izni varsa alttaki false bunu geri alamaz. Önce tüm kuralların yerel kopyasını alın ve emülatörde oyuncu, yönetici ve oturumsuz erişim senaryolarını test edin. İstemciler iki dala da yazamamalı; yönetici yalnız okuyabilmeli; Admin SDK yazabilir. Yönetici üyelikleri ayrı korumalı olmalıdır. Eski oyuncu kayıtlarını silmeyin. Sunucu işlevi skor değişimini kaydeder, gerçek işlemi doğrulamaz ve geçmişteki kayıpları geri getirmez. Kayıt yalnız işlev başarılı çalıştığı sürece oluşur; işlev hataları, kota ve bildirimler izlenmeli. Eski skorlar işlev konuşlandırılırken kendiliğinden arşivlenmez; isteğe bağlı yönetici başlangıç anlık görüntüsü ayrı onayla alınabilir. Log erişimini yöneticiyle sınırlandırın, düzenli izinli arşiv ve saklama süresi belirleyin. Canlı kişisel veri veya gizli anahtar depoya eklemeyin.

## Test ve yükleme
1. `cd kaynak/denetim/functions && npm test` — sahte olaylar ve sahte DB ile birim testleri; gerçek DB'ye bağlanmaz.
2. Node 22 ile bağımlılıkları yükleyin; kilit dosyasını üretin, gözden geçirin ve test edin.
3. İzole Firebase emülatöründe (demo proje) gerçek SDK, trigger, eşzamanlı ve hızlı oluşturma/silme, kurallar, yazma engeli, eski oyun istemcisi ve yeniden teslim testleri zorunlu. Üretim projesine test verisi yazılmayacak. Emülatörde ilgili demo DB instance eşleşmesini ve event tetiklenmesini doğrulayın; üretim ayarını testte aynen kullanmak yeterli değildir.
4. Canlı Firebase Spark planı gerçek Cloud Functions dağıtımını desteklemez. Blaze onayı ve maliyet kontrolü/bütçe uyarısı şart. Can'ın açık onayı olmadan plan değiştirilmez. Bütçe uyarısı harcamayı kesin olarak kesmez.
5. Kural birleşimi ve güvenlik testleri başarılı olursa, yalnız ilgili function codebase'ini ve onaylı kuralları dağıtın. Önce test projesi, sonra canlı. Diğer işlevleri veya verileri silmeyin. Bu PR canlı kurulumu yapmaz.

## Sonraki güvenlik aşamaları
- Önce mevcut Firebase kurallarını incele: kullanıcının kendi skoru dışında yazma, yönetici üyeliği ve silme erişimi. Normal istemci ve yönetici davranışlarını emülatörle doğrula.
- Skor geçmişi ve uyarılar: bu aşama; yönetimde filtre, önce/sonra, saat ve manuel sonuç.
- Oyun ekonomisinin güvenilirliği: para, envanter, üretim zamanı, alım/satım, fabrika sahipliği için sunucu otoritesi. İstemci beyanı tek başına kabul edilmez. Mevcut cihaz kayıtlarına zarar vermeden sürüm geçişi tasarlanmalı.
- Yinelenen işlem kimliği, atomik stok/bakiye değişimi, eşzamanlı satış ve bağlantı kesintisi senaryoları; sunucuda hız ve işlem sınırı.
- Oturum ve güvenlik kontrolü sunucuda; normal çevrimdışı üretim ve gerçek kapanışlar çalışmalı.
- Test matrisi: sınır değer, negatif/NaN, tekrar istek, yarış koşulu, eski kayıt, çoklu tarayıcı, zaman sıçraması, başarısız işlem, bağlantı kesilmesi ve kayıt kurtarma. Her aşamada önce regresyon ve sahte veriyle test; otomatik yaptırım yok.
