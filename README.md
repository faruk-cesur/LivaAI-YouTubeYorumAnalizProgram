<h1 align="center">
  <font size="7" style="color: #2563eb;">Liva AI 🤖</font>
</h1>

<h2 align="center">
  <strong>Yapay Zeka Destekli YouTube Yorum Analiz Programı (v11.1)</strong>
</h2>

<h2 align="center">
  <a href="https://youtu.be/EQgztO0zY48">
    <img src="https://img.shields.io/badge/REHBER_VİDEOSUNU_İZLE-FF0000?style=flat-square&logo=youtube&logoColor=white" width="300">
  </a>
</h2>

<hr>

Bu proje, YouTube içerik üreticilerinin ve tebliğ ekiplerinin videolara gelen on binlerce yorumu tek tıkla çekip, otonom yapay zeka mimarisiyle analiz ettirebilmesi için geliştirilmiş sunucusuz (serverless) bir web uygulamasıdır. 

Sistem, kendi içindeki **Gemini AI** motorunu kullanarak yorumları okur, sınıflandırır, özetler ve doğrudan Google Drive ile entegre çalışarak hazır bir Excel tablosu olarak sunar.

<table border="0">
  <tr>
    <td>
      <img width="640" alt="Liva AI - Arayüz 1" src="https://github.com/user-attachments/assets/e05b7ab3-683f-4acb-9315-29dfe1a7b1b4" />
    </td>
    <td>
      <img width="700" alt="Liva AI - Arayüz 2" src="https://github.com/user-attachments/assets/6708931e-5f09-4a07-9115-5e95fb097156" />
    </td>
  </tr>
</table>

<br>
<hr>

## ✨ Temel ve Güçlü Özellikler

*   **🧠 Otonom Yapay Zeka (Cascade) Mimarisi:** API kotalarını korumak için sistem 3 aşamalı çalışır. Gereksiz yorumlar RAM üzerinde maliyetsizce elenir; nitelikli, teolojik, felsefi veya dini şüphe barındıran yorumlar cerrah titizliğiyle incelenip 1. tekil şahıs ("Ben") diliyle Türkçe özetlenir.
*   **🤖 %100 Otonom İş Akışı ve Bulut Entegrasyonu:** Onaylanan yorumların ekran görüntüleri Google Drive üzerinde otomatik klasörlenir. Temizlenen veriler Google Sheets (E-Tablo) üzerindeki ana veritabanına otomatik aktarılır.
*   **🗂️ Toplu Yorum Analizi (Bulk Processing):** Kanal tarama ekranında birden fazla video seçerek ardışık analiz başlatılabilir. Sistem tüm videoları sırayla işler ve raporları ayrı ayrı üretir.
*   **🛡️ Gelişmiş Rol Bazlı Erişim Kontrolü (RBAC):** "Üst Yönetim Şifresi" ile yöneticiler tüm bulut süreçlerini kontrol ederken, izni olmayan kullanıcılar paneli sadece "Salt Okunur" (Read-only) modunda görüntüleyebilir. Yönetici Panelinden tek tıkla dinamik yetkilendirme yapılabilir.
*   **⏱️ Akıllı Kota (RPD) Yöneticisi:** Google'ın günlük ücretsiz istek limitlerine takılmamak için seçtiğiniz modelin kotasını anlık hesaplar. Tüketim özetleri Günlük ve Toplam bazda Admin panelinden takip edilebilir.
*   **🌍 Otomatik Çeviri & Dil Desteği:** Hangi dilde yazılmış olursa olsun (Arapça, Rusça, İngilizce vb.) yorumlara Google Translate (gtx) üzerinden anlık %100 Türkçe çeviri eklenir.

## 🚀 Kurulum ve Kullanım

Bu aracı kullanmak için bilgisayarınıza ekstra bir yazılım (Node.js, Python vb.) kurmanıza gerek yoktur.

