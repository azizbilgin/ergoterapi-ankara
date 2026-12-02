# Ergoterapi web sitesi — tasarım spec

Tarih: 2026-12-02  
İşletme: Ergoterapist Aslı Değirmenci  
Domain (karar): `ergoterapimerkeziankara.com.tr`  
Durum: Kullanıcı onayı bekleniyor (stack: Astro + MDX)

## 1. Amaç

Ankara’daki çocuk ergoterapi kliniği için Local SEO uyumlu, hızlı, mobil öncelikli bir tanıtım sitesi. Birincil dönüşüm: telefon araması ve WhatsApp. İkincil: blog ile organik görünürlük iskeleti.

## 2. Kapsam

### Dahil

- Çok sayfalı Astro sitesi (SPA değil)
- Sayfalar: Ana, Hizmetler, Hakkında, Blog (liste + örnek yazılar), İletişim
- Logo paletine dayalı görsel dil (sakin klinik + sıcak aile)
- Sabit iletişim CTA: Ara + WhatsApp
- NAP tutarlılığı (adres, telefon, işletme adı GBP ile aynı)
- Vercel deploy; Hostinger domain DNS ile bağlanır
- Blog: MDX dosyaları; ilk sürümde 1–2 örnek yazı iskeleti

### Hariç (v1 değil)

- Online ödeme / hasta paneli
- Karmaşık randevu sistemi (Calendly vb. sonraya)
- CMS paneli (WordPress yok; içerik dosya ile)
- Yetişkin ergoterapi odaklı sayfalar (işletme: çocuk)
- Google Ads / canlı GBP değişiklikleri bu spec kapsamında değil

## 3. Stack

| Katman | Seçim |
|--------|--------|
| Framework | Astro (son kararlı) |
| Blog | MDX (`@astrojs/mdx`) |
| Stil | Global CSS + CSS değişkenleri (logo paleti) |
| Hosting | Vercel |
| Domain | Hostinger’da kayıtlı `ergoterapimerkeziankara.com.tr` → Vercel |
| Dil | Türkçe |
| React | Zorunlu değil; yalnızca gerektiğinde ada bileşen |

## 4. Bilinen işletme verileri

Kaynak: önceki proje brifingi + kullanıcı teyitleri. Eksikse “veri gerekli” işaretlenir.

| Alan | Değer |
|------|--------|
| Marka / unvan | Ergoterapist Aslı Değirmenci |
| Domain | ergoterapimerkeziankara.com.tr |
| Adres | Prestij Plaza, Ostim, 06510 Yenimahalle / Ankara |
| Telefon | +90 538 853 49 60 |
| Birincil kanal | Telefon; WhatsApp aynı numaradan (site CTA) |
| Hizmet kapsamı | Çocuk ergoterapi (duyu bütünleme, hiperaktivite desteği, yeme/beslenme, oyun temelli, okula hazırlık vb.) |
| Instagram | https://www.instagram.com/ergoterapistaslidegirmenci/ |
| Logo / renk | Kullanıcı `renk` görseli — pastel çiçek logo |
| Medya | Kullanıcıda görsel ve video var; dosyalar uygulama aşamasında `public/` altına konur |

## 5. Sayfa yapısı

```
/
/hizmetler
/hakkinda
/blog
/blog/[slug]
/iletisim
```

### Ana sayfa (`/`)

Tek kompozisyon hero: logo/marka, bir kısa cümle, Ara + WhatsApp CTA, klinik atmosfer görseli (kullanıcı medyası veya geçici yer tutucu). Altında kısa hizmet özeti ve konum satırı. İlk viewport’ta istatistik / kart ızgarası yok.

### Hizmetler (`/hizmetler`)

Liste (GBP hizmet taslağıyla uyumlu çocuk hizmetleri). İddiasız dil; garanti / teşhis vaadi yok.

### Hakkında (`/hakkinda`)

Aslı Değirmenci kısa biyografi alanı (metin kullanıcıdan veya taslak + onay). Güven odaklı.

### Blog (`/blog`, `/blog/[slug]`)

MDX koleksiyon. v1: 2 örnek yazı (ör. “Duyu bütünleme nedir?”, “Ankara’da çocuk ergoterapisi”). Şablon: başlık, özet, gövde, tarih.

### İletişim (`/iletisim`)

Telefon, WhatsApp linki (`https://wa.me/905388534960`), adres, Google Haritalar gömme veya dış link, çalışma notu. Form yok (v1).

## 6. Görsel dil

Logo paleti (CSS değişkenleri; uygulama sırasında görselden ince ayar):

- `--green` (adaçayı)
- `--yellow` (hardal)
- `--lavender` / `--lavender-dark` (isim metni)
- `--blue` (periwinkle)
- `--coral` (mercan)
- `--navy` (Ergoterapist alt yazı)
- `--cream` (zemin)

Ton: sakin klinik + sıcak aile. Tipografi: logo ile uyumlu serif (isim) + okunaklı sans (gövde). Mor-on-beyaz / jenerik AI görünümü yok; marka renkleri esas.

Animasyon: hafif (ör. hero fade, CTA hover) — 2–3 bilinçli hareket.

## 7. SEO / Local SEO

- Her sayfada benzersiz `<title>` ve meta description
- Tutarlı NAP footer’da
- `Organization` / `LocalBusiness` (veya uygun sağlık-yerel) JSON-LD — abartısız, doğrulanmış alanlarla
- Sitemap + `robots.txt` (Astro entegrasyonu)
- Görsellerde anlamlı `alt`
- Blog URL’leri Türkçe slug

## 8. Deploy akışı

1. Repo `erg` klasöründe Astro projesi
2. Vercel’e bağla (Git veya CLI)
3. Hostinger DNS: A/CNAME kayıtları Vercel dokümantasyonuna göre
4. HTTPS otomatik (Vercel)

Canlı DNS değişikliği kullanıcı onayıyla yapılır.

## 9. Başarı kriterleri

- Mobilde Ana sayfada Ara / WhatsApp tek dokunuşla çalışır
- Lighthouse performans / SEO makul (hedef: yeşil band, kesin skor iddiası yok)
- Blog’a yeni MDX eklemek sayfa şablonu değiştirmeden mümkün
- Domain bağlanınca site `https://ergoterapimerkeziankara.com.tr` üzerinden açılır

## 10. Uygulama sırası (plan aşamasında detaylanacak)

1. Astro iskelet + layout + palet
2. Ana / Hizmetler / Hakkında / İletişim
3. Blog MDX + 2 örnek
4. SEO meta + JSON-LD + sitemap
5. Medya yerleştirme (kullanıcı dosyaları)
6. Vercel + domain bağlama rehberi

## Kararlar özeti

| Konu | Karar |
|------|--------|
| Site tipi | Kartvizit + hafif blog |
| Stack | Astro + MDX |
| Hosting | Vercel |
| Domain | ergoterapimerkeziankara.com.tr (Hostinger) |
| Görsel | Logo paleti; kullanıcı medyası |
| Form | v1 yok |
| React | İsteğe bağlı ada, zorunlu değil |
