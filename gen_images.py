"""Generate cohesive, on-brand construction imagery for New Path Construction.
Procedural architectural compositions with ember/ink duotone treatment.
"""
from PIL import Image, ImageDraw, ImageFilter
import random, math, os

INK = (12, 12, 13)
INK2 = (20, 20, 22)
EMBER = (200, 97, 45)
EMBER_HI = (224, 118, 47)
BONE = (244, 241, 234)
STEEL = (107, 112, 121)

OUT = "public/img"
os.makedirs(OUT, exist_ok=True)


def grad(w, h, top, bot):
    img = Image.new("RGB", (w, h))
    px = img.load()
    for y in range(h):
        t = y / h
        px_row = tuple(int(top[i] + (bot[i] - top[i]) * t) for i in range(3))
        for x in range(w):
            px[x, y] = px_row
    return img


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def add_noise(img, amt=10):
    px = img.load()
    w, h = img.size
    for _ in range((w * h) // 6):
        x, y = random.randint(0, w - 1), random.randint(0, h - 1)
        r, g, b = px[x, y]
        n = random.randint(-amt, amt)
        px[x, y] = (max(0, min(255, r + n)), max(0, min(255, g + n)), max(0, min(255, b + n)))
    return img


def vignette(img, strength=0.55):
    w, h = img.size
    mask = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(mask)
    d.ellipse([-w * 0.25, -h * 0.25, w * 1.25, h * 1.25], fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(min(w, h) // 5))
    dark = Image.new("RGB", (w, h), INK)
    return Image.composite(img, Image.blend(img, dark, strength), mask)


# ---- 1. HERO: layered city skyline silhouettes at dusk ----
def hero(w=2400, h=1400):
    img = grad(w, h, (28, 22, 20), INK)
    d = ImageDraw.Draw(img, "RGBA")
    # warm sun glow
    glow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    cx, cy = int(w * 0.62), int(h * 0.52)
    for r in range(420, 0, -8):
        a = int(70 * (1 - r / 420))
        gd.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(*EMBER_HI, a))
    glow = glow.filter(ImageFilter.GaussianBlur(60))
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
    d = ImageDraw.Draw(img, "RGBA")
    # building layers, far -> near
    layers = [
        (0.92, lerp(INK, EMBER, 0.18), 0.30),
        (0.80, lerp(INK, EMBER, 0.10), 0.55),
        (0.66, INK2, 0.85),
    ]
    random.seed(7)
    for base_y_f, col, _z in layers:
        base_y = int(h * base_y_f)
        x = -40
        while x < w + 40:
            bw = random.randint(70, 220)
            bh = random.randint(int(h * 0.18), int(h * 0.5))
            top = base_y - bh
            d.rectangle([x, top, x + bw, h], fill=col)
            # crane on a few tall buildings
            if bh > h * 0.4 and random.random() < 0.3:
                cxx = x + bw // 2
                d.line([cxx, top, cxx, top - 90], fill=lerp(col, EMBER, 0.5), width=4)
                d.line([cxx - 110, top - 90, cxx + 60, top - 90],
                       fill=lerp(col, EMBER, 0.5), width=4)
            x += bw + random.randint(2, 14)
    # window lights on nearest layer
    near_base = int(h * 0.66)
    for _ in range(260):
        wx = random.randint(0, w)
        wy = random.randint(near_base - int(h * 0.5), h)
        if random.random() < 0.6:
            d.rectangle([wx, wy, wx + 6, wy + 9], fill=(*EMBER_HI, 150))
    img = vignette(add_noise(img, 8), 0.4)
    img.save(f"{OUT}/hero.jpg", quality=88)


# ---- generic architectural texture tile ----
def arch_tile(name, seed, mode, w=1600, h=1100):
    random.seed(seed)
    img = grad(w, h, INK2, INK)
    d = ImageDraw.Draw(img, "RGBA")
    if mode == "frame":  # steel framework
        sp = 130
        for x in range(0, w + sp, sp):
            d.line([x, 0, x + 220, h], fill=(*lerp(INK, STEEL, 0.5), 200), width=7)
            d.line([x, 0, x - 220, h], fill=(*lerp(INK, STEEL, 0.35), 160), width=5)
        for y in range(0, h + sp, sp):
            d.line([0, y, w, y - 90], fill=(*lerp(INK, STEEL, 0.4), 150), width=6)
        # ember accent beam
        d.line([0, h * 0.3, w, h * 0.62], fill=(*EMBER, 230), width=10)
    elif mode == "facade":  # glass tower facade
        cols = 9
        cw = w // cols
        for c in range(cols):
            shade = 0.12 + (c % 3) * 0.16
            d.rectangle([c * cw, 0, c * cw + cw - 8, h], fill=lerp(INK2, STEEL, shade))
            for r in range(0, h, 70):
                if random.random() < 0.22:
                    d.rectangle([c * cw + 6, r + 6, c * cw + cw - 14, r + 56],
                                fill=(*EMBER_HI, 90))
        d.line([0, 0, w, 0], fill=(*EMBER, 255), width=8)
    elif mode == "blueprint":  # blueprint plan
        for x in range(0, w, 48):
            d.line([x, 0, x, h], fill=(*lerp(INK, EMBER, 0.22), 90), width=1)
        for y in range(0, h, 48):
            d.line([0, y, w, y], fill=(*lerp(INK, EMBER, 0.22), 90), width=1)
        d.rectangle([w * 0.18, h * 0.2, w * 0.7, h * 0.78],
                    outline=(*EMBER, 230), width=4)
        d.rectangle([w * 0.3, h * 0.34, w * 0.55, h * 0.6],
                    outline=(*BONE, 160), width=2)
        d.line([w * 0.18, h * 0.5, w * 0.7, h * 0.5], fill=(*EMBER, 120), width=2)
    elif mode == "crane":  # crane against sky
        img = grad(w, h, lerp(INK, EMBER, 0.16), INK)
        d = ImageDraw.Draw(img, "RGBA")
        mx = int(w * 0.34)
        d.rectangle([mx - 14, h * 0.12, mx + 14, h], fill=INK2)
        d.line([mx, h * 0.12, w * 0.92, h * 0.2], fill=lerp(INK, STEEL, 0.6), width=14)
        d.line([mx, h * 0.12, w * 0.08, h * 0.08], fill=lerp(INK, STEEL, 0.6), width=10)
        for t in range(8):
            xx = mx + (w * 0.92 - mx) * t / 8
            d.line([mx, h * 0.12, xx, h * 0.2 * (t / 8) + h * 0.12 * (1 - t / 8)],
                   fill=(*STEEL, 120), width=2)
        d.line([w * 0.78, h * 0.18, w * 0.78, h * 0.62], fill=lerp(INK, STEEL, 0.5), width=4)
        d.rectangle([w * 0.74, h * 0.62, w * 0.82, h * 0.72], fill=EMBER)
    elif mode == "concrete":  # concrete / poured texture
        img = grad(w, h, lerp(INK2, STEEL, 0.18), INK)
        d = ImageDraw.Draw(img, "RGBA")
        for _ in range(60):
            x, y = random.randint(0, w), random.randint(0, h)
            rr = random.randint(40, 200)
            d.ellipse([x, y, x + rr, y + rr],
                      fill=(*lerp(INK2, STEEL, random.uniform(0, 0.25)), 60))
        for _ in range(14):
            y = random.randint(0, h)
            d.line([0, y, w, y + random.randint(-40, 40)],
                   fill=(*lerp(INK, EMBER, 0.3), 50), width=2)
    elif mode == "interior":  # interior buildout
        img = grad(w, h, INK2, INK)
        d = ImageDraw.Draw(img, "RGBA")
        # perspective floor lines
        vx, vy = w // 2, int(h * 0.42)
        for a in range(-6, 7):
            d.line([vx + a * 90, h, vx + a * 14, vy], fill=(*lerp(INK, STEEL, 0.4), 120), width=3)
        for r in range(1, 7):
            yy = vy + (h - vy) * (r / 7) ** 1.6
            d.line([0, yy, w, yy], fill=(*lerp(INK, STEEL, 0.3), 100), width=2)
        d.rectangle([w * 0.62, vy * 0.5, w * 0.86, vy + 60], outline=(*EMBER, 200), width=4)
    elif mode == "aerial":  # aerial development plot
        img = grad(w, h, INK, INK2)
        d = ImageDraw.Draw(img, "RGBA")
        random.seed(seed + 1)
        for _ in range(22):
            x, y = random.randint(0, w), random.randint(0, h)
            bw, bh = random.randint(80, 260), random.randint(80, 220)
            d.rectangle([x, y, x + bw, y + bh],
                        fill=lerp(INK2, STEEL, random.uniform(0.05, 0.3)))
            if random.random() < 0.35:
                d.rectangle([x, y, x + bw, y + bh], outline=(*EMBER, 140), width=3)
        for x in range(0, w, 220):
            d.line([x, 0, x, h], fill=(*lerp(INK, EMBER, 0.18), 120), width=8)
    img = vignette(add_noise(img, 7), 0.5)
    img.save(f"{OUT}/{name}.jpg", quality=87)


hero()
arch_tile("frame", 11, "frame")
arch_tile("facade", 22, "facade")
arch_tile("blueprint", 33, "blueprint")
arch_tile("crane", 44, "crane")
arch_tile("concrete", 55, "concrete")
arch_tile("interior", 66, "interior")
arch_tile("aerial", 77, "aerial")
# portfolio set — reuse modes with varied seeds
for i, m in enumerate(
    ["facade", "interior", "concrete", "aerial", "frame", "facade", "interior", "aerial"]
):
    arch_tile(f"p{i+1}", 100 + i * 7, m)

print("images:", sorted(os.listdir(OUT)))
