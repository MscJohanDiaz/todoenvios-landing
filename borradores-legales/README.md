# Borradores legales (no se publican)

Términos y condiciones, política de protección de datos personales y aviso de privacidad, en la versión HTML del
estudio de diseño. Son borradores: dicen "Borrador confidencial", tienen campos en blanco (razón social, NIT, domicilio,
correo y teléfono de contacto, fechas) y llevan `noindex`.

Están fuera de `public/` para que Cloudflare Pages no los publique. En la KB del proyecto, los borradores de estos
documentos son INS-006, INS-007 e INS-009, y su revisión con el abogado es la pregunta AB22.

## Para publicarlos

1. Que el abogado los apruebe y completar los campos en blanco.
2. Quitar la marca de borrador ("Borrador confidencial", la nota de revisión interna y el pie) y el `noindex`.
3. Moverlos a `public/`. Sus rutas a `css/`, `js/` y `assets/` son relativas y funcionan desde ahí.
4. Volver a poner sus enlaces en el pie de `public/index.html` (columna "Información").
