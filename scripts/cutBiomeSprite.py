#!/usr/bin/env python3
"""
Pure-PIL chroma-key cutout + magenta de-spill + base-grounded shadow
for isometric 2.5D/3D biome sprites generated on solid #FF00FF backgrounds.
"""
import os
import sys
from collections import deque
from PIL import Image, ImageFilter


def remove_magenta_bg(img: Image.Image) -> Image.Image:
    rgba = img.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()

    visited = [[False] * w for _ in range(h)]
    is_cand = [[False] * w for _ in range(h)]

    for y in range(h):
        for x in range(w):
            r, g, b, _ = px[x, y]
            rb = 0.5 * (r + b)
            if (rb - g) > 52 and r > 120 and b > 120:
                is_cand[y][x] = True

    q = deque()
    for x in range(w):
        if is_cand[0][x]:
            visited[0][x] = True
            q.append((0, x))
        if is_cand[h - 1][x] and not visited[h - 1][x]:
            visited[h - 1][x] = True
            q.append((h - 1, x))
    for y in range(h):
        if is_cand[y][0] and not visited[y][0]:
            visited[y][0] = True
            q.append((y, 0))
        if is_cand[y][w - 1] and not visited[y][w - 1]:
            visited[y][w - 1] = True
            q.append((y, w - 1))

    while q:
        cy, cx = q.popleft()
        if cy > 0 and not visited[cy - 1][cx] and is_cand[cy - 1][cx]:
            visited[cy - 1][cx] = True
            q.append((cy - 1, cx))
        if cy + 1 < h and not visited[cy + 1][cx] and is_cand[cy + 1][cx]:
            visited[cy + 1][cx] = True
            q.append((cy + 1, cx))
        if cx > 0 and not visited[cy][cx - 1] and is_cand[cy][cx - 1]:
            visited[cy][cx - 1] = True
            q.append((cy, cx - 1))
        if cx + 1 < w and not visited[cy][cx + 1] and is_cand[cy][cx + 1]:
            visited[cy][cx + 1] = True
            q.append((cy, cx + 1))

    ext_mask = Image.new("L", (w, h), 0)
    em_px = ext_mask.load()
    for y in range(h):
        for x in range(w):
            if visited[y][x]:
                em_px[x, y] = 255

    near_ext = ext_mask.filter(ImageFilter.MaxFilter(5)).load()

    for y in range(h):
        for x in range(w):
            r, g, b, _ = px[x, y]
            if visited[y][x]:
                px[x, y] = (0, 0, 0, 0)
                continue

            rb = 0.5 * (r + b)
            mag = rb - g
            if mag > 105 and r > 160 and b > 160:
                px[x, y] = (0, 0, 0, 0)
                continue

            if near_ext[x, y] > 0:
                alpha_scale = max(0.0, min(1.0, 1.0 - max(0.0, mag - 5.0) / 60.0 * 0.96))
                new_a = round(255 * alpha_scale)
                if rb > g + 6:
                    cap = g + 4
                    r = min(r, cap)
                    b = min(b, cap)
                px[x, y] = (r, g, b, new_a)

    return rgba


def cut_and_save_webp(src_path: str, out_path: str, max_dim: int = 512) -> None:
    src = Image.open(src_path)
    cut = remove_magenta_bg(src)

    bbox = cut.getbbox()
    if bbox:
        cut = cut.crop(bbox)

    w, h = cut.size
    scale = min((max_dim - 24) / max(1, w), (max_dim - 34) / max(1, h))
    nw, nh = max(1, round(w * scale)), max(1, round(h * scale))
    resized = cut.resize((nw, nh), Image.Resampling.LANCZOS)

    canvas = Image.new("RGBA", (max_dim, max_dim), (0, 0, 0, 0))
    px = (max_dim - nw) // 2
    py = (max_dim - nh) // 2 - 4

    # Base-only contact shadow (bottom half fades in cleanly so roofs/towers stay crisp!)
    a_band = resized.split()[3]
    a_px = a_band.load()
    sh_alpha = Image.new("L", (nw, nh), 0)
    sh_px = sh_alpha.load()
    cutoff_y = round(nh * 0.52)
    for yy in range(cutoff_y, nh):
        t = (yy - cutoff_y) / max(1, nh - cutoff_y)
        weight = min(1.0, t * 1.45) * 0.28
        for xx in range(nw):
            if a_px[xx, yy] > 0:
                sh_px[xx, yy] = round(a_px[xx, yy] * weight)

    shadow = Image.new("RGBA", (nw, nh), (6, 9, 14, 0))
    shadow.putalpha(sh_alpha)
    shadow_canvas = Image.new("RGBA", (max_dim, max_dim), (0, 0, 0, 0))
    shadow_canvas.paste(shadow, (px, py + 11))
    shadow_canvas = shadow_canvas.filter(ImageFilter.GaussianBlur(radius=8))

    canvas = Image.alpha_composite(shadow_canvas, canvas)
    canvas.paste(resized, (px, py), resized)

    final_box = canvas.getbbox()
    if final_box:
        x0 = max(0, final_box[0] - 6)
        y0 = max(0, final_box[1] - 6)
        x1 = min(max_dim, final_box[2] + 6)
        y1 = min(max_dim, final_box[3] + 6)
        canvas = canvas.crop((x0, y0, x1, y1))

    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    canvas.save(out_path, "WEBP", quality=90, method=6)
    kb = os.path.getsize(out_path) / 1024.0
    print(f"Saved {out_path} ({canvas.size[0]}x{canvas.size[1]}, {kb:.1f} KB)")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: cutBiomeSprite.py <input> <output.webp> [max_dim]")
        sys.exit(1)
    max_d = int(sys.argv[3]) if len(sys.argv) > 3 else 512
    cut_and_save_webp(sys.argv[1], sys.argv[2], max_d)
