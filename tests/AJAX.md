# Catálogo Ajax (3 de diciembre de 2026)

- Fuentes: [soporte de dispositivos](https://ajax.systems/es/support/devices/), [catálogo de productos](https://ajax.systems/es/products/) e [índice oficial del sitio](https://ajax.systems/es/pages-sitemap.xml). Las referencias se deduplicaron por el código de modelo publicado por Ajax, no por el URL del manual.
- El inventario incluye 270 referencias distintas: 264 de soporte y los 6 kits adicionales del catálogo comercial. Tres referencias conservan el identificador de su ficha previa. Cada variante conserva su referencia buscable, aunque comparta manual con otra.
- Los manuales nuevos son enlaces en línea. Los kits muestran los enlaces de sus componentes; no se presentan como manuales conjuntos. No se incorporaron copias de documentos de terceros al repositorio público.
- Los tres PDF Ajax ya presentes mantienen su ruta y el botón Offline.
- Validación del inventario: `node tests/ajax-catalog.cjs`. Las pruebas de navegador y worker cubren los enlaces externos y la caché local.
