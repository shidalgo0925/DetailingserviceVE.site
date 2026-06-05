# Detailing Services VE — Landing

Landing **HTML + Tailwind (CDN)** según briefing: premium, mobile-first, servicios por categorías, destacados, galería con modal, CTAs a WhatsApp.

## Editar datos de contacto

En `index.html`, dentro del objeto `SITE` (script al inicio del `<body>`):

- `whatsappDigits` — solo números, código país
- `instagram` / `instagramHandle`
- `phoneDisplay`, `address`, `hours`

## Activos necesarios (rutas)

| Ruta | Uso |
|------|-----|
| `assets/video/hero.mp4` | Video hero |
| `assets/img/hero-fallback.jpg` | Poster / fallback |
| `assets/img/logo.png` | Logo header/hero/footer |
| `assets/img/resultado-01.jpg` … `06.jpg` | Sección resultado + cards destacados |
| `assets/img/proceso.jpg` | Proceso + un destacado |
| `assets/img/galeria-01.jpg` … `12.jpg` | Galería |

Extensiones `.webp` funcionan si renombras las rutas en `index.html` o mantienes los mismos nombres con `.webp`.

## Vista local

**Importante:** el servidor debe ejecutarse **desde esta carpeta** (donde está `index.html`). Si arrancas `python3 -m http.server` desde `/home/ubuntu` sin más, **`/` puede dar 404** porque no había `index.html` en el home; ahora hay uno que redirige a `DetailingServicesVE/`.

Forma segura:

```bash
cd /home/ubuntu/DetailingServicesVE
chmod +x serve.sh
./serve.sh 8069
```

O:

```bash
cd /home/ubuntu/DetailingServicesVE && python3 -m http.server 8069 --bind 127.0.0.1
```

Abre `http://127.0.0.1:8069/` (o `http://localhost:8069/` con túnel).

### Si ves «404 File not found»

1. Comprueba la carpeta: `pwd` debe terminar en `DetailingServicesVE`.
2. Comprueba el archivo: `test -f index.html && echo OK`.
3. No mezcles rutas: si el servidor está en `DetailingServicesVE`, la URL es **`http://IP:8069/`** (no `/DetailingServicesVE/` otra vez).

Más detalles: `INSTRUCCIONES_SUBIR_ACTIVOS.md`
