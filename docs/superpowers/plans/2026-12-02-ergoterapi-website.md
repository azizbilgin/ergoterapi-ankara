# Ergoterapi Web Sitesi Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ergoterapist Aslı Değirmenci için Astro + MDX kartvizit sitesi + hafif blog; Vercel’de yayınlanmaya hazır, domain `ergoterapimerkeziankara.com.tr`.

**Architecture:** Çok sayfalı Astro projesi. Ortak `BaseLayout` (nav, footer, NAP, CTA). Sayfalar `src/pages/` altında. Blog içerikleri `src/content/blog/*.mdx` content collection. Stil logo paleti CSS değişkenleriyle `src/styles/global.css`. Medya `public/`. Deploy: Vercel + Hostinger DNS rehberi `docs/deploy-hostinger-vercel.md`.

**Tech Stack:** Astro (son kararlı), `@astrojs/mdx`, `@astrojs/sitemap`, TypeScript strict, düz CSS (framework CSS yok), Vercel adapter veya static output.

## Global Constraints

- Dil: Türkçe (UI + içerik)
- Domain: `ergoterapimerkeziankara.com.tr`
- Telefon: `+90 538 853 49 60` — WhatsApp: `https://wa.me/905388534960`
- Adres: Prestij Plaza, Ostim, 06510 Yenimahalle / Ankara
- Marka: Ergoterapist Aslı Değirmenci; çocuk ergoterapi (yetişkin sayfası yok)
- v1’de iletişim formu yok
- Sağlık iddiası yok (garanti / “iyileştirir” dili yasak)
- Logo renkleri CSS değişkeni; kullanıcı medyası `public/media/` (yoksa yer tutucu)
- Spec: `docs/superpowers/specs/2026-12-02-ergoterapi-website-design.md`
- Commit yalnızca kullanıcı isterse; agent commit atlamasın diye adımlarda “Commit (kullanıcı isterse)” notu

---

## File Structure

```
erg/
  package.json
  astro.config.mjs
  tsconfig.json
  public/
    favicon.svg
    robots.txt          # sitemap entegrasyonu da üretir; robots manuel veya entegrasyon
    media/              # kullanıcı görsel/video (gitignore değil; büyük videolar için sonra CDN)
    logo.png            # kullanıcı logosundan kopya (renk.jpg kaynak)
  src/
    styles/global.css
    consts.ts           # site adı, NAP, telefon, sosyal
    components/
      Header.astro
      Footer.astro
      CtaButtons.astro
      ServiceList.astro
    layouts/BaseLayout.astro
    pages/
      index.astro
      hizmetler.astro
      hakkinda.astro
      iletisim.astro
      blog/
        index.astro
        [slug].astro
    content/
      config.ts
      blog/
        duyu-butunleme-nedir.mdx
        ankara-cocuk-ergoterapisi.mdx
  docs/
    deploy-hostinger-vercel.md
```

---

### Task 1: Astro proje iskeleti

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/styles/global.css`, `src/consts.ts`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `public/favicon.svg`
- Test: `npm run build`

**Interfaces:**
- Produces: `SITE` export in `src/consts.ts`:
  ```ts
  export const SITE = {
    name: "Ergoterapist Aslı Değirmenci",
    title: "Ergoterapi Merkezi Ankara | Ergoterapist Aslı Değirmenci",
    description: "Ankara Yenimahalle Ostim’de çocuk ergoterapisi. Duyu bütünleme, okula hazırlık ve aile odaklı destek.",
    url: "https://ergoterapimerkeziankara.com.tr",
    phoneDisplay: "+90 538 853 49 60",
    phoneTel: "+905388534960",
    whatsappUrl: "https://wa.me/905388534960",
    address: "Prestij Plaza, Ostim, 06510 Yenimahalle / Ankara",
    instagram: "https://www.instagram.com/ergoterapistaslidegirmenci/",
  } as const;
  ```
- Produces: CSS variables `--color-green`, `--color-yellow`, `--color-lavender`, `--color-lavender-dark`, `--color-blue`, `--color-coral`, `--color-navy`, `--color-cream`, `--color-text`

- [ ] **Step 1: `npm create astro@latest` ile minimal proje**

Working directory: `C:\Users\Administrator\Desktop\erg`

```bash
npm create astro@latest . -- --template minimal --typescript strict --install --no-git --yes
```

Expected: `package.json`, `src/pages/index.astro`, `astro.config.mjs` oluşur. Mevcut `docs/` silinmez.

Not: Klasör boş değilse (`docs/` var) create sorabilir — o durumda manuel `package.json` + `npm install astro` kullanın:

```bash
npm init -y
npm install astro
npm pkg set scripts.dev="astro dev" scripts.build="astro build" scripts.preview="astro preview"
```

`astro.config.mjs`:

```js
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ergoterapimerkeziankara.com.tr",
});
```

- [ ] **Step 2: `src/consts.ts` yaz**

Yukarıdaki `SITE` nesnesini birebir oluştur.

- [ ] **Step 3: `src/styles/global.css` yaz**

```css
:root {
  --color-green: #b4c1a3;
  --color-yellow: #f6c163;
  --color-lavender: #b197c1;
  --color-lavender-dark: #7b628f;
  --color-blue: #a3bce1;
  --color-coral: #e89d8f;
  --color-navy: #4a5870;
  --color-cream: #faf7f2;
  --color-text: #2f3542;
  --font-display: "Libre Baskerville", Georgia, serif;
  --font-body: "Source Sans 3", system-ui, sans-serif;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: var(--font-body);
  color: var(--color-text);
  background: var(--color-cream);
  line-height: 1.6;
}

