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
| Stack | HTML, CSS y JavaScript con modulos nativos. Sin dependencias ni compilacion. Tipografia Montserrat incluida en `public/assets/fonts/`. Formulario de contacto con Web3Forms |
| Hosting | Worker de Cloudflare con archivos estaticos (`wrangler.jsonc` publica `public/`), conectado al repo con Workers Builds: rama de produccion `main` (y rama por defecto en GitHub), sin comando de compilacion, despliegue `npx wrangler deploy`. Pages ya no aparece para proyectos nuevos en el panel (2026-12-02) |
| Dominio | `todoenvios.co`: registrador Hostinger, DNS en Cloudflare |
| Origen del codigo | El estudio de diseno, en `TodoEnviosLandingPage-Dic-2026.zip` (huella en el primer commit de contenido) |
| Regimen | **Trabajo normal**: se edita y se publica (decision del usuario, 2026-12-02) |

## Que se publica

- Solo `public/`. `docs/` queda en el repo y no se publica.
- **Los documentos legales se publican como version preliminar, en revision** (decision del usuario del 2026-12-02:
  el abogado autorizo usar los borradores mientras los revisa, porque la pagina es para presentar a las
  transportadoras). Llevan los datos de la sociedad y "Por definir" donde falta una decision. Cuando llegue la version
  definitiva se reemplaza el texto y se quita el aviso de revision.
- **Datos personales**: solo los recoge el formulario de contacto, con la casilla de autorizacion enlazada a la
  politica. Lo recibe Web3Forms (servidores en Estados Unidos), que lo reenvia a contacto@todoenvios.co; la politica
  lo nombra como encargado. Un recolector nuevo (analitica con cookies, otro formulario) lo decide el usuario y entra
  primero en la politica.
- **Terceros decididos**: Cloudflare (alojamiento) y Web3Forms (formulario, decision del usuario del 2026-12-02).
  Nada mas sin decidirlo: ni fuentes, ni analitica, ni scripts externos.
- **Contacto**: correo, numero de WhatsApp y clave de Web3Forms en `public/js/config.js`, el unico lugar donde se
  cambian. El numero es provisional, el del CEO, que acepto publicarlo; se cambia por el oficial cuando llegue.
  **WhatsApp en pausa** (`whatsappEnabled: false`, decision del usuario del 2026-12-02) mientras se configura
  WhatsApp Business: no se ven el boton flotante ni el canal de la seccion; el numero sigue como telefono en los
  legales. Al pasarlo a `true` vuelven los dos.
- **Pendiente de la pagina**: el boton "Iniciar sesion", que vuelve cuando exista la plataforma.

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
