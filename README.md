# Nora — Kendini Anla

Nora mobil uygulaması için Next.js (App Router) tabanlı, App Store / Google
Play'e hazır marka tanıtım sitesi.

> Nora terapi, tanı veya tedavi hizmeti sunmaz. Profesyonel sağlık
> hizmetinin yerine geçmez. Bu site sadece tanıtım amaçlıdır.

## Teknoloji

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **Tailwind CSS v4**
- **lucide-react** (ikonlar)
- Google Fonts: **Fraunces** (başlıklar) + **Inter** (gövde metni)

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000 üzerinde geliştirme sunucusu
npm run build    # production build
npm run start    # production sunucusunu başlatır (önce build gerekir)
```

> Not: `next/font/google` kullanıldığı için build/dev sırasında internet
> bağlantısı gereklidir (Google Fonts dosyalarını indirir). Vercel'e
> deploy edildiğinde bu otomatik olarak çalışır.

## Vercel'e Deploy

1. Bu projeyi bir GitHub reposuna push edin.
2. vercel.com üzerinden "New Project" ile repoyu içe aktarın.
3. Framework otomatik olarak **Next.js** olarak algılanır, ek ayar
   gerekmez.
4. Deploy edin.

## Dosya Yapısı

```
src/
  app/
    page.tsx                          -> Ana sayfa
    layout.tsx                        -> Root layout (header/footer/fontlar)
    globals.css                       -> Tasarim token sistemi (renkler, fontlar)
    robots.ts                         -> robots.txt
    sitemap.ts                        -> sitemap.xml
    not-found.tsx                     -> 404 sayfasi
    blog/
      page.tsx                        -> Blog listesi
      [slug]/page.tsx                 -> Blog detay (dinamik route + JSON-LD)
    gizlilik-politikasi/page.tsx      -> Gizlilik Politikasi
    kullanim-sartlari/page.tsx        -> Kullanim Sartlari
    veri-silme/page.tsx               -> Hesap ve Veri Silme (form)
    destek/page.tsx                   -> Destek (SSS + iletisim formu)
    nora-psikolog-yerine-gecer-mi/page.tsx -> Ozel aciklama sayfasi

  components/                         -> Tum UI bilesenleri (Header, Footer,
                                          Hero, Features, FAQ, formlar, vb.)

  lib/
    blog.ts                           -> Blog yazilari (data array)
    site-config.ts                    -> Site geneli sabitler (linkler, e-posta)

public/
  logo.svg                            -> Nora logo placeholder
  pengo-placeholder.svg               -> Pengo maskot placeholder
  app-store-badge.svg                 -> "Yakinda App Store'da" placeholder
  google-play-badge.svg               -> "Yakinda Google Play'de" placeholder
```

## Icerik Guncelleme

- **Blog yazilari:** `src/lib/blog.ts` icindeki `blogPosts` dizisine yeni
  obje ekleyerek yeni yazi yayinlayabilirsiniz. Her yazi otomatik olarak
  `/blog` listesinde ve `sitemap.xml`'de gorunur.
- **E-posta / domain / magaza linkleri:** `src/lib/site-config.ts`
  icinden tek noktadan guncellenir.
- **Logo / maskot:** `public/logo.svg` ve `public/pengo-placeholder.svg`
  dosyalarini kendi gorselinizle degistirin (ayni dosya adini kullanirsaniz
  kod degisikligi gerekmez).

## Formlar

`/veri-silme` ve `/destek` sayfalarindaki formlar su an **frontend-only**
calisir (gonderildiginde sadece basari mesaji gosterir, bir backend'e veri
gondermez). Gercek e-posta/CRM entegrasyonu icin `DataDeletionForm.tsx` ve
`ContactForm.tsx` icindeki `handleSubmit` fonksiyonlarina bir API cagrisi
eklemeniz gerekir.

## Yasal Not

Gizlilik Politikasi ve Kullanim Sartlari sayfalarindaki metinler
**taslaktir**. Yayina almadan once bir hukuk danismani tarafindan
incelenmesi gerekir.
