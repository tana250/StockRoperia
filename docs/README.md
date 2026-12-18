# CuartelApp - Presentación

Frontend estático de demostración (sin backend). Muestra el flujo del sistema y explica para qué sirve cada botón.

## Uso local

```bash
npm install
npm run dev
```

## Build para deploy (GitHub Pages / estático)

```bash
npm run build
```

Publicar el contenido de `dist/`.

Notas:
- No realiza cargas ni se conecta a la API.
- Los datos son de ejemplo (mock) en `src/services/api.js`.
- Las explicaciones de botones están en `src/components/Explain.jsx` (`HELP`).
