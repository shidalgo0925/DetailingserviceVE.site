# Cómo subir imágenes y videos para el landing Detailing Services VE

Úsalo tú o pégalo al programador / Cursor.

---

## 1. Dónde colocar los archivos

En tu máquina o en el servidor, crea esta estructura (o súbela tal cual al workspace):

```
DetailingServicesVE/
├── assets/
│   ├── video/
│   │   └── hero.mp4          ← video principal del Hero (obligatorio para el diseño)
│   ├── img/
│   │   ├── hero-fallback.jpg ← si el video tarda o falla (misma escena, buena calidad)
│   │   ├── logo.png          ← logo sobre fondo oscuro (fondo transparente si aplica)
│   │   ├── resultado-01.jpg … resultado-06.jpg   ← sección “resultado / impacto”
│   │   ├── proceso.jpg       ← técnico con pulidora (proceso)
│   │   ├── destacados/       ← opcional: una imagen por servicio destacado
│   │   └── galeria-01.jpg … galeria-12.jpg        ← galería (mezcla vertical/horizontal)
│   └── favicon.ico           ← opcional (o .png 32×32)
```

Puedes usar **`.webp`** en lugar de `.jpg` si ya exportas en ese formato (mejor peso).

---

## 2. Cómo “subírmelos” en Cursor

Elige **una** de estas formas:

| Forma | Qué hacer |
|--------|-----------|
| **A. Carpeta en el workspace** | Copia `assets/` dentro de `/home/ubuntu/DetailingServicesVE/` (o la ruta de tu proyecto abierto en Cursor). Así los leo directamente. |
| **B. Adjuntar en el chat** | Arrastra las carpetas o archivos al mensaje. Útil para pocos archivos. |
| **C. ZIP** | Comprime `assets/` en un `.zip`, súbelo al proyecto y descomprime en la raíz del landing. |

En el siguiente mensaje puedes decir: *“Los activos están en `DetailingServicesVE/assets/`”* o *“Adjunto el zip”*.

---

## 3. Requisitos técnicos (para que cargue rápido)

### Video Hero (`assets/video/hero.mp4`)

- **Duración:** 6–20 s en loop, o un corte que se repita bien.
- **Peso:** ideal **≤ 8 MB** (si pesa más, comprimir con HandBrake, FFmpeg o similar).
- **Codec:** H.264 (`.mp4`), **1080p o 720p** según calidad/peso.
- **Audio:** no hace falta (el `<video>` irá `muted`).

### Imágenes

- **Formato:** JPG, PNG o WebP.
- **Hero fallback:** horizontal o vertical alta calidad; mínimo ~1200 px en el lado largo.
- **Galería / resultado:** las más nítidas posibles; evita JPEG muy comprimidos.
- **Nombres:** sin espacios ni tildes (usa `galeria-01`, no `foto 1 copia`).

---

## 4. Datos de contacto (para el footer y botones)

Pásame en texto en el mismo mensaje (o un `datos.txt`):

- **WhatsApp:** número completo con código de país, solo dígitos (ej. `50761234567`).
- **Instagram:** URL completa o `@usuario`.
- **Teléfono** (si es distinto de WhatsApp).
- **Dirección / ciudad** (si quieres mostrarlas).
- **Horario** (texto corto).

Sin esto el landing llevará placeholders.

---

## 5. Lista de servicios (opcional)

Si ya tienes la lista final en Excel/Notion, puedes pegar un **CSV** o **Markdown** en `assets/servicios.md` con columnas: categoría, nombre, descripción corta, etiquetas (premium, interior, etc.). Si no, usamos la lista del briefing tal cual.

---

## 6. Checklist rápido antes de pedir el desarrollo

- [ ] `hero.mp4` + `hero-fallback`
- [ ] `logo` (si existe)
- [ ] 4–6 fotos “resultado / brillo”
- [ ] 1 foto proceso (pulidora)
- [ ] 8–12 fotos galería variadas
- [ ] WhatsApp + Instagram
- [ ] (Opcional) favicon

---

## 7. Mensaje listo para copiar al asistente

Cuando tengas todo:

> Los activos están en `DetailingServicesVE/assets/` (video en `assets/video/hero.mp4`, imágenes en `assets/img/`). WhatsApp: **+XX XXXXXXXXX**. Instagram: **https://instagram.com/...**  
> Implementa el landing según el briefing (HTML + Tailwind, mobile-first, sin precios, CTAs a WhatsApp).

---

## 8. Criterios de aceptación (resumen para el programador)

- Hero a pantalla completa con **video** + overlay oscuro + logo + 2 CTAs (WhatsApp + ancla a servicios).
- Secciones en orden: Resultado → Servicios agrupados por categoría (cards, sin precios) → Destacados → Proceso (5 pasos + imagen) → Galería masonry + modal → Diferenciales → CTA final → Footer con datos reales.
- **Mobile-first**, botón WhatsApp flotante, lazy load imágenes, video optimizado.
- SEO básico: `title`, `meta description`, `og:image` (usar una imagen fuerte de `assets/img/`).
- Estética: fondo oscuro, acento amarillo, tipografía sans moderna, animaciones discretas.

Cuando subas los archivos, escribe **“go”** o **“implementa”** y se construye el `index.html` (y assets enlazados) sobre esta base.
