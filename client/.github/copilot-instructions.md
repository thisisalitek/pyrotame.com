# Pyrotame Website - AI Coding Instructions

## Project Overview

Next.js 14 (App Router) multilingual marketing website for Pyrotame fire-resistant paint technology. The site showcases graphene-based fire protection products with support for English, Arabic, and Kurdish (RTL support for ar/ku).

## Architecture & Key Patterns

### Custom i18n Implementation
**Do NOT use `next-intl` routing** - The project has `next-intl` as a dependency but implements a **custom client-side translation system** via `TranslationContext`. Key files:
- `src/contexts/TranslationContext.tsx` - Client-side context managing translations
- `src/i18n/*.json` - Translation dictionaries (en, ar, ku)
- `src/hooks/useTranslation.ts` - Hook wrapper (re-exports from context)
- **Pattern**: Use `const { t, language, changeLanguage } = useTranslation()` in components
- **Note**: `src/i18n.ts` exists but is NOT used - it's a remnant from initial setup

### RTL Language Support
Arabic and Kurdish trigger RTL mode automatically:
```typescript
// In TranslationContext - sets document.dir and document.lang
document.documentElement.dir = (language === 'ar' || language === 'ku') ? 'rtl' : 'ltr'
```
**Navigation stays LTR**: `<nav dir="ltr">` hardcoded in navigation.tsx to prevent logo/menu reordering

### Routing & Redirects
- Root `/` redirects to `/home` via client-side `router.replace()` (see `src/app/page.tsx`)
- `middleware.ts` handles unknown routes → redirects to `/home`
- Valid routes: `/home`, `/about`, `/products`, `/technology`, `/applications`, `/contact`
- **Port**: Dev server runs on `24500` (configured in package.json)

### State Management
- **Theme**: `next-themes` with `ThemeProvider` in layout
- **Translations**: Custom React Context with localStorage persistence (`pyrotame-language` key)
- **No server-side state** - All pages are client components using `"use client"`

## Styling & Design System

### Brand Colors (tailwind.config.js)
- `pyrotame-blue`: `#0066CC` (primary)
- `pyrotame-orange`: `#FF6B35` (accents)
- `pyrotame-gray`: `#2C3E50` (text/backgrounds)

### Component Patterns
- All custom components in `src/components/`
- UI primitives in `src/components/ui/` (shadcn/ui style)
- Use `clsx` + `tailwind-merge` via `lib/utils.ts` for conditional classes
- Icons from `lucide-react`

## Development Workflow

### Running the Project
```bash
npm run dev    # Starts on localhost:24500
npm run build  # Production build
npm start      # Production server on port 24500
```

### Adding New Pages
1. Create `src/app/<route>/page.tsx` with `"use client"` directive
2. Add route to `navigation` array in `src/components/navigation.tsx`
3. Add translations to all three `src/i18n/*.json` files under `navigation.<key>`
4. Update `middleware.ts` knownRoutes if special handling needed

### Adding Translations
1. Add keys to `src/i18n/en.json` first (source of truth)
2. Mirror structure in `ar.json` and `ku.json`
3. Use dot notation: `t('section.subsection.key')`
4. **Fallback**: Returns key string if translation missing (graceful degradation)

## Critical Conventions

- **All page components are client components** - Start files with `"use client"`
- **Import path alias**: `@/` maps to `src/` (see tsconfig.json)
- **Dark mode classes**: Use Tailwind `dark:` prefix (handled by next-themes)
- **Responsive design**: Mobile-first with Tailwind breakpoints (md:, lg:)
- **TypeScript strict mode**: Enabled - avoid `any` types

## Common Pitfalls

1. ❌ Don't add server-side i18n routing - client-side only
2. ❌ Don't remove `dir="ltr"` from navigation (prevents RTL reordering)
3. ❌ Don't use `src/i18n.ts` - it's unused legacy code
4. ❌ Don't change default port - hardcoded to 24500 for deployment
5. ❌ Don't forget to add translations to ALL three language files

## File Structure Shortcuts

- Pages: `src/app/**/page.tsx`
- Components: `src/components/*.tsx`
- Translations: `src/i18n/{en,ar,ku}.json`
- Global styles: `src/app/globals.css`
- Theme system: `src/components/theme-provider.tsx` + `theme-toggle.tsx`
