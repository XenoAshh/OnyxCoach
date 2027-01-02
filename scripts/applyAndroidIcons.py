#!/usr/bin/env python3
"""
Generate all Android launcher mipmaps & seamless adaptive glossy black background
from public/logo.png so both local builds and GitHub Actions CI stay identical.
"""
import os
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOGO_PATH = os.path.join(ROOT, "public", "logo.png")
RES_DIR = os.path.join(ROOT, "android", "app", "src", "main", "res")

DENSITIES = {
    "mdpi": (48, 108),
    "hdpi": (72, 162),
    "xhdpi": (96, 216),
    "xxhdpi": (144, 324),
    "xxxhdpi": (192, 432),
}


def main() -> None:
    if not os.path.exists(LOGO_PATH):
        raise FileNotFoundError(f"Missing {LOGO_PATH}")

    src = Image.open(LOGO_PATH).convert("RGBA")
    # Sample top-left glossy obsidian pixel so backdrop blends seamlessly with zero box seam
    r, g, b, _ = src.getpixel((4, 4))
    bg_hex = f"#{r:02x}{g:02x}{b:02x}"

    values_dir = os.path.join(RES_DIR, "values")
    os.makedirs(values_dir, exist_ok=True)
    bg_xml = os.path.join(values_dir, "ic_launcher_background.xml")
    with open(bg_xml, "w", encoding="utf-8") as f:
        f.write(
            f'<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">{bg_hex}</color>\n</resources>\n'
        )

    for density, (icon_px, fg_px) in DENSITIES.items():
        mip_dir = os.path.join(RES_DIR, f"mipmap-{density}")
        os.makedirs(mip_dir, exist_ok=True)

        # Standard square icon
        sq = src.resize((icon_px, icon_px), Image.Resampling.LANCZOS)
        sq.save(os.path.join(mip_dir, "ic_launcher.png"), "PNG")

        # Circular round icon
        mask = Image.new("L", (icon_px, icon_px), 0)
        draw = ImageDraw.Draw(mask)
        draw.ellipse((0, 0, icon_px, icon_px), fill=255)
        rnd = Image.new("RGBA", (icon_px, icon_px), (0, 0, 0, 0))
        rnd.paste(sq, (0, 0), mask)
        rnd.save(os.path.join(mip_dir, "ic_launcher_round.png"), "PNG")

        # Adaptive foreground with feathered perimeter over exact sampled glossy obsidian color
        inner_px = round(fg_px * 0.74)
        inset = (fg_px - inner_px) // 2
        fg = Image.new("RGBA", (fg_px, fg_px), (r, g, b, 255))
        fg_art = src.resize((inner_px, inner_px), Image.Resampling.LANCZOS)

        feather = Image.new("L", (inner_px, inner_px), 0)
        fdraw = ImageDraw.Draw(feather)
        pad = max(3, inner_px // 14)
        fdraw.rounded_rectangle(
            (pad, pad, inner_px - pad, inner_px - pad),
            radius=inner_px // 5,
            fill=255,
        )
        feather = feather.filter(ImageFilter.GaussianBlur(radius=max(2, inner_px // 20)))

        fg.paste(fg_art, (inset, inset), feather)
        fg.save(os.path.join(mip_dir, "ic_launcher_foreground.png"), "PNG")

    print(f"Applied seamless glossy black ({bg_hex}) OnyxCoach Android mipmap icons across all densities.")


if __name__ == "__main__":
    main()
