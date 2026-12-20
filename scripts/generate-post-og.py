#!/usr/bin/env python3
"""
generate-post-og.py — self-healer: give every post its own 1200x630
og:image / twitter:image share card instead of the shared generic
og-posts.png (203 of 247 posts used it, so every WhatsApp/LinkedIn
share looked identical).

For each posts/<slug>.html (except index.html):
  1. Parse the title (og:title, else <title> minus site suffix) and the
     category (the hero .post-tag span, emoji stripped).
  2. Generate assets/og/posts/<slug>.png in the same visual style as
     scripts/generate_discipline_og.py (dark charcoal, faint grid,
     orange accent bar + glow, ENGINEERZ CORNER eyebrow), with the post
     title wrapped large, category under it, engineerzcorner.com footer.
  3. Point og:image and twitter:image at the new card.

Idempotent: each PNG carries a tEXt chunk with a hash of title+category;
a card is only (re)generated when missing or that hash differs, and a
post file is only rewritten when its og/twitter tags actually change.
Second run = zero changes. PNG output is deterministic (no timestamps).

Runs in CI as a self-healer (see .github/workflows/build-recent.yml);
the bot commit picks up the generated images + updated post tags.
"""
import hashlib
import html
import os
import re
import sys

from PIL import Image, ImageDraw, ImageFont, PngImagePlugin

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
POSTS_DIR = os.path.join(ROOT, "posts")
OUT_DIR = os.path.join(ROOT, "assets", "og", "posts")
BASE_URL = "https://www.engineerzcorner.com"

W, H = 1200, 630
BG = (38, 40, 42)
ORANGE = (193, 102, 43)
WHITE = (245, 245, 250)
MUTED = (140, 144, 163)
SUB = (190, 193, 209)
GRID = (46, 48, 51)

FONT_CANDIDATES = {
    "bold": [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        "/usr/share/fonts/truetype/freefont/FreeSansBold.ttf",
    ],
    "reg": [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
        "/usr/share/fonts/truetype/freefont/FreeSans.ttf",
    ],
    "mono": [
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf",
        "/usr/share/fonts/truetype/freefont/FreeMono.ttf",
    ],
}


def font(kind, size):
    for path in FONT_CANDIDATES[kind]:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    try:
        return ImageFont.load_default(size=size)  # Pillow >= 10.1
    except TypeError:
        return ImageFont.load_default()


def clean(text):
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def parse_post(path):
    with open(path, encoding="utf-8") as f:
        src = f.read()
    m = re.search(r'<meta\s+property="og:title"\s+content="([^"]*)"', src)
    if m:
        title = clean(m.group(1))
    else:
        m = re.search(r"<title>([^<]*)</title>", src)
        title = clean(m.group(1)) if m else ""
        title = re.sub(r"\s*[|·—-]\s*Engineerz CorneR\s*$", "", title, flags=re.I)
    title = re.sub(r"\s*[|·—-]\s*Engineerz CorneR\s*$", "", title, flags=re.I)

    category = "Engineering"
    m = re.search(r'class="post-tag">([^<]*)<', src)
    if m:
        # Strip leading emoji/symbols, keep the words ("⚡ Electrical · X")
        cat = clean(m.group(1))
        cat = re.sub(r"^[^\w]+", "", cat, flags=re.UNICODE).strip()
        if cat:
            category = cat
    return src, title, category


def wrap(draw, text, fnt, max_w, max_lines):
    words, lines, cur = text.split(), [], ""
    for word in words:
        trial = f"{cur} {word}".strip()
        if draw.textlength(trial, font=fnt) <= max_w or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    if len(lines) > max_lines:
        lines = lines[:max_lines]
        last = lines[-1]
        while last and draw.textlength(last + "…", font=fnt) > max_w:
            last = last.rsplit(" ", 1)[0] if " " in last else last[:-1]
        lines[-1] = last + "…"
    return lines


