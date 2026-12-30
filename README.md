# Ruta y Garaje (`rutaygaraje.es`)

Web estática de afiliados de Amazon España, hecha con Astro (`output: 'static'`). Lista para **GitHub Pages** con dominio propio y **Cloudflare DNS-only** (nube gris).

Marca: *Ruta y Garaje: Mantenimiento DIY, normativa DGT y equipamiento real para coche y camper en España*.

## Requisitos

- Node.js 22 o superior (recomendado 24)
- npm

## Arranque local

```bash
npm install
cp .env.example .env
npm run dev
```

La web queda en `http://localhost:4321`.

## Variable `PUBLIC_AMAZON_TAG`

El tag de Amazon Afiliados España se lee en `src/config/site.ts`:

```ts
export const amazonTag = import.meta.env.PUBLIC_AMAZON_TAG || 'rutaygaraje-21';
```

1. Copia `.env.example` a `.env` y pon tu tag real.
2. En GitHub: **Settings → Secrets and variables → Actions → Variables**, crea `PUBLIC_AMAZON_TAG`.
3. El workflow `.github/workflows/deploy.yml` inyecta esa variable en el build. Si no existe, usa `rutaygaraje-21`.

Los enlaces a Amazon.es salen siempre con `rel="nofollow sponsored noopener noreferrer"` y `target="_blank"`.

No publiques precios exactos ni valoraciones inventadas: la web usa rangos orientativos y el CTA «Ver precio actual en Amazon.es».

## Build

```bash
npm run build
npm run preview
```

`npm run build` genera `dist/` con HTML estático, `sitemap-index.xml`, `robots.txt` y `CNAME`.

## Despliegue en GitHub Pages + Cloudflare DNS-only

Este repositorio incluye:

- `public/CNAME` con `rutaygaraje.es` (Astro lo copia a `dist/CNAME`)
- `public/.nojekyll`
- `.github/workflows/deploy.yml` (GitHub Actions → Pages)

### 1. Repositorio en GitHub

1. Sube este proyecto a un repositorio de GitHub.
2. En **Settings → Pages**, elige **Source: GitHub Actions**.
3. En **Custom domain**, escribe `rutaygaraje.es` y guarda.
4. Activa **Enforce HTTPS** cuando GitHub emita el certificado.

El workflow se dispara en cada push a `main` y también a mano (`workflow_dispatch`).

### 2. DNS en Cloudflare (solo DNS, sin proxy)

En Cloudflare, todos estos registros deben estar en **DNS only** (nube gris). El proxy naranja interfiere con la verificación y el certificado de GitHub Pages.

**Apex `rutaygaraje.es`:**

| Tipo | Nombre | Valor |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

**Opcional `www`:**

| Tipo | Nombre | Valor |
| --- | --- | --- |
| CNAME | `www` | `<usuario>.github.io` |

Sustituye `<usuario>` por tu usuario u organización de GitHub. En GitHub Pages puedes añadir también `www.rutaygaraje.es` y redirigir al apex.

No uses un CNAME en el apex. No dejes registros A/AAAA antiguos que apunten a otro hosting.

### 3. Comprobar

```bash
dig rutaygaraje.es +short A
dig rutaygaraje.es +short AAAA
```

Cuando el DNS propague, `https://rutaygaraje.es` debe servir esta web.

## Estructura

- `/` portada editorial
- `/seguridad-dgt/`, `/mantenimiento-diy/`, `/coche-electrico/`, `/camper-viaje/`, `/organizacion-maletero/`
- Cinco guías pilar bajo esas rutas
- `/herramientas/selector-arrancador/` y `/herramientas/checklist-itv-viaje/`
- `/aviso-legal/`, `/privacidad/`, `/politica-afiliados/`, `/como-analizamos/`

## Aviso legal del titular

El aviso legal deja un hueco para los datos LSSI (nombre, NIF, domicilio). Complétalos antes de publicar en producción.
