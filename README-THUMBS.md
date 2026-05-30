Generar miniaturas de clientes (thumbnails)

1) Instalar dependencias:

```bash
cd c:\Users\vicen\OneDrive\Desktop\Aconcaguawebs
npm install
npx playwright install chromium
```

2) Revisar `clients/clients.json` y actualizar `url` y `img` (nombre de archivo de salida).

3) Ejecutar generación:

```bash
npm run thumbnails
```

Notas:
- El script usa Playwright (Chromium). Requiere conexión a Internet.
- Las miniaturas se guardan en `clients/` con los nombres indicados en `clients.json`.
- Si alguna captura falla, el script creará un archivo vacío como placeholder; sustituye manualmente si quieres una imagen distinta.
