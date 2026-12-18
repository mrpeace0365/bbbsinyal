# Sinyal — Canlı Konum Ağı

Grubundaki herkesin konumunu harita üzerinde canlı gör. Tek sayfa web uygulaması (PWA), Firebase ile çalışır, GitHub Pages'te yayınlanır.

## Dosyalar (hepsi repo kökünde, aynı klasörde olmalı)

| Dosya | Görevi |
|---|---|
| `index.html` | Uygulamanın tamamı |
| `manifest.json` | Uygulama adı, renkleri, ikonları (tarayıcının "Yükle" butonu için şart) |
| `sw.js` | Service worker (yüklenebilirlik için şart, bilinçli olarak hiçbir şeyi önbelleğe almaz) |
| `icon-192.png`, `icon-512.png` | Uygulama ikonu (görev çubuğu, başlat menüsü, ana ekran) |
| `icon-maskable-512.png` | Android'in yuvarlak/kare maskelediği ikon |
| `apple-touch-icon.png` | iPhone ana ekran ikonu |

## GitHub Pages'te yayınlama

1. GitHub'da yeni bir repo aç, örn. `sinyal` (Public).
2. **Add file → Upload files** ile bu klasördeki **dosyaları** (klasörün kendisini değil) repo köküne yükle, **Commit changes**.
3. **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, klasör = `/ (root)` → **Save**.
4. 1-2 dakika sonra adres hazır olur: `https://KULLANICI-ADIN.github.io/sinyal/`

Dosyayı sonradan güncellediğinde aynı şekilde üzerine yükle. Tarayıcıda eski sürüm görünürse `Ctrl+Shift+R` ile sert yenile (GitHub Pages dosyaları birkaç dakika önbellekler).

## Firebase tarafında yapılacaklar

1. **Authentication → Settings → Authorized domains → Add domain**: `KULLANICI-ADIN.github.io` (sadece alan adı, `/sinyal` yazma). E-posta/parola girişi çoğu zaman bunsuz da çalışır, ama eklemek en sağlıklısı.
2. Google Cloud'da API anahtarına "HTTP referrer" kısıtı koyduysan, oraya `https://KULLANICI-ADIN.github.io/*` adresini de ekle.
3. **Realtime Database → Rules** kısmını aşağıdakiyle değiştir. Artık herkes hesapla girdiği için, giriş yapmamış kimsenin e-posta/IP gibi verileri okuyamaması gerekir:

```json
{
  "rules": {
    "konumTakip":   { ".read": "auth != null", ".write": "auth != null" },
    "gruplar":      { ".read": "auth != null", ".write": "auth != null" },
    "yerler":       { ".read": "auth != null", ".write": "auth != null" },
    "mesajlar":     { ".read": "auth != null", ".write": "auth != null" },
    "kullanicilar": { ".read": "auth != null", ".write": "auth != null" }
  }
}
```

> Not: Repo herkese açık olacağı için `firebaseConfig` içindeki anahtarlar da herkese görünür. Firebase web anahtarları gizli değildir, asıl koruma yukarıdaki kurallardır. Bu kurallar giriş yapmamışları engeller; ama kayıt olan herkes verileri okuyabilir. Daha sıkı (kişi bazlı) kurallar istersen ayrıca yazılabilir.

## Bilgisayara / telefona kurma

- **Bilgisayar (Chrome/Edge):** sayfa açılınca adres çubuğunun sağında ⊕ "Yükle" simgesi ya da giriş ekranındaki "Ana ekranına ekle" bandı çıkar.
  - Açılışta otomatik başlatmak için: `chrome://apps` → Sinyal'e sağ tık → **Oturum açıldığında uygulamayı başlat**.
- **Android (Chrome):** giriş ekranındaki "Ekle" butonu ya da ⋮ menüsü → *Ana ekrana ekle*.
- **iPhone (Safari):** Paylaş → *Ana Ekrana Ekle*.

İkon değiştirirsen, daha önce kurulu uygulamayı kaldırıp yeniden kurman gerekir (işletim sistemi ikonu kurulum anında kaydeder).

## Netlify'dan taşınanlar için

Hesaplar, gruplar ve veriler Firebase'de durduğu için hiçbir şey kaybolmaz; yeni adreste aynı e-posta ve parolayla girilir. Sadece tarayıcıya özel ayarlar (tema, "ana ekrana ekle" bandını kapatma gibi) yeni adreste sıfırlanır.
