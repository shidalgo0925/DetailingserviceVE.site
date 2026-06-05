#!/bin/sh
# Sirve el landing SIEMPRE desde esta carpeta (evita 404 por directorio equivocado)
cd "$(dirname "$0")" || exit 1
PORT="${1:-8069}"
echo "Abre en el navegador: http://127.0.0.1:${PORT}/"
echo "Carpeta: $(pwd)"
exec python3 -m http.server "$PORT" --bind 0.0.0.0