1.  **API Anahtarı Alın:** [Google AI Studio](https://aistudio.google.com/)'ya giriş yapın. Sol menüden "Get API key" sekmesine geçip yeni bir proje üzerinden benzersiz Gemini API anahtarınızı oluşturun ve kopyalayın.
2.  **Sisteme Giriş Yapın:** [Liva AI - YouTube Yorum Analiz Programı](https://faruk-cesur.github.io/LivaAI-YouTubeYorumAnalizProgram/) adresinden uygulamayı açın.
3.  **Yetkilendirme:** Firebase güvenliği kalkanından geçmek için ekip e-posta ve şifrenizle giriş yapın. Yeni üyeyseniz giriş ekranındaki "Kayıt Talebi" formunu doldurarak onay bekleyin.
4.  **Analizi Başlatın:** Kişisel Gemini API anahtarınızı girin. İstediğiniz analiz şablonunu (ör. *11 Kriterli Teolojik Analiz*) ve hedef video linkini belirleyerek süreci başlatın.
5.  **Sonuçları Alın:** Canlı ilerleme çubuğunu takip edin. İşlem bitiminde Excel dosyanız cihazınıza inecek ve tüm kayıtlar bulut veritabanına işlenecektir.

> **💡 Güvenlik Notu:** API anahtarınız ve özel şablonlarınız Firebase Firestore üzerinde sadece size ait güvenli bir belgede şifrelenerek saklanır, kesinlikle üçüncü şahıslarla paylaşılmaz.

<img width="600" alt="giriş ekranı" src="https://github.com/user-attachments/assets/284f0c3b-ac2b-4ccc-b07c-0920944debea" />

<br>
<hr>

## 🛠️ Liva AI - Güncelleme Notları (v11.1)

- **YouTube Geçici Sunucu Hatası:** YouTube bazı geçici hatalarını (processingFailure, backendError) 400 koduyla döndürüyor. Program bunları kalıcı hata sayıp analizi hemen durduruyordu. Artık 5 ve 10 saniye arayla tekrar deneniyor. Hata mesajı da Türkçe ve anlaşılır hale getirildi.

## 🔎 Liva AI - Güncelleme Notları (v11.0)

- **Engellenen Paket Kurtarma:** Google güvenlik filtresi bir paketi engellediğinde (tek bir sorunlu yorum yüzünden bile) eskiden paketin tamamı (100 veya 20 yorum) sessizce kayboluyordu. Artık paket ikiye bölünerek tekrar deneniyor; sadece sorunlu küçük parça atlanıyor. Kota frenli: analiz başına en fazla 40 ek istek.
- **Derin Analizde Düşünme Payı:** Derin analiz (Cerrah) aşamasında Flash-Lite modellerine "orta" düzey düşünme payı veriliyor (Gemini 3.x: thinkingLevel, 2.5: thinkingBudget). RPD harcamaz; kararların kalitesini artırır. Desteklemeyen modelde otomatik kapanır.
- **Çince / Japonca / Tayca Yorumlar:** Boşluksuz yazılan dillerdeki uzun yorumlar "4 kelimeden kısa" sayılıp hiç analiz edilmeden atılıyordu. Düzeltildi.
- **İhtida Kalıpları:** Rusça ve Bengalce ihtida kalıplarındaki yazım hatası (Latin harfli "islam") düzeltildi.
- **RPD Sayacı:** Engellenen istekler de artık kotadan düşülüyor (Google da düşüyor).

- **Yapay Zeka Öneri Sayısı:** Loglara `ai_onerilen_yorum_sayisi` alanı eklendi. Yapay zekanın incelemeye sunduğu yorum sayısı artık kaydediliyor. Log tablosunda "Onaylanan / YZ Önerisi" şeklinde görünür (örn. 5 / 59). Böylece "yapay zeka bulamadı" ile "incelemede reddedildi" ayrımı yapılabilir. Eski loglarda bu alan boştur.
- **Kural E (Mükerrer Log Denetimi):** "Sonuç Yok" + "En Başından" + harcanan RPD 0 + en az 100 ham yorum olan loglar bulunur. Bu videolar aslında hiç analiz edilmemiştir (genelde kota dolmuştur). Log silinince video tekrar "analiz edilmemiş" görünür.

## 🩺 Liva AI - Güncelleme Notları (v10.9)

- **Akıllı Mükerrer Log Denetimi:** "Mükerrer Logları Bul" artık bir videonun tüm loglarını seçmiyor. Sadece fazla olanları seçiyor: dolu analizin yanındaki boş loglar, tekrarlanan boş analizler ve iki kez kaydedilmiş analizler. Her videonun 1 logu korunur. Silme sadece log kaydını siler; Drive ve E-Tabloya dokunmaz. Silme planı CSV olarak indirilebilir.
- **Çift Kayıt Hatası (Devam Et):** "Kaldığın yerden devam et" penceresi, açıldığı andaki eski kopyayla çalışıyordu. Analiz başka sekmede bittiyse aynı analiz ikinci kez kaydediliyordu. Artık güncel kayıt kontrol ediliyor.
- **E-Tablo Çift Satır Hatası:** Yazma isteği zaman aşımına uğrayınca 3 kez tekrar gönderiliyordu; sunucu çoğu zaman ilkini zaten yazmış oluyordu. Artık tekrar göndermeden önce satırların yazılıp yazılmadığı kontrol ediliyor.
- **E-Tablo Sessiz Kayıp:** Yazma başarısız olursa artık uyarı çıkar ve analiz "yarım" loglanır.
- **Yorumlar Veritabanı Eksik Satır:** E-Tablodan satır silindikten sonra yeni eklenen satırların bir kısmı yerel kopyaya hiç inmiyordu. Silme kaydı görülünce artık tam yeniden indirme yapılıyor.

## 🧭 Liva AI - Güncelleme Notları (v10.8)

- **Mükerrer "En Başından" Hatası Düzeltildi:** "Sonuç Yok" (0 yorum) logları "kaldığı yer" hesabında hiç sayılmıyordu. Bu yüzden video her seferinde baştan analiz ediliyordu. Loglara yeni `kapsam_tamamlandi` alanı eklendi. Tarih aralığı tamamen analiz edildiyse, sonuç 0 olsa bile sonraki analiz kaldığı yerden devam eder.
- **Yarım Analiz Koruması:** İptal edilen, atlanan paketi kalan veya Drive/E-Tablo'ya aktarılamayan analizler "yarım" loglanır. Sonraki analiz bu aralığı tekrar kapsar, yorum kaybı olmaz.
- **Sessiz Hata Yok:** Videonun geçmiş logları okunamazsa analiz artık sessizce "En Başından" başlamaz. İşlem durdurulur ve uyarı verilir. Log yazılamazsa da ekranda uyarı çıkar.
- **Toplu Analiz Bulut Hatası:** Drive aktarımı başarısız olan videolar eskiden "Sonuç Yok / 0 yorum" diye loglanıyordu. Artık onaylanan yorum sayısıyla ve "yarım" olarak loglanır.
- **Kurtarma Düzeltmesi:** Ön elemede tüm paketler hata verirse kurtarma sorusu atlanıyordu. Atlanan yorumlar artık ilerleme kaydına da yazılır.
- **Dakika Boşluğu Kapatıldı:** Akıllı Otomatik modda bitiş, bir önceki tam dakikanın sonu olarak alınır. İki analiz arasında kayıp ya da tekrar eden yorum kalmaz.
- **Saat Dilimi:** Tarih metinleri her bilgisayarda İstanbul saatiyle yazılır.
- **Toplu Manuel Mod:** Log kaydındaki tarih aralığı artık "Belirtilmedi" yerine seçilen aralığı gösterir.
- **🔁 Mükerrer Log Temizleyici:** Yönetici panelinde "Mükerrer Logları Bul" butonu eklendi. Aynı ekipte birden fazla "En Başından" logu olan videoların tüm yapay zeka logları bulunur ve tek tuşla silinir (Drive ve E-Tablo verileri dahil).

## 🔄 Liva AI - Güncelleme Notları (v10.7)

- **Toplu Analizde Devam Etme Düzeltildi:** Yapay zeka analizi sırasında yarım kalan toplu işlem kaydı bozuluyordu ve "devam et" çalışmıyordu. Kayıt artık bozulmadan saklanır. Sayfa yenilense bile işlem kaldığı videodan devam eder.
- **"En Az Bir Video Seçin" Uyarısı:** Sayfa yenilenince devam et butonu bu uyarıyı verip duruyordu. Devam ederken video listesi artık kayıtlı işlemden alınır.
- **Eski Tarih Koruması:** Yarım kalan toplu işlem günler sonra devam ettirilirse, 24 saatten eski tarih metni kullanılmaz. Tarih yeniden hesaplanır. Böylece video baştan analiz edilmez.
- **Çift Log Önlendi:** Tekli analizde log yazıldıktan sonra yarım kalan iş kaydı silinir. Drive hatası veya sonuçsuz analizden sonra aynı işlemin tekrar loglanması engellendi.
- **Doğru Log Etiketi:** Toplu analizde incelemeden hiç yorum geçmeyen videolar artık "AI Analizi (Sonuç Yok)" olarak loglanır. Eskiden 0 yorumla "AI Analizi Yapıldı" yazılıyordu.
- **Log Temizliği:** Çift tekrar eden loglar, yanlış etiketli loglar ve gereksiz boş loglar temizlendi. Rozetlerin loglarla birebir uyumlu olduğu doğrulandı.
- **Not:** Log temizliğinden sonra diğer tarayıcılarda "Baştan Yükle" yapılması gerekir.

## 🧩 Liva AI - Güncelleme Notları (v10.6)

- **Hayalet Rozet Düzeltmesi:** Toplu analizde video rozeti artık analiz bitmeden yazılmaz. Rozet sadece log kaydı başarıyla yazılınca oluşur. İşlem yarıda kesilirse fazladan rozet kalmaz.
- **Log Silince Doğru Rozet:** Log silindiğinde rozet, kalan loglardan yeniden hesaplanır. Hesap ekibe göre filtrelenir ve sadece rozet üreten işlem türlerini sayar. Ekibi olmayan kullanıcıda kullanıcı e-postası esas alınır.
- **Sessiz Hata Yok:** Rozet güncellenemezse hata konsola yazılır ve `window.__rozetSilmeHatalari` listesine eklenir.
- **Veri Temizliği:** Silinen loglardan kalan hayalet rozetler temizlendi. Log ve rozet sayıları birbiriyle doğrulandı.
- **Not:** Log sildikten sonra diğer tarayıcılarda rozetlerin güncellenmesi için "Baştan Yükle" yapılmalıdır.

## 🧬 Liva AI - Güncelleme Notları (v10.5)

- **Yapay Zeka Ön Koşul Kapısı:** Yapay zeka analizi artık model listesi dolmadan başlamaz. API anahtarı kayıtlıysa sistem modelleri kendisi doğrular. Böylece log kayıtlarında yanlış model adı görünmesi önlendi.
- **Zorunlu Ayarlar:** Yapay zeka açıkken "Alt Yanıtlar", "Farklı Satırlar" ve "Excel" ayarları her zaman otomatik seçilir. Tarayıcının eski seçimi geri getirmesi artık bu ayarları bozamaz.
- **Güvenli Devam Etme:** Yarım kalan bir analiz açılırken gerekli ayarlar kendiliğinden işaretlenir. Kayıtlı model listede yoksa işlem başka bir modelle bitmesin diye durdurulur.
- **RPD Sayacı Düzeltmesi:** Yarım kalan işleme devam edilince harcanan RPD sayısı artık 0 yazılmaz.
- **Tanı Alanları:** Log kayıtlarına `model_kaynagi` ve `arayuz_durumu` alanları eklendi. Olası bir hatanın sebebi sonradan görülebilir.
- **Kanal Bazlı Durum Tablosu:** Yönetici panelinde her kanal için "analiz edilen video / toplam video" sayısı gösterilir. Aynı video birden fazla kez analiz edilse de 1 sayılır. Sadece "11 Kriterli Teolojik Analiz" şablonu hesaba katılır.
- **Analiz Edilmemiş Videolar:** Her kanal satırındaki butonla, henüz analiz edilmemiş videolar listelenir. Yorumsuz ve yorumları kapalı videolar gizlenir.
- **Yeni Panel Sırası:** Model ve RPD Yönetimi, loglardan ayrıldı ve sadece yöneticiye gösterilir. Senkron çubuğu "Log Kayıtları" başlığının yanına taşındı.

## 🔖 Liva AI - Güncelleme Notları (v10.4)

- **Video Rozeti Senkronizasyonu:** Ekibin video rozetleri tarayıcıya bir kere indirilir. Sonra her girişte arka planda sadece değişenler çekilir. Kanal listesi artık Firestore'dan toplu okuma yapmaz.
- **Senkron Uyarısı:** Senkron kapalıyken kanal videoları her listelendiğinde uyarı penceresi çıkar. Senkron açıldıktan sonra çıkmaz. İstenirse çubuktan kapatılabilir.
- **Rozet Ezme Koruması:** Hafızada olmayan bir videonun rozeti, analizden önce Firestore'dan tek okumayla kontrol edilir. Eski "dolu" rozet yeni "boş" sonuçla ezilmez.
- **Daha Az Okuma:** Log doğrulama sayımı ve ekip tablosu oturumda bir kere okunur.

## ⚡ Liva AI - Güncelleme Notları (v10.3)

- **Log Senkronizasyonu:** Yönetici Paneli logları artık tarayıcıya bir kere indirilir. Sonraki girişlerde arka planda sadece yeni loglar çekilir. Panel hızlı açılır ve Firestore okuma kotası çok daha az harcanır.
- **Sınırsız Log Görüntüleme:** Eski 1500 kayıt sınırı kalktı. Tüm loglar filtrelenebilir.
- **Özet Tablosu:** Kullanıcı bazlı yapay zeka özeti artık Firestore'a gitmeden, senkronlanmış loglardan hesaplanır.
- **Güvenlik Ağı:** Sunucudaki log sayısı ile yerel depo karşılaştırılır. Sayı tutmazsa "Baştan Yükle" önerilir.
- **Depo Güvenliği:** Depo yöneticinin e-postasına bağlıdır. Başka biri veya yönetici olmayan biri girerse silinir.

## 🌍 Liva AI - Güncelleme Notları (v10.2)

- **Türkçe Çeviri Kontrolü:** Yapay zeka paneline "Yorumları Türkçe'ye Çevir" seçeneği eklendi. Kapalıyken "Türkçe Çeviri" alanına orijinal yorum aynen yazılır.
- **Yapay Zeka ile Çeviri:** "Türkçe Çeviri İçin Yapay Zeka Kullan" seçeneği ve ayrı çeviri modeli seçici eklendi. Böylece analiz ve çeviri için farklı modeller kullanılıp kota tasarrufu yapılabilir. Çeviri paket başına tek istekle yapılır. Hata veya kota bitişinde Google Translate devreye girer.
- **Çeviri Penceresi Düzeltmesi:** "Yapay Zeka ile Türkçe'ye Çevir" penceresindeki yeşil buton artık yorumu onaylamaz, yalnızca çeviri metnini değiştirir. Kırmızı buton mevcut çeviriyi korur. Yorum geçişi sadece ana penceredeki Onayla/Reddet ile yapılır.

## 🛡️ Liva AI - Güncelleme Notları (v10.1)

- **Tek Tıkla Tam Sistem Yedeği:** Yöneticilerin sistemdeki tüm ekip listesini, ayarları, geçmiş analiz loglarını ve video rozetlerini tek bir tıkla bilgisayarına dosya (JSON) olarak indirebilmesi sağlandı.
- **Mevcut Veriyi Bozmayan Geri Yükleme:** Daha önce alınmış bir yedek dosyasının sisteme tek tıkla geri yüklenmesi sağlandı. Bu işlem mevcut yeni kayıtları silmez; eski veya eksik verileri güncel sistemle güvenle birleştirir.
- **Kayıpsız Alt Veri Desteği:** Video rozetlerinin ("Daha Önce Analiz Edildi" durumlarının) yedek alırken veya geri yüklerken boş görünmesine yol açan aksaklık giderildi; tüm detaylar eksiksiz korunuyor.
- **Yöneticiye Özel Güvenlik Kalkanı:** Yedek alma ve geri yükleme butonları yalnızca yetkili yöneticilere görünür; standart kullanıcıların bu butonları görmesi ve tıklaması tamamen engellendi.

## 🎉 Liva AI - Güncelleme Notları (v10.0)

- **⚡ Yerel Yorumlar Veritabanı (Anında Erişim):** "Yorumlar Veritabanı" artık tarayıcınıza indirilip yerel olarak saklanabiliyor. Onay verdiğinizde ilk girişte tüm kayıtlar bir kere indirilir; sonraki girişlerde sistem sadece **yeni eklenen farkı** çeker. Sonuç: binlerce kayıtlık tablo, sunucudan tekrar tekrar beklemeden, göz açıp kapayana kadar önünüzde.
- **📊 Kullanıcı Bazlı Yapay Zeka Analiz Özeti:** Yönetici panelinde artık her ekip üyesinin bugün, son 1 hafta, son 1 ay, son 1 yıl ve toplamda kaç analiz yaptığını gösteren yepyeni bir özet tablo bulunuyor.
- **🧠 3 Kademeli Akıllı Otomatik Sıralama:** Kanal tarama ekranına "Sıralama: Akıllı Otomatik" seçeneği eklendi. Sistem videoları önce hiç analiz edilmemişlere, sonra kısmen tamamlananlara, en son da tamamlanmışlara göre önceliklendirerek sizi doğrudan iş yapılması gereken videoya yönlendiriyor.
- **➕ Son Analizden Beri Gelen Yorum Rozeti:** Daha önce analiz edilmiş bir videoya yeni yorumlar geldiyse, video kartında artık "kaç gün önce, kaç yeni yorum geldi" bilgisini gösteren bir rozet beliriyor. Hangi videonun güncellenmeyi beklediğini tek bakışta görün.
- **🙈 "Daha Önce Analiz Edilenleri Gizle" Modu:** Kanal listesinde tek tıkla, zaten analiz ettiğiniz videoları gizleyip sadece bekleyen içeriklere odaklanabilirsiniz.
- **🗑️ Toplu ve Tekli Log Silme:** Log kayıtları tablosuna, seçtiğiniz kayıtları topluca silebileceğiniz yeni bir mod ile her satırın yanına tek tıkla silme butonu eklendi.
- **🔍 Genişletilmiş Log Filtreleri:** Log kayıtları artık "Tarih Ayarı" (Akıllı Otomatik / Manuel) ve "İşlem Açıklaması" (Analiz Yapıldı, Manuel, Sonuç Yok, İndirildi, Durduruldu vb.) kriterlerine göre de filtrelenebiliyor; aktif filtre sayısı ekranda ayrıca gösteriliyor.
- **⌨️ Enter Tuşuyla Arama:** Yorumlar Veritabanında arama yaparken artık "Filtrele" butonuna basmaya gerek yok, sadece Enter'a basmanız yeterli.
- **🛡️ Yarım Kalan İşlem Uyarısı:** Bekleyen (yarıda kalmış) bir analiziniz varken sistem, üzerine yeni bir işlem başlatıp verilerinizin ezilmesini artık otomatik olarak engelliyor ve sizi doğru akışa yönlendiriyor.
- **🏷️ Video Kartlarında Zenginleştirilmiş Etiketler:** Videolarınızın yükleme sırası (#) ve yayın tarihi bilgisi artık kart üzerinde doğrudan görünüyor.
- **📥 İndirme Durumu Bildirimleri:** "Yorumlar Veritabanı" arka planda indirilirken üst çubukta ilerlemeyi takip edebilir, işlem bitince net bir onay mesajı görebilirsiniz.
- **🧹 Yorumlar Veritabanı Yönetim Kontrolleri:** Senkronizasyonu tamamen kapatıp yerel verileri temizleme, tabloyu manuel yenileme ve filtre alanlarını işlem sürerken geçici olarak kilitleme gibi ince ayar kontrolleri eklendi.
- **🚀 Daha Akıcı Arayüz Performansı:** Tekrar eden görsel testler ve gereksiz yeniden çizimler önbelleğe alınarak arayüzün takılmadan çalışması sağlandı.

---

## 🕘 Geçmiş Sürüm Notları

<details>
<summary><b>Geçmiş Sürüm Notları (v5.0 - v9.0) Göster / Gizle</b></summary>

*   **(v9.0) Yorumlar Veritabanı ve Akıllı Çeviri:** Yönetim paneline eklenen "Yorumlar Veritabanını Aç" butonu ile tüm analiz işlemlerinin tek tabloda incelenmesi. Yapay zeka ile hassas Türkçe çeviri, hızlı kategori düzenleme, gelişmiş log filtreleri ve akıllı sayfalama.
*   **(v8.1) Gelişmiş Model Yönetimi ve Arayüz İyileştirmeleri:** Yenilenen inceleme ekranı, akıllı model yönetimi ve log kayıtlarında model takibi.
*   **(v8.0) Kesintisiz Mimari ve Bulut Güvenliği:** Yorum resimleri ve analiz dosyaları arka planda önce RAM'de hazırlanır, ardından Google'a adım adım yüklenir. "Kaldığın Yerden Devam Et" (Akıllı İlerleme Kaydı) özelliği ile tarayıcı kapansa bile ilerleme kaybolmaz. Otomatik bulut temizliği, eklenti (adblock) kalkanı, anlık ağ kopmalarına karşı 3 kez tekrar deneme zırhı ve Firestore sunucu saatine kilitlenmiş manipülasyon korumalı RPD takibi eklendi. 
*   **(v7.2) Ekran Görselleri Optimizasyonu:** Ekran görselleri oluşturulurken karşılaşılan bir hata çözüldü ve sistem optimize edildi.
*   **(v7.1) Kayıt Otomasyonu:** Entegre kayıt talebi formu, uluslararası telefon numarası (wa.me) uyumluluğu, kurşun geçirmez yaş doğrulama motoru ve kalıcı üst yönetim yetkisi (localStorage).
*   **(v7.0) Rol Bazlı Otonomi:** RBAC ile dinamik ekip yetkilendirmesi, otonom tarih çakışması (Senaryo A & B) tespiti ve ikincil şifre doğrulama kalkanı (Re-Authentication).
*   **(v6.0) Toplu Analiz & Dashboard:** Merkezi Admin Dashboard, çoklu video (Bulk) işleme, kusursuz Shorts/Uzun Video ayrımı, akıllı kullanıcı bazlı RPD harcama istatistikleri.
*   **(v5.0) RAG Mimarisi:** Gemini entegrasyonu, 4 kelimelik spam ön filtre, mükerrer kayıt engelleyici ve dinamik prompt şablonları. ChatGPT veya Claude gibi harici modeller için `.txt` (Hiyerarşik Metin Belgesi) uyumluluğu.
</details>

<br>
<hr>

## 🛠️ Kullanılan Teknolojiler

*   **Arayüz (UI):** HTML5, CSS3 (Modern Flexbox ve Grid)
*   **Mantık & Veri İşleme:** Vanilla JavaScript (ES6 Modules, Asenkron Fetch API), IndexedDB (Yerel Veri Önbelleği)
*   **Backend & Kimlik Doğrulama:** Firebase Firestore, Firebase Authentication
*   **Yapay Zeka & API'ler:** Google Generative AI API (Gemini), Google Translate API (gtx), YouTube Data API v3
*   **Veri Formatlama:** SheetJS (Excel .xlsx dışa aktarımı için), html2canvas

## 👨‍💻 Geliştirici

**Faruk Cesur** bu projeyi geliştirmiştir. İletişime geçmek için [Livâü'l-Hamd Instagram adresi](https://www.instagram.com/livaulhamd.official/) üzerinden ulaşabilirsiniz.

<div align="center">
  <i>Bu yazılım, dijital mecralardaki bilgi kirliliğini temizleyerek hakikati arayan insanlara ulaşmayı kolaylaştırmak gayesiyle geliştirilmiştir.</i>
</div>