img,
video {
  max-width: 100%;
  height: auto;
  display: block;
}

a {
  color: var(--color-lavender-dark);
}

:focus-visible {
  outline: 2px solid var(--color-blue);
  outline-offset: 2px;
}
```

- [ ] **Step 4: `BaseLayout.astro` + geçici `index.astro`**

`src/layouts/BaseLayout.astro`:

```astro
---
import "../styles/global.css";
import { SITE } from "../consts";

interface Props {
  title?: string;
  description?: string;
}
const { title = SITE.title, description = SITE.description } = Astro.props;
---
<!doctype html>
<html lang="tr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content={description} />
    <title>{title}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Source+Sans+3:wght@400;600;700&display=swap" rel="stylesheet" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  </head>
  <body>
    <slot />
  </body>
</html>
```

`src/pages/index.astro`:

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
import { SITE } from "../consts";
---
<BaseLayout>
  <main>
    <h1>{SITE.name}</h1>
    <p>Kurulum iskeleti</p>
  </main>
</BaseLayout>
```

- [ ] **Step 5: Build doğrula**

```bash
npm run build
```

Expected: `Exit code 0`, `dist/` oluşur.

- [ ] **Step 6: Commit (kullanıcı isterse)**

```bash
git add package.json package-lock.json astro.config.mjs tsconfig.json src public
git commit -m "chore: scaffold Astro site with brand constants and palette"
```

---

### Task 2: Header, Footer, CTA bileşenleri

**Files:**
- Create: `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/CtaButtons.astro`
- Modify: `src/layouts/BaseLayout.astro`
- Test: `npm run build` + `npm run dev` ile menü linkleri

**Interfaces:**
- Consumes: `SITE` from `src/consts.ts`
- Produces: `CtaButtons` props `{ variant?: "hero" | "inline" }`
- Produces: Nav linkleri: `/`, `/hizmetler`, `/hakkinda`, `/blog`, `/iletisim`

- [ ] **Step 1: `CtaButtons.astro`**

```astro
---
import { SITE } from "../consts";
interface Props { variant?: "hero" | "inline"; }
const { variant = "inline" } = Astro.props;
---
<div class:list={["cta", variant]}>
  <a class="cta-phone" href={`tel:${SITE.phoneTel}`}>Ara</a>
  <a class="cta-wa" href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
</div>
<style>
  .cta { display: flex; flex-wrap: wrap; gap: 0.75rem; }
  .cta a {
    display: inline-flex; align-items: center; justify-content: center;
    padding: 0.75rem 1.25rem; text-decoration: none; font-weight: 600;
    border-radius: 0.35rem; transition: transform 0.2s ease, opacity 0.2s ease;
  }
  .cta a:hover { transform: translateY(-1px); }
  .cta-phone { background: var(--color-lavender-dark); color: #fff; }
  .cta-wa { background: var(--color-green); color: var(--color-text); }
  .hero a { min-width: 8rem; }
</style>
```

- [ ] **Step 2: `Header.astro`**

Logo metin veya `/logo.png` (yoksa `SITE.name`). Nav 5 link. Mobilde basit CSS (checkbox-free: `details`/flex wrap veya üst üste).

- [ ] **Step 3: `Footer.astro`**

NAP: ad, adres, telefon, Instagram linki, kısa copyright.

- [ ] **Step 4: `BaseLayout` içine Header + Footer + `<main class="page"><slot /></main>` ekle**

- [ ] **Step 5: Build**

```bash
npm run build
```

Expected: PASS

- [ ] **Step 6: Commit (kullanıcı isterse)**

```bash
git commit -m "feat: add header, footer, and phone/WhatsApp CTAs"
```

---

### Task 3: Ana sayfa + Hizmetler + Hakkında + İletişim

