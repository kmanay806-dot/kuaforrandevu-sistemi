# KesKes - Kuaför Randevu Yönetim Sistemi - TODO

## Temel Özellikler

- [x] Giriş ekranı (Landing page) - Profesyonel tasarım
- [x] Kuaför paneli (Dashboard) - Randevu, müşteri ve kasa yönetimi
- [x] Müşteri randevu alma sayfası - Kuaför linkinden erişim
- [x] Randevu yönetimi - Günlük randevuları görüntüleme ve düzenleme
- [x] Müşteri yönetimi - Müşteri ekleme, görüntüleme ve geçmiş
- [x] Kasa yönetimi - Nakit, IBAN ve borç takibi
- [x] WhatsApp entegrasyonu - Müşterilere link gönderme
- [x] Müşteri linki oluşturma - Kuaför özel linki (randevu.keskes.com/kuaförismi)
- [x] QR kod oluşturma - Salon içi randevu alma için
- [x] Ay sonu raporlama - PDF indirme ve WhatsApp paylaşım
- [ ] Otomatik hatırlatma - Müşteriye randevu hatırlatması
- [x] Responsive tasarım - Mobil ve desktop uyumlu
- [x] Tüm butonlar aktif - İşlevsel ve çalışan arayüz

## Veritabanı Şeması

- [ ] Kullanıcı (Kuaför) tablosu
- [ ] Müşteri tablosu
- [ ] Randevu tablosu
- [ ] Kasa işlemi tablosu
- [ ] Hizmet türü tablosu

## API Endpoints (tRPC Procedures)

- [ ] Kuaför paneli verilerini getirme
- [ ] Randevu ekleme/düzenleme/silme
- [ ] Müşteri ekleme/düzenleme/silme
- [ ] Kasa işlemi ekleme
- [ ] Ay sonu raporu oluşturma
- [ ] Müşteri linki oluşturma
- [ ] QR kod oluşturma

## Frontend Sayfaları

- [ ] Landing page (Giriş ekranı)
- [ ] Kuaför dashboard
- [ ] Müşteri randevu alma sayfası
- [ ] Profil ayarları
- [ ] Raporlar sayfası

## Entegrasyonlar

- [ ] WhatsApp API entegrasyonu
- [ ] QR kod kütüphanesi
- [ ] PDF oluşturma

## Tasarım ve UX

- [ ] Profesyonel renk şeması
- [ ] Responsive grid layout
- [ ] Mobil-first tasarım
- [ ] Erişilebilirlik (a11y) kontrolleri


## Yeni Özellikler (Geliştirilecek)

### Kasa Yönetimi
- [x] Eksik para kontrolü - Gün sonu kasa farkı kontrolü
- [x] Ödeme yöntemi filtresi - Nakit/IBAN/Borç filtrelemesi
- [x] Günlük kasa özeti - Sabah/Öğle/Akşam özeti

### İstatistikler
- [x] En yoğun saatler/günler - Grafik gösterimi
- [x] Hizmet istatistikleri - En çok tercih edilen hizmetler
- [x] Müşteri analizi - Yeni vs düzlenli müşteriler

### Hizmetler
- [x] Paket hizmetler - Birden fazla hizmetin kombinasyonu
- [ ] Hizmet kategorileri - Saç, Sakal, Cilt vb.
- [ ] Hizmet fotoğrafları - Hizmet görüntüleri

### Randevu Yönetimi
- [x] Çakışan randevuları engelleme - Otomatik kontrol
- [x] Boş saatleri otomatik gösterme - Müşteri sayfasında
- [ ] Randevu takvimi - Aylık takvim görünümü
- [ ] Drag & drop ile randevu taşıma

### Kuaför Profili
- [x] Sosyal medya linkleri - Instagram, Facebook, TikTok
- [x] Dinamik çalışma saatleri - Gün bazında ayarlama
- [ ] Salon fotoğrafları - Profil görselleri
- [ ] Kuaför biyografisi - Deneyim, uzmanlık alanları

### Müşteri Profili
- [ ] Müşteri detay sayfası - Tam bilgiler
- [ ] Randevu geçmişi - Geçmiş randevular
- [ ] Müşteri notları - Özel istekler, tercihler
- [ ] Tercih edilen hizmetler - Sık kullanılan hizmetler


## Mobil Optimizasyon
- [x] Responsive tasarım iyileştirmesi - Tüm sayfalar mobil uyumlu
- [x] Mobil navigasyon - Bottom tab bar veya hamburger menu
- [x] Touch-friendly butonlar - Daha büyük tıklama alanları
- [x] Mobil form optimizasyonu - Daha kolay input
- [x] Sayfalar arası geçiş - Smooth transitions

## Çoklu Çalışan (Staff) Yönetimi
- [x] Staff tablosu - Çalışan bilgileri
- [x] Staff profili - Her çalışanın kendi profili
- [x] Staff randevuları - Her çalışana özel randevular
- [x] Staff geliri - Her çalışanın kazancı
- [x] Staff yönetimi sayfası - Çalışan ekleme, düzenleme, silme
- [x] Staff dashboard - Çalışanın kendi dashboard'u
- [x] Salon sahibi kontrolü - Tüm çalışanları görebilme
- [x] Çalışan raporları - Her çalışanın aylık raporu


## Veritabanı Entegrasyonu
- [ ] Frontend'i veritabanına bağla - tRPC procedures yazma
- [ ] Randevu kaydetme - Müşteri randevu alma sayfasından
- [ ] Müşteri bilgisi kaydetme - Ad, telefon, email
- [ ] Çalışan bilgisi kaydetme - Staff yönetimi sayfasından
- [ ] Kasa işlemleri kaydetme - Ödeme yöntemi ile birlikte

## Bildirim ve Hatırlatma Sistemi
- [ ] Randevu onaylandığında WhatsApp bildirim
- [ ] Randevu öncesi otomatik hatırlatma (24 saat)
- [ ] Bildirim şablonları - Özelleştirilebilir mesajlar
- [ ] Bildirim geçmişi - Gönderilen mesajları takip etme

## Müşteri Randevu Alma Sayfası İyileştirmesi
- [ ] Giriş gerektirmeme - Direkt link ile erişim
- [ ] Boş saatleri gösterme - Takvim görünümü
- [ ] Boş günleri gösterme - Haftalık takvim
- [ ] Hizmet seçimi - Dropdown veya kart seçimi
- [ ] Müşteri bilgisi girişi - Ad, telefon, email
- [ ] Randevu onayı - Özet ekranı

## Kod Dışa Aktarma
- [ ] Tüm kodu ZIP dosyası olarak hazırla
- [ ] README dosyası ekle - Kurulum talimatları
- [ ] Veritabanı şeması ekle - SQL dosyası
- [ ] Ortam değişkenleri (.env) şablonu
