from PIL import Image
import os

ASSETS = r"d:\nagz\nagz-new\assests"

KEEP = {
    "WhatsApp Image 2026-04-12 at 4.36.01 PM.jpeg": "nagz-hero.webp",
    "ChatGPT Image Apr 18, 2026, 11_48_26 AM.png": "nagz-training.webp",
    "WhatsApp Image 2026-04-12 at 4.34.58 PM.jpeg": "nagz-portrait.webp",
    "ChatGPT Image Apr 18, 2026, 11_28_32 AM.png": "nagz-flex.webp",
    "ChatGPT Image Apr 18, 2026, 01_06_44 PM.png": "nagz-pullup.webp",
    "WhatsApp Image 2026-04-12 at 4.35.04 PM.jpeg": "nagz-kettlebell.webp",
    "WhatsApp Image 2026-04-12 at 4.40.36 PM.jpeg": "nagz-pushup.webp",
    "WhatsApp Image 2026-04-12 at 4.35.16 PM.jpeg": "nagz-rope.webp",
}

converted = []
for src_name, dst_name in KEEP.items():
    src = os.path.join(ASSETS, src_name)
    dst = os.path.join(ASSETS, dst_name)
    if not os.path.exists(src):
        print(f"  MISSING: {src_name}")
        continue
    img = Image.open(src)
    if img.mode in ("RGBA", "P"):
        img = img.convert("RGB")
    img.save(dst, "WEBP", quality=82, method=6)
    old_kb = os.path.getsize(src) // 1024
    new_kb = os.path.getsize(dst) // 1024
    print(f"  OK {dst_name} ({old_kb}KB -> {new_kb}KB)")
    converted.append(dst_name)

keep_set = set(converted)
deleted = 0
for f in os.listdir(ASSETS):
    if f not in keep_set:
        path = os.path.join(ASSETS, f)
        os.remove(path)
        print(f"  DEL {f}")
        deleted += 1

print(f"\nDone! Kept {len(converted)}, deleted {deleted}")
