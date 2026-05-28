# Nacional Software House — Site Institucional

Site institucional premium com hero de vídeo "scrubado" pelo scroll, estética glassmorphism e tipografia de marca (serifa + sans + mono).

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind v4
- Lenis — smooth scroll
- GSAP + ScrollTrigger — scrub frame-a-frame em canvas
- Framer Motion — animações de seção
- Fontes: Cormorant Garamond (display) · Inter (sans) · JetBrains Mono (mono)

## Rodando

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Hero scroll-scrub

O hero reproduz o vídeo da marca frame-a-frame no scroll, via canvas + GSAP ScrollTrigger.

Frames vivem em:

- `public/hero-frames/` — desktop (1080×1080 JPG)
- `public/hero-frames-mobile/` — mobile (540×540 JPG)

Para regerar a partir de outro vídeo/GIF:

```bash
ffmpeg -i source.gif -vf "scale=1080:1080:flags=lanczos" -q:v 4 public/hero-frames/frame-%04d.jpg
ffmpeg -i source.gif -vf "scale=540:540:flags=lanczos" -q:v 5 public/hero-frames-mobile/frame-%04d.jpg
```

### Ajuste do scrub

`lib/constants.ts`:

| Constante | Significado |
|---|---|
| `TOTAL_FRAMES` | Total de arquivos em `public/hero-frames/` |
| `SCROLL_END` | `end` do ScrollTrigger — aumente (`+=6000`) para scrub mais lento |

## Estrutura

```
app/
  layout.tsx          # fontes, Lenis, grain
  page.tsx            # composição das seções
  globals.css         # tokens de marca, glass, brand bars
components/
  providers/LenisProvider.tsx
  hero/HeroScrollVideo.tsx
  sections/{Manifesto,Verticais,Metodo,CTA,Footer}.tsx
  ui/{Navbar,GlassCard,AmbientGlow,SectionDivider,GrainOverlay}.tsx
lib/constants.ts
public/
  logo/nacional-logo.svg
  hero-frames/
  hero-frames-mobile/
```

## Tokens de marca

```
--bg: #0A131E
--bg-elevated: #0F1A28
--bone: #F5F2EC
--mute: #8A95A5
--accent-gold: #F4C430
--accent-green: #00A859
```

Expostos via Tailwind como `bg-bg`, `text-bone`, `text-gold`, `text-green`.

## Acessibilidade & Performance

- `prefers-reduced-motion`: desabilita Lenis, scrub e enter-animations.
- Todos os frames pré-carregam antes do pin; barra de progresso na cor da marca.
- Canvas com `devicePixelRatio` capado em 2; mobile carrega frames menores.
- Sem redraw se `frameIndex` não muda.