**Files:**
- Modify: `src/pages/index.astro`
- Create: `src/pages/hizmetler.astro`, `src/pages/hakkinda.astro`, `src/pages/iletisim.astro`, `src/components/ServiceList.astro`
- Create: `public/media/.gitkeep`
- Test: build + route dosyaları `dist/` içinde

**Interfaces:**
- Produces: `SERVICES` in `src/consts.ts` (veya `ServiceList` içinde dizi):
  ```ts
  export const SERVICES = [
    "Çocuk ergoterapisi",
    "Duyu bütünleme",
    "Duyusal farkındalık",
    "Hiperaktivite desteği",
    "Yeme ve beslenme güçlükleri",
    "Oyun temelli ergoterapi",
    "Okula hazırlık",
    "DEHB desteği",
    "Otizm spektrumunda destek",
    "DIR Floortime",
    "Günlük yaşam becerileri",
    "İnce motor beceriler",
    "Kaba motor / denge ve koordinasyon",
    "Dikkat ve konsantrasyon desteği",
    "Sosyal iletişim becerileri",
    "Yazı yazma / okul becerileri desteği",
    "Duygu düzenleme desteği",
    "Ebeveyn danışmanlığı / aile eğitimi",
  ] as const;
  ```

- [ ] **Step 1: `SERVICES` sabiti + `ServiceList.astro`**

Listeyi `<ul>` olarak render et; kart ızgarası kullanma (düz liste / bölüm).

- [ ] **Step 2: Ana sayfa**

Hero: marka (`SITE.name`), bir cümle, `CtaButtons variant="hero"`, görsel alanı (`public/media/hero.jpg` yoksa krem gradient + logo renk şeridi). Alt: 4–5 hizmet özeti + “Tüm hizmetler” linki + konum satırı.

Hafif animasyon: hero `opacity` / `translateY` (CSS `@keyframes`, 2–3 hareket toplamı site genelinde).

- [ ] **Step 3: `/hizmetler`**

Başlık + kısa intro + `ServiceList` + altta CTA.

- [ ] **Step 4: `/hakkinda`**

Taslak biyografi (uzman onayına açık, iddiasız). Örnek paragraf:

> Ergoterapist Aslı Değirmenci, Ankara Yenimahalle Ostim’de çocuklara yönelik ergoterapi hizmeti sunar. Çalışmalar; çocuğun günlük yaşam, oyun ve okul becerilerini desteklemeye odaklanır.

- [ ] **Step 5: `/iletisim`**

Telefon, WhatsApp, adres, harita linki (`https://www.google.com/maps/place/Ergoterapist+Aslı+değirmenci/@39.9688684,32.7442009,17z`), Instagram. Form yok.

- [ ] **Step 6: Build ve route kontrol**

```bash
npm run build
```

Expected: `dist/index.html`, `dist/hizmetler/index.html`, `dist/hakkinda/index.html`, `dist/iletisim/index.html` var.

- [ ] **Step 7: Commit (kullanıcı isterse)**

```bash
git commit -m "feat: add main marketing pages and services list"
```

---

### Task 4: MDX blog

**Files:**
- Modify: `astro.config.mjs`, `package.json`
- Create: `src/content/config.ts`, `src/content/blog/duyu-butunleme-nedir.mdx`, `src/content/blog/ankara-cocuk-ergoterapisi.mdx`, `src/pages/blog/index.astro`, `src/pages/blog/[slug].astro`
- Test: build; `dist/blog/` altında 2 yazı

**Interfaces:**
- Produces: content collection `blog` with schema:
  ```ts
  title: string;
  description: string;
  pubDate: Date;
  draft?: boolean;
  ```

- [ ] **Step 1: MDX kur**

```bash
npx astro add mdx --yes
```

- [ ] **Step 2: `src/content/config.ts`**

```ts
import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = { blog };
```

- [ ] **Step 3: İki örnek MDX**

`duyu-butunleme-nedir.mdx` — bilgilendirici, iddiasız.  
`ankara-cocuk-ergoterapisi.mdx` — yerel niyet + klinik konum, spam anahtar kelime yok.

- [ ] **Step 4: Blog liste + `[slug].astro`**

`getCollection("blog")` → draft filtrele → tarihe göre sırala. Slug dosya adından.

- [ ] **Step 5: Header’a Blog zaten varsa doğrula**

- [ ] **Step 6: Build**

```bash
npm run build
```

Expected: `dist/blog/index.html` ve iki yazı HTML’i.

- [ ] **Step 7: Commit (kullanıcı isterse)**

```bash
git commit -m "feat: add MDX blog with two starter posts"
```

---

### Task 5: SEO (meta, JSON-LD, sitemap)

