# TodoEnvios - Landing

Pagina de presentacion de TodoEnvios, publicada en `https://todoenvios.co`. TodoEnvios es una plataforma para
Colombia que reune a varias transportadoras: el usuario cotiza, compara y contrata su envio. La plataforma todavia no
existe; esta landing la presenta.

**El conocimiento del proyecto vive en su KB**, no aqui: `C:\1. Repos\TodoEnvios\todoenvios-noesia-kb` (proyecto
NOESIA `todoenvios`, modalidad B.2). Las decisiones de esta landing estan en su `pendientes/tareas-activas.md`, fila
TE5, y en `bitacora/inventario/stack-tecnologico.md`. Las sesiones de trabajo se abren desde la KB.

## Ficha del repo

| Campo | Valor |
|-------|-------|
| Ruta | `C:\1. Repos\TodoEnvios\todoenvios-landing` |
| Remoto | `github.com/MscJohanDiaz/todoenvios-landing` (privado) |
| Stack | HTML, CSS y JavaScript con modulos nativos. Sin dependencias ni compilacion. Tipografia Montserrat incluida en `public/assets/fonts/` |
| Hosting | Cloudflare Pages: rama `main`, sin comando de compilacion, carpeta de salida `public` |
| Dominio | `todoenvios.co`: registrador Hostinger, DNS en Cloudflare |
| Origen del codigo | El estudio de diseno, en `TodoEnviosLandingPage-Dic-2026.zip` (huella en el primer commit de contenido) |
| Regimen | **Trabajo normal**: se edita y se publica (decision del usuario, 2026-12-02) |

## Que se publica

- Solo `public/`. `borradores-legales/` y `docs/` quedan en el repo y no se publican.
- **Los documentos legales no se publican** hasta que el abogado los apruebe (pregunta AB22 de la KB). Los pasos para
  publicarlos estan en `borradores-legales/README.md`.
- **La pagina no recoge datos personales**: el cotizador es una demostracion y el formulario de contacto no esta
  conectado. Antes de recoger datos (formulario, analitica con cookies, chat) tiene que estar publicada la politica de
  datos, y lo decide el usuario.
- **Nada de terceros sin decidirlo**: ni fuentes, ni analitica, ni scripts externos. Hoy la pagina no carga nada de
  fuera.
- **Pendientes de la pagina**: el canal de contacto (WhatsApp o correo de la empresa) y el boton "Iniciar sesion",
  que vuelve cuando exista la plataforma.

## Marca

Regla de escritura de la KB (TE9): en el texto **TodoEnvíos**, con T y E mayusculas y tilde; en mayusculas sostenidas
**TODOENVÍOS**; la sociedad, **TODOENVIOS SAS**, solo en lo legal; en dominio, correos y nombres de archivo
**todoenvios**. Nunca "Todo Envíos" separado ni "Multienvios". El logo dice "Todoenvios": si sigue la regla o queda
como pieza grafica lo dice el estudio (pregunta abierta en TE9). Colores y tipografia: `docs/brand-foundation.md`.

## Git

- Nada entra a `main` sin rama + PR. La unica excepcion es el commit raiz vacio.
- Ramas: `<tipo>/<nombre>` sobre `main`. Una rama que parte de una ref remota se crea con `--no-track`.
- 1 commit = 1 unidad de cambio validada.
- El asistente NO ejecuta `git push` ni abre PRs: los prepara y los entrega.

## Idioma

Espanol. Sin emojis salvo solicitud explicita.
