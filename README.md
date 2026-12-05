# Quinta Doña Paty – Sitio web

Landing page en React + Vite para el alquiler de la quinta (eventos, días de campo y estadías).

## Uso

```bash
npm install
npm run dev      # servidor local en http://localhost:5173
npm run build    # genera la carpeta dist/ lista para publicar
npm run preview  # prueba local del build
```

## Editar contenido

- **Textos, datos y contacto:** `src/data/property.js` (WhatsApp, ubicación, espacios, opciones de alquiler, galería).
- **Imágenes:** copiar en `public/images/` con los nombres listados en `public/images/LEEME.txt`.
  Mientras falte una foto, el sitio muestra un recuadro de reemplazo con el nombre esperado.
- **Colores y tipografías:** variables al inicio de `src/index.css`.

## Publicar

`dist/` es un sitio estático: se puede subir a Netlify, Vercel, Cloudflare Pages o GitHub Pages.