**Files:**
- Modify: `BaseLayout.astro`, `astro.config.mjs`
- Create: ilgili sayfa `slot`/props ile title-description; JSON-LD script
- Test: build; `dist/sitemap-index.xml` veya `sitemap-0.xml`

**Interfaces:**
- Consumes: `SITE`
- Produces: `LocalBusiness` JSON-LD alanları: `@type`, `name`, `telephone`, `address`, `url`, `sameAs` (Instagram)

- [ ] **Step 1: Sitemap**

```bash
npx astro add sitemap --yes
```

`astro.config.mjs` içinde `site` zaten set.

- [ ] **Step 2: Her sayfada benzersiz title/description props**

Örnek: Hizmetler title `Hizmetler | Ergoterapist Aslı Değirmenci`.

- [ ] **Step 3: `BaseLayout` içine JSON-LD**

```html
<script type="application/ld+json" set:html={JSON.stringify(localBusiness)} />
```

`localBusiness` `SITE`’tan türetilir; uydurma puan/yorum yok.

- [ ] **Step 4: Open Graph temel etiketleri** (`og:title`, `og:description`, `og:url`, `og:locale` = `tr_TR`)

- [ ] **Step 5: Build**

```bash
npm run build
```

Expected: sitemap dosyası `dist/` içinde; ana HTML’de JSON-LD.

- [ ] **Step 6: Commit (kullanıcı isterse)**

```bash
git commit -m "feat: add sitemap, meta tags, and LocalBusiness JSON-LD"
```

---

### Task 6: Medya + logo + son stil cilası

**Files:**
- Copy/optimize: kullanıcı logosu → `public/logo.png` (kaynak: workspace `assets` / `renk.jpg`)
- Create: `public/media/` yer tutucular veya kullanıcı dosyaları
- Modify: Header logo img; ana sayfa hero `<img>` / `<video>` (video varsa `muted playsinline` poster)
- Test: `npm run preview` görsel kontrol

- [ ] **Step 1: Logo dosyasını `public/logo.png` veya `public/logo.jpg` olarak koy**

Kaynak: `C:\Users\Administrator\.cursor\projects\c-Users-Administrator-Desktop-erg\assets\c__Users_Administrator_Desktop_erg_renk.jpg` — mümkünse kırpılmış logo; yoksa geçici olarak aynı dosya + CSS object-fit.

- [ ] **Step 2: Kullanıcıdan gelen görselleri `public/media/` altına al** (yoksa Step 3’e geç)

- [ ] **Step 3: Hero’da gerçek medya veya marka renkli yer tutucu**

- [ ] **Step 4: Build + preview**

```bash
npm run build
npm run preview
```

Expected: logo header’da; kırık image yok.

- [ ] **Step 5: Commit (kullanıcı isterse)**

```bash
git commit -m "feat: wire logo and media assets into layout"
```

---

### Task 7: Vercel + Hostinger DNS rehberi

**Files:**
- Create: `docs/deploy-hostinger-vercel.md`
- Optional: `vercel.json` yalnızca gerekirse (Astro static için çoğu zaman gerekmez)

- [ ] **Step 1: Deploy dokümanı yaz**

İçerik zorunlu başlıklar:
1. Vercel hesabı + GitHub/local deploy
2. Framework preset: Astro
3. Hostinger DNS: `@` A kaydı / `www` CNAME → Vercel’in verdiği değerler
4. SSL bekleme
5. GBP web sitesi alanına domain ekleme (kullanıcı onayıyla, canlı değişiklik notu)

- [ ] **Step 2: Yerel build son kez**

```bash
npm run build
```

Expected: PASS

- [ ] **Step 3: Kullanıcıya özet**

Domain satın alındı mı? Vercel’e deploy için Git remote / `vercel` CLI tercihi sor.

- [ ] **Step 4: Commit (kullanıcı isterse)**

```bash
git commit -m "docs: add Hostinger DNS and Vercel deploy guide"
```

---

## Spec coverage (self-review)

| Spec maddesi | Task |
|--------------|------|
| Astro + MDX | 1, 4 |
| Sayfalar Ana/Hizmetler/Hakkında/Blog/İletişim | 3, 4 |
| Logo paleti | 1, 6 |
| Ara + WhatsApp CTA | 2 |
| NAP tutarlılığı | 2, 3, 5 |
| Vercel + Hostinger domain | 7 |
| Form yok | 3 (iletisim formsuz) |
| JSON-LD / sitemap | 5 |
| 2 örnek blog | 4 |
| Medya | 6 |
| Çocuk kapsamı / iddiasız dil | 3, 4 |

Placeholder yok; imza tutarlılığı `SITE` / `SERVICES` üzerinden.
