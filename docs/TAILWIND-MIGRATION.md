# Tailwind CSS v4 geçiş notu

Bu site Astro 7 + Tailwind CSS v4 (`@tailwindcss/vite`) kullanır. Geçiş kademeli yapıldı: mevcut görsel dil ve içerik korundu; marka renkleri/fontları değiştirilmedi.

## Kurulum

- Paketler: `tailwindcss`, `@tailwindcss/vite`
- `astro.config.mjs` → `vite.plugins: [tailwindcss()]`
- `src/styles/global.css` başında `@import "tailwindcss";` + `@theme { ... }`
- `BaseLayout.astro` zaten `global.css` import eder

## Tema token’ları (`@theme`)

Kaynak: mevcut `:root` değerleri (Inter / mor tema yok).

| Utility öneki | Değer | Anlam |
|---|---|---|
| `brand-primary` | `#7b628f` | lavender-dark (CTA) |
| `brand-secondary` | `#4a5870` | navy |
| `brand-accent` | `#b4c1a3` | green |
| `brand-lavender` | `#b197c1` | lavender |
| `brand-bg` / `elevated` / `text` / `text-muted` | krem / beyaz / metin | yüzey |
| `brand-yellow` / `blue` / `coral` | accent hex | vurgu |
| `font-sans` | Source Sans 3 | gövde |
| `font-display` | Libre Baskerville | başlık |
| `container-max` | `1200px` | layout |

Örnek: `bg-brand-primary`, `text-brand-secondary`, `font-display`.

`:root` değişkenleri (`--color-navy`, `--space-*`, `--text-*` vb.) hâlâ duruyor; birçok class içinde `var(--…)` ile kullanılıyor.

## Breakpoint eşlemesi

| Site | Tailwind | px |
|---|---|---|
| 48rem | `md:` | 768 |
| 64rem | `lg:` | 1024 |

Header masaüstü nav: `lg:` (64rem). Mobile CTA gizleme: `md:`.

## Ne taşındı

- Layout: `BaseLayout` body / main utility’ler
- Bileşenler: Header, Footer, CtaButtons, MobileCtaBar, PhotoSlider, GalleryLightbox, FaqAccordion, MediaImg, ServiceList
- Sayfalar: `index` + tüm iç sayfalar (hizmetler, hakkında, iletişim, galeri, videolar, blog, kvkk, gizlilik)

## Kasıtlı kalan scoped CSS

Bunlar Tailwind’de pahalı / kırılgan olduğu için bırakıldı:

- Header hamburger X animasyonu
- MobileCtaBar `body.nav-open` gizleme (`&` class adında HTML escape olur)
- PhotoSlider: `.is-active` fade, dot `::after`, img aspect
- GalleryLightbox: `::backdrop`, masonry `span-*` aspect/grid
- FaqAccordion: artı ikonu `::before`/`::after`
- ServiceList: bullet `::before`
- Sayfa medya: filter / object-position / aspect (`:global(img)`)
- index: `rise` keyframes + `service-cat-alt` rtl
- blog slug: `.prose` MDX stilleri
- global: body gradient arka plan, `.container`, `.eyebrow`, `nav-open`

## Geliştirme / doğrulama

```bash
npm run dev
npm run build
node scripts/check-links.mjs
npm run preview
```

Smoke (Adım 6): build 11 sayfa OK; link check temiz; 320–1440 overflow yok (home + galeri/hizmetler/iletişim).

**Not:** Birden fazla `astro preview` çakışabilir; `astro preview stop` veya mevcut PID’yi kullanın. `dist/` diskten servis edilir — rebuild sonrası eski preview süreci de yeni çıktıyı görür.

## Sonraki iyileştirmeler (opsiyonel)

1. `@theme` içine border / shadow / spacing token’larını taşıyıp `var(--…)` arbitrary’leri azaltmak
2. `.eyebrow` / `.container` → utility veya `@utility`
3. Blog prose için `@tailwindcss/typography` (isteğe bağlı)
4. Kullanılmayan `ServiceList.astro` import edilmiyor; silinebilir veya hizmetler sayfasına bağlanabilir
5. Dev/preview tek port politikası (çakışma azaltma)
