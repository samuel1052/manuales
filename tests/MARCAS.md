# Ampliación de catálogos: 3 de diciembre de 2026

Recursos oficiales de origen:

- Dahua: [catálogo España](https://www.dahuasecurity.com/es/products), [índice](https://www.dahuasecurity.com/es/sitemap.xml) y los documentos que enlaza cada ficha comprobada. Se cubren las referencias de seguridad que se pudieron verificar, no el catálogo mundial ni cada revisión histórica.
- Hikvision: manuales públicos de NVR con listas de modelos y fichas individuales del portal de documentos del fabricante. La selección no equivale al catálogo completo: no fue posible consultar el catálogo general desde este entorno.
- Risco: [catálogo España](https://riscogroup.com/es/all-products/) y la documentación pública que enlaza cada familia. Las páginas que incluyen descargas protegidas mantienen su acceso original.
- EZVIZ: [índice de manuales España](https://support.ezviz.com/es-es/user_manual).
- TP-Link: [índice de descargas España](https://www.tp-link.com/es/support/download/); se respeta la selección de revisiones de hardware de cada modelo.
- Ubiquiti: [UniFi Tech Specs](https://techspecs.ui.com/unifi), [UISP Tech Specs](https://techspecs.ui.com/uisp) y guías de instalación verificadas.

Los archivos `catalogos/*.json` del catálogo de marca contienen filas
`[id, modelo, categoría, tipo, documentos, fabricante?, etiquetas?]`. Las
actualizaciones de fichas previas se guardan por separado y solo añaden enlaces.
Ningún documento nuevo se republica como PDF; los PDF anteriores mantienen
su ruta y su botón Offline. Los nombres de las descargas distinguen un manual
directo, un selector de manuales, una página de soporte y una ficha técnica.

Validación: `node tests/marcas.cjs` (jsdom), `node tests/form.cjs`,
`node tests/ajax-catalog.cjs` y `node tests/service-worker.cjs`.
