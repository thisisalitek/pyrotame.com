# Pyrotame Website (React + Vite)

React versiyonu olan Pyrotame tanıtım sitesi - Graphene teknolojisi ile güçlendirilmiş yangına dayanıklı boya ürünlerinin tanıtımı.

## Özellikler

- **React 18** + **Vite** - Hızlı geliştirme ve build
- **TypeScript** - Tip güvenliği
- **React Router** - Sayfa yönlendirme
- **Tailwind CSS** - Modern styling
- **Dark/Light Theme** - Tema desteği
- **Çok Dilli** - İngilizce, Arapça, Kürtçe (RTL desteği)
- **Responsive** - Tüm cihazlarda uyumlu

## Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat (port 24501)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Port

Uygulama **24501** portunda çalışır (Next.js versiyonu 24500'de).

## Proje Yapısı

```
src/
├── components/      # React bileşenleri
├── contexts/        # Context providers (Theme, Translation)
├── hooks/          # Custom hooks
├── i18n/           # Çeviri dosyaları (en, ar, ku)
├── lib/            # Utility fonksiyonlar
├── pages/          # Sayfa bileşenleri
├── App.tsx         # Ana uygulama ve routing
└── main.tsx        # Entry point
```

## Next.js Versiyonundan Farklar

- React Router kullanılıyor (Next.js router yerine)
- Vite build tool (Next.js build sistemi yerine)
- Standard React hooks ve patterns
- Aynı tasarım, özellikler ve i18n sistemi
