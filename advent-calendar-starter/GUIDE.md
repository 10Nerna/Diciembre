# Guía: calendario de adviento de recuerdos

## 1. Cómo funciona el proyecto original (lo que analicé)
Sitio estático, sin framework ni build: HTML + CSS + JS puro, desplegado en GitHub Pages desde la carpeta `src/`.

| Archivo original | Qué hace | En tu kit |
|---|---|---|
| `index.html` | 24 `<div class="card">` hardcodeados (puerta + imagen de carta) | Se generan por JS desde `data.js` |
| `main.css` | Diseño base: fondo rojo, banner dorado, puertas, animación `open` (rotación 3D), pop-in/out, nieve, botones azules "congelados" | **Copiado intacto** |
| `main.js` | Click en puerta → anima apertura (1.3 s) → abre overlay "highlight"; nieve; diálogo "aún no es el día" | Reescrito (misma lógica) |
| `1.css … 24.css` + `days.css` | Una animación única por día en el overlay (`#highlight-day-N`), usando capas `.ghost-0..5` / `.inner-ghost-0..3` | Igual: `days/N.css` + `days.css` |
| Fuentes | Amatic SC (títulos), Young Serif | Copiadas (licencia OFL, soportan acentos y ñ) |
| `.github/workflows/static.yml` | Deploy automático a GitHub Pages | Copiado |

Diferencias clave: el original desbloquea días poniendo el `src` de la imagen a mano; el kit desbloquea por **fecha real** (1 al 24 de diciembre de `year`), recuerda qué puertas abriste (localStorage) y no descarga las fotos de días bloqueados.

## 2. Qué NO reutilizar
- **Imágenes de cartas MTG** (Scryfall / Wizards of the Coast), SVGs de gremios (`azorius.svg`, etc.), `mana_black*.svg`, `maze.svg`: son temáticos de Magic. No están en el kit.
- **Licencia:** el repo original es GPL-3.0. Para un regalo privado no hay problema; si publicas el código públicamente, debe seguir siendo GPL-3.0 y dar crédito al autor (squirrel-bat). Los CSS de animaciones por día están en el original; si quieres portar alguno, dime cuál.

## 3. Uso rápido
1. `cd src && python3 -m http.server` → abre `http://localhost:8000/?preview=all` (desbloquea todo).
   `?day=12` simula que hoy es 12 de diciembre.
2. Edita **solo `src/data.js`**. Tipos: `photo`, `gallery`, `letter`, `video` (archivo o YouTube no listado), `spotify`. Un día puede combinar varios bloques.
3. Fotos en `src/media/photos/`, videos en `src/media/videos/`.
4. Ajusta `year`, `title`, `subtitle`, `footer`, `lockedMessage`.

## 4. Preparar tus archivos
- Fotos: JPG/WebP, máx. ~1600 px de lado y < 500 KB (convierte HEIC del iPhone a JPG).
- Videos: MP4 H.264, < 20 MB idealmente. GitHub no admite archivos > 100 MB; para videos largos sube a YouTube como **No listado** y usa `youtube:`.
- Spotify: en la app → Compartir → Copiar enlace de la canción/playlist/álbum → pégalo en `url`. (Previsualización completa requiere que ella tenga sesión en Spotify; si no, son 30 s.)
- Cartas: escribe el texto en `data.js`; `\n\n` separa párrafos.

## 5. Animaciones propias por día
Crea `src/days/N.css` y añade `@import 'days/N.css';` en `days.css`. El overlay es `#highlight-day-N` y contiene `.ghost-0…5` (vacíos, absolutos) más `.inner-ghost-0…3` dentro del contenido: igual que el original. Temas ya incluidos: `hearts`, `stars`, `snow`, `sunset`, `cozy`, `none`.

## 6. Publicar
1. Sube el proyecto a GitHub (repo), Settings → Pages → Source: **GitHub Actions**. El workflow incluido publica `src/`.
2. **Privacidad:** la URL de Pages es pública y el repo público expone tus fotos. Opciones: repo privado (Pages privado requiere plan de pago), o Netlify/Cloudflare Pages con contraseña. El sitio incluye `noindex` para buscadores, pero eso no es seguridad.
3. Paleta: el rojo/dorado navideño está en las variables de `:root` de `main.css`; cámbialas si quieres otro tono.

## 7. Checklist
- [ ] 24 entradas en `data.js`  - [ ] Probado con `?preview=all` en celular
- [ ] Spotify/YouTube cargan   - [ ] `year` correcto   - [ ] Día 24 especial
