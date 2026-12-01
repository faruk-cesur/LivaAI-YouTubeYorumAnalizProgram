// =====================================================================
// LİVA AI — SALT OKUNUR DENETİM BETİĞİ (v1)
// Görev: Tarayıcıdaki LOG kopyasını ve E-TABLO (Yorumlar Veritabanı) kopyasını okur,
//        karşılaştırır, ekrana özet basar ve bir rapor dosyası indirir.
// GÜVENLİK: Bu betik HİÇBİR ŞEYİ SİLMEZ, DEĞİŞTİRMEZ, BULUTA GÖNDERMEZ. Sadece okur.
// Kullanım: Liva AI açıkken F12 → Console → bu dosyanın tamamını yapıştır → Enter.
// =====================================================================
(async () => {
    console.log("%c🔎 Liva AI denetimi başladı (salt okunur)...", "color:#2563eb;font-weight:bold;font-size:14px");

    // ---------------------------------------------------------------
    // 1) Tarayıcı veritabanından (IndexedDB) bir tabloyu tamamen oku.
    //    Veritabanı yoksa YENİSİNİ OLUŞTURMAZ (onupgradeneeded'da iptal eder).
    // ---------------------------------------------------------------
    const tabloOku = (dbAdi, tabloAdi) => new Promise((resolve, reject) => {
        const istek = indexedDB.open(dbAdi);
        istek.onupgradeneeded = (e) => e.target.transaction.abort(); // Yoksa oluşturma
        istek.onerror = () => reject(new Error(`"${dbAdi}" açılamadı. Bu tarayıcıda hiç senkronize edilmemiş olabilir.`));
        istek.onsuccess = (e) => {
            const vt = e.target.result;
            if (!vt.objectStoreNames.contains(tabloAdi)) {
                vt.close();
                return reject(new Error(`"${dbAdi}" içinde "${tabloAdi}" tablosu yok.`));
            }
            const g = vt.transaction(tabloAdi, "readonly").objectStore(tabloAdi).getAll();
            g.onsuccess = () => { resolve(g.result || []); vt.close(); };
            g.onerror = () => { reject(g.error); vt.close(); };
        };
    });

    // Kısa parmak izi (FNV-1a). Uzun yorum metinlerini rapora koymadan "aynı mı?" diye karşılaştırmak için.
    const parmakIzi = (s) => {
        let h = 0x811c9dc5;
        for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
        return (h >>> 0).toString(16).padStart(8, "0");
    };

    // Linkten 11 haneli YouTube video kimliğini çıkar
    const videoIdCikar = (metin) => {
        const m = /(?:[?&]v=|youtu\.be\/|\/shorts\/|\/embed\/)([\w-]{11})/.exec(String(metin || ""));
        return m ? m[1] : null;
    };

    // ---------------------------------------------------------------
    // 2) Verileri oku
    // ---------------------------------------------------------------
    let loglar, satirlar;
    try {
        loglar = await tabloOku("livaAiLogCache", "loglar");
    } catch (e) {
        return console.error("❌ Log kopyası okunamadı:", e.message, "\n→ Yönetici Paneli'nde 'Logları Senkronize Et' yapıp tekrar dene.");
    }
    try {
        satirlar = await tabloOku("livaAiYorumCache", "yorumlar");
    } catch (e) {
        return console.error("❌ E-Tablo kopyası okunamadı:", e.message, "\n→ 'Yorumlar Veritabanını Aç' penceresinde senkronizasyonu tamamlayıp tekrar dene.");
    }
    if (!loglar.length) return console.error("❌ Log kopyası boş. Önce 'Logları Senkronize Et'.");
    if (!satirlar.length) return console.error("❌ E-Tablo kopyası boş. Önce Yorumlar Veritabanını senkronize et.");

    // ---------------------------------------------------------------
    // 3) E-Tablo sütunlarını tanı (uygulamanın kullandığı kuralla aynı)
    // ---------------------------------------------------------------
    const basliklar = [...new Set(satirlar.flatMap(s => Object.keys(s)))];
    const linkSutunlari = basliklar.filter(h => /link|url/i.test(h));
    const aralikSutunu = basliklar.find(h => h.toLowerCase().includes("tarih aralığı"));

    // Her satırın video kimliğini bul (link sütunlarının herhangi birinden)
    const satirVideoId = (s) => {
        for (const h of linkSutunlari) { const id = videoIdCikar(s[h]); if (id) return id; }
        return null;
    };

    // ---------------------------------------------------------------
    // 4) Satırları rapora uygun hale getir.
    //    Uzun metinler (yorumlar) yerine parmak izi + uzunluk yazılır. Linkler aynen kalır.
    // ---------------------------------------------------------------
    const kucukSatirlar = satirlar.map(s => {
        const k = {};
        for (const [h, v] of Object.entries(s)) {
            if (typeof v === "string" && !v.startsWith("http") && v.length > 80) k[h] = `#${parmakIzi(v)}:${v.length}`;
            else k[h] = v;
        }
        k.__videoId = satirVideoId(s);
        return k;
    });

    // ---------------------------------------------------------------
    // 5) Hızlı özet: "Mükerrer Logları Bul" ile aynı gruplama
    // ---------------------------------------------------------------
    const zincirLogu = (l) => l.yapay_zeka_kullanildi === true && l.tarih_ayari === "otomatik" && l.video_id && l.video_id !== "-";
    const grupAnahtari = (l) => {
        const ekip = String(l.ekip || "").trim();
        return `${String(l.video_id).trim()}||${ekip ? "ekip:" + ekip : "kisi:" + String(l.kullanici || "").toLowerCase()}`;
    };
    const gruplar = new Map();
    loglar.filter(zincirLogu).forEach(l => {
        const a = grupAnahtari(l);
        if (!gruplar.has(a)) gruplar.set(a, []);
        gruplar.get(a).push(l);
    });
    const enBasindan = (l) => String(l.yorumlarin_tarih_araligi || "").trim().startsWith("En Başından");
    const mukerrerGruplar = [...gruplar.values()].filter(g => g.filter(enBasindan).length >= 2);

    // Video + tarih aralığına göre E-Tablo satır sayısı
    const satirSayaci = new Map();
    kucukSatirlar.forEach(s => {
        const a = `${s.__videoId}||${aralikSutunu ? String(s[aralikSutunu] || "").trim() : ""}`;
        satirSayaci.set(a, (satirSayaci.get(a) || 0) + 1);
    });
    const logSatirSayisi = (l) => satirSayaci.get(`${l.video_id}||${String(l.yorumlarin_tarih_araligi || "").trim()}`) || 0;

    console.log("%c📊 ÖZET", "font-weight:bold;font-size:13px");
    console.table({
        "Toplam log": loglar.length,
        "Yapay zeka + Akıllı Otomatik log": loglar.filter(zincirLogu).length,
        "E-Tablo satırı": satirlar.length,
        "Video kimliği bulunamayan E-Tablo satırı": kucukSatirlar.filter(s => !s.__videoId).length,
        "Mükerrer video grubu": mukerrerGruplar.length,
        "Mükerrer gruplardaki log": mukerrerGruplar.flat().length
    });
    console.log("📋 E-Tablo sütunları:", basliklar);
    console.log("🔗 Link sütunları:", linkSutunlari, "| 📅 Tarih aralığı sütunu:", aralikSutunu || "BULUNAMADI");

    // Senin verdiğin iki örnek video için ayrıntı
    for (const ornekId of ["umk_KTSXVKY", "dcWf8KPXDAE"]) {
        const ornekLoglar = loglar.filter(l => l.video_id === ornekId);
        console.log(`%c🎬 ${ornekId}`, "font-weight:bold");
        console.table(ornekLoglar.map(l => ({
            tarih: l.tarih_saat || l.zaman_damgasi,
            kullanici: l.islem_yapan_isim || l.kullanici,
            ekip: l.ekip,
            detay: l.detay,
            aralik: l.yorumlarin_tarih_araligi,
            onaylanan: l.indirilen_yorum_sayisi,
            rpd: l.harcanan_rpd,
            etabloSatiri: logSatirSayisi(l)
        })));
    }

    // ---------------------------------------------------------------
    // 6) Rapor dosyasını indir
    // ---------------------------------------------------------------
    const rapor = {
        olusturma: new Date().toISOString(),
        betikSurumu: "denetim-v1",
        basliklar, linkSutunlari, aralikSutunu,
        ornekSatirlar: satirlar.slice(0, 3), // Sütun yapısını görmem için 3 tam satır
        loglar,
        satirlar: kucukSatirlar
    };
    const blob = new Blob([JSON.stringify(rapor)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `liva_denetim_raporu_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);

    console.log(`%c✅ Bitti. Rapor indirildi (${(blob.size / 1048576).toFixed(1)} MB). Bu dosyayı sohbete ekle.`, "color:#16a34a;font-weight:bold;font-size:14px");
})();
