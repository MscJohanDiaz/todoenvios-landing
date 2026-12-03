"""Imagen para compartir el enlace (Open Graph) de todoenvios.co, 1200x630.

Uso, desde la raiz del repo (requiere Pillow):
    python herramientas/vista_previa.py public public/assets/images/compartir-todoenvios-v2.jpg
Si cambia la imagen, conviene un nombre nuevo (v3...) y actualizar og:image en public/index.html: WhatsApp y
otras redes guardan la imagen vieja en cache.
Se dibuja al doble de tamano y se reduce al final para suavizar texto y curvas.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

public = Path(sys.argv[1])
salida = Path(sys.argv[2])

S = 2                      # escala de trabajo
W, H = 1200 * S, 630 * S
AZUL = (4, 37, 89)
TURQUESA = (23, 169, 199)
AMARILLO = (244, 197, 66)
NIEBLA = (243, 246, 248)
BLANCO = (255, 255, 255)

FUENTE = str(public / "assets/fonts/montserrat-variable.ttf")


def fuente(tamano, peso):
    f = ImageFont.truetype(FUENTE, tamano * S)
    f.set_variation_by_axes([peso])
    return f


# ---------------------------------------------------------------- fondo
lienzo = Image.new("RGB", (W, H), AZUL)
# Degradado suave hacia un azul un poco mas claro abajo a la izquierda.
degradado = Image.linear_gradient("L").rotate(-35, expand=True).resize((W, H))
claro = Image.new("RGB", (W, H), (10, 52, 120))
lienzo = Image.composite(claro, lienzo, degradado.point(lambda v: int(v * 0.55)))

# ---------------------------------------------------------------- foto a la derecha, fundida con el fondo
foto = Image.open(public / "assets/images/envios-paquetes-telefono-1254.webp").convert("RGB")
lado = H                                   # cuadrada, a toda la altura
foto = foto.resize((lado, lado), Image.LANCZOS)
x_foto = W - lado
mascara = Image.new("L", (lado, lado), 255)
ancho_fundido = int(lado * 0.5)
dm = ImageDraw.Draw(mascara)
for i in range(ancho_fundido):
    dm.line([(i, 0), (i, lado)], fill=int(255 * (i / ancho_fundido) ** 1.6))
lienzo.paste(foto, (x_foto, 0), mascara)

# ---------------------------------------------------------------- rutas (motivo de la marca)
capa = Image.new("RGBA", (W, H), (0, 0, 0, 0))
dc = ImageDraw.Draw(capa)


def bezier(p0, p1, p2, p3, n=120):
    pts = []
    for k in range(n + 1):
        t = k / n
        a = (1 - t) ** 3
        b = 3 * (1 - t) ** 2 * t
        c = 3 * (1 - t) * t ** 2
        d = t ** 3
        pts.append((a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]))
    return pts


META = (708, 552)
rutas = [
    (((-40, 612), (240, 640), (420, 560), META), TURQUESA, 120),
    (((-40, 645), (300, 660), (480, 600), META), AMARILLO, 110),
    (((-40, 585), (200, 600), (430, 520), META), TURQUESA, 70),
]
for (p0, p1, p2, p3), color, alfa in rutas:
    pts = [(x * S, y * S) for x, y in bezier(p0, p1, p2, p3)]
    dc.line(pts, fill=color + (alfa,), width=3 * S, joint="curve")
r = 7 * S
mx, my = META[0] * S, META[1] * S
dc.ellipse((mx - r, my - r, mx + r, my + r), fill=AMARILLO + (255,))
lienzo = Image.alpha_composite(lienzo.convert("RGBA"), capa)

# ---------------------------------------------------------------- textos
d = ImageDraw.Draw(lienzo)
x0 = 72 * S

# Logo para fondo oscuro, recortado a su contenido.
logo = Image.open(public / "assets/logos/todoenvios-fondo-oscuro.png").convert("RGBA")
logo = logo.crop(logo.getchannel("A").getbbox())
ancho_logo = 330 * S
logo = logo.resize((ancho_logo, int(logo.height * ancho_logo / logo.width)), Image.LANCZOS)
lienzo.alpha_composite(logo, (x0, 64 * S))
y = 64 * S + logo.height + 44 * S

f_titulo = fuente(68, 800)
d.text((x0, y), "Muchas rutas.", font=f_titulo, fill=BLANCO)
y += 80 * S
d.text((x0, y), "Un solo lugar.", font=f_titulo, fill=TURQUESA)
y += 80 * S + 18 * S
# Subrayado amarillo corto, como el de la portada.
d.rounded_rectangle((x0, y, x0 + 64 * S, y + 6 * S), radius=3 * S, fill=AMARILLO)
y += 30 * S

f_texto = fuente(26, 500)
for linea in ("Cotiza, compara y gestiona", "tus envíos nacionales en Colombia."):
    d.text((x0, y), linea, font=f_texto, fill=NIEBLA)
    y += 38 * S
y += 26 * S

# Beneficios de la portada, como pastillas.
f_pastilla = fuente(18, 800)
pastillas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
dp = ImageDraw.Draw(pastillas)
x = x0
for texto in ("COMPARA", "ELIGE", "ENVÍA", "GESTIONA"):
    ancho = dp.textlength(texto, font=f_pastilla) + 50 * S
    alto = 42 * S
    dp.rounded_rectangle((x, y, x + ancho, y + alto), radius=alto // 2,
                         fill=(255, 255, 255, 22), outline=TURQUESA + (190,), width=2 * S)
    cx, cy, r = x + 21 * S, y + alto // 2, 5 * S
    dp.ellipse((cx - r, cy - r, cx + r, cy + r), fill=AMARILLO + (255,))
    dp.text((x + 34 * S, y + alto // 2), texto, font=f_pastilla, fill=BLANCO + (255,), anchor="lm")
    x += ancho + 10 * S
lienzo.alpha_composite(pastillas)
d = ImageDraw.Draw(lienzo)

# Direccion de la pagina, abajo a la izquierda.
f_url = fuente(24, 800)
d.text((x0, H - 62 * S), "todoenvios.co", font=f_url, fill=AMARILLO, anchor="lm")

# ---------------------------------------------------------------- salida
final = lienzo.convert("RGB").resize((1200, 630), Image.LANCZOS)
final.save(salida, "JPEG", quality=88, optimize=True, progressive=True)
print(f"{salida.name}: {salida.stat().st_size // 1024} KB")
