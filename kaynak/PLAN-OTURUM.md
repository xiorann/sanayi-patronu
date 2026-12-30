# Oturum kontrolü ve hile önleme — ilk aşama

Bu dal canlı yayını değiştirmez. 45 dakika kesintisiz açık kalan oyun oturumu dolunca oyun kaydedilir ve duraklar. Ekrandaki dört haneli kod yazılınca yeni 45 dakika başlar. Aynı işlemin olağandışı hızla sürekli tekrarlanması da kontrol açar; tek başına hile kanıtı veya yasaklama sebebi değildir. Sayfa yenileme aynı sekmedeki süreyi korur; oyundan ana menüye çıkınca veya tarayıcı oturumu kapatılınca yeni oturum başlar. Arka planda açık bırakılan sekme de açık oturum sayılır. Tarayıcı oturum geri yüklemesi eski sekmeyi sürdürebilir. Eski kayıt biçimi ve hesap verileri değiştirilmez. Gerçekten kapalıyken geçen süre 45 dakikaya sayılmaz; çevrimdışı üretimin mevcut 30 dakika üst sınırı korunur. Açık oturumda kontrol süresini aşan zaman işlenmez.

## Güvenilir hile tespiti için sonraki aşama (ayrı iş)
Mevcut oyun kuralları ve zaman hesabı istemcide çalışıyor. Yerel kontrol yalnızca basit otomasyonu caydırır; istemci tarafından bildirilen para, değer, süre ve bayraklar güvenilir kanıt değildir.

- Kimliği doğrulanmış sunucu oturumu; düzenli canlılık sinyali ile kesintisiz açık hesap süresi ve yenileme yetkisi sunucuda tutulmalı. Gerçek kapanış ve kısa bağlantı kesintileri ayrılmalı; tarayıcı değişimi tek başına hesap oturumunu sıfırlamamalı. Doğrulama sonucu sunucuda doğrulanmalı.
- Para, varlık, üretim, stok, zaman ve ortak pazar hareketlerinin sunucuda doğrulanması; her işlemde güncel bakiye, yeterli stok, sahiplik, üretim süresi, tekrar eden işlem kimliği ve işlem sıklığı denetlenmeli.
- Olağandışı sonuçlar oyuncu silme ya da otomatik yasaklama yerine incelemeye alınmalı. Hızlı fakat normal işlemler, çevrimdışı kazanç ve eski kayıt geçişleri istisnalar olarak test edilmeli.
- Yönetim panelinde gerekçeli şüphe kaydı ve inceleme durumu; sınırlı yetki ve en az veri. Bu dal yeni veritabanı yolu, kuralı veya oyuncu takip verisi eklemez.
- Önce test ortamı, mevcut kayıtların yedeği ve uyumluluk denetimi; sonra sunucu doğrulaması aşamalı olarak zorunlu tutulmalı. Mevcut kayıtların yalnız biçimsel tutarlılığından geçmişte hile yapılmadığı sonucuna varılmamalı.

Sunucu erişimi, veri kuralları ve geçiş planı oyun sahibinin onayını gerektirir. İnceleme tamamlanmadan canlıya çıkılmaz.
