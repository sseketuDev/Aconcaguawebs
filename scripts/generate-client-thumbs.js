const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const clientsPath = path.join(__dirname, '..', 'clients', 'clients.json');
  if (!fs.existsSync(clientsPath)) {
    console.error('clients/clients.json not found. Please create it with client entries.');
    process.exit(1);
  }

  const clients = JSON.parse(fs.readFileSync(clientsPath, 'utf8'));
  const outDir = path.join(__dirname, '..', 'clients');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });

  console.log(`Generating screenshots for ${clients.length} clients...`);
  for (const c of clients) {
    const filename = path.basename(c.img);
    const outPath = path.join(outDir, filename);
    try {
      const page = await context.newPage();
      page.setDefaultNavigationTimeout(30000);
      console.log(` → Capturando ${c.url} → ${filename}`);
      await page.goto(c.url, { waitUntil: 'networkidle' });
      // Espera adicional para que cargue publicidad o scripts
      await page.waitForTimeout(1000);
      // Tomar captura de la vista (no fullPage para miniatura consistente)
      await page.screenshot({ path: outPath, type: 'jpeg', quality: 80, clip: { x: 0, y: 0, width: 1200, height: 700 } });
      await page.close();
    } catch (err) {
      console.error(`   ! Error capturando ${c.url}:`, err.message);
      // Si falla, crea un placeholder simple (texto)
      const placeholder = path.join(outDir, filename);
      fs.writeFileSync(placeholder, '');
    }
  }

  await browser.close();
  console.log('Proceso finalizado. Revisa la carpeta clients/ para las miniaturas.');
})();