def build_card(out_path, title, category, digest):
    im = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(im)
    step = 40
    for x in range(0, W, step):
        draw.line([(x, 0), (x, H)], fill=GRID, width=1)
    for y in range(0, H, step):
        draw.line([(0, y), (W, y)], fill=GRID, width=1)

    # Warm glow into the top-right corner (same as discipline cards)
    glow = Image.new("RGB", (W, H), BG)
    gdraw = ImageDraw.Draw(glow)
    cx, cy, maxr, steps = W - 80, 40, 900, 40
    for i in range(steps, 0, -1):
        r = maxr * i / steps
        t = 1 - (i / steps)
        col = tuple(int(BG[c] + (ORANGE[c] - BG[c]) * 0.35 * t) for c in range(3))
        gdraw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=col)
    im = Image.blend(im, glow, 0.5)
    draw = ImageDraw.Draw(im)

    draw.rectangle([0, 0, 6, H], fill=ORANGE)

    # Eyebrow + underline
    draw.text((72, 64), "ENGINEERZ CORNER", font=font("mono", 20), fill=ORANGE)
    draw.line([(72, 108), (200, 108)], fill=ORANGE, width=2)

    # Title: largest size whose wrap fits in 4 lines
    max_w = W - 72 - 60
    size, lines = 62, []
    while size >= 34:
        fnt = font("bold", size)
        lines = wrap(draw, title, fnt, max_w, 99)
        if len(lines) <= 4:
            break
        size -= 4
    fnt = font("bold", size)
    lines = wrap(draw, title, fnt, max_w, 4)
    line_h = int(size * 1.18)
    y = 150
    for line in lines:
        draw.text((70, y), line, font=fnt, fill=WHITE)
        y += line_h

    # Category under the title
    draw.text((72, y + 22), category, font=font("reg", 28), fill=SUB)

    # Footer
    tag = "engineerzcorner.com"
    tag_font = font("mono", 18)
    tw = draw.textlength(tag, font=tag_font)
    draw.text((W - 72 - tw, H - 64), tag, font=tag_font, fill=MUTED)

    info = PngImagePlugin.PngInfo()
    info.add_text("ec-og-hash", digest)
    # Palette-quantize: flat card colours, ~40% smaller PNGs (247 cards
    # would otherwise add ~16 MB to the repo), no visible quality loss.
    im.quantize(256).save(out_path, pnginfo=info, optimize=True)


def existing_hash(path):
    try:
        with Image.open(path) as im:
            return im.text.get("ec-og-hash")
    except Exception:
        return None


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    generated = updated = skipped = 0
    for name in sorted(os.listdir(POSTS_DIR)):
        if not name.endswith(".html") or name == "index.html":
            continue
        slug = name[:-5]
        path = os.path.join(POSTS_DIR, name)
        src, title, category = parse_post(path)
        if not title:
            print(f"WARN: no title in {name}, skipping")
            skipped += 1
            continue

        digest = hashlib.sha256(f"{title}\n{category}".encode()).hexdigest()[:16]
        img_path = os.path.join(OUT_DIR, f"{slug}.png")
        if existing_hash(img_path) != digest:
            build_card(img_path, title, category, digest)
            generated += 1

        url = f"{BASE_URL}/assets/og/posts/{slug}.png"
        new_src = re.sub(
            r'(<meta\s+property="og:image"\s+content=")[^"]*(")',
            lambda m: m.group(1) + url + m.group(2), src)
        new_src = re.sub(
            r'(<meta\s+name="twitter:image"\s+content=")[^"]*(")',
            lambda m: m.group(1) + url + m.group(2), new_src)
        if new_src != src:
            with open(path, "w", encoding="utf-8") as f:
                f.write(new_src)
            updated += 1

    print(f"Post OG images: {generated} generated, {updated} post(s) retagged, "
          f"{skipped} skipped.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
