import os
import urllib.request

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(ROOT, 'public')
os.makedirs(PUBLIC, exist_ok=True)

TMP = '/tmp/asset-build'
os.makedirs(TMP, exist_ok=True)

PHOTO_URL = 'https://i.ibb.co/HfBgwxxd/3019.png'
PHOTO = os.path.join(TMP, 'photo.png')
if not os.path.exists(PHOTO):
    req = urllib.request.Request(PHOTO_URL, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=60) as r, open(PHOTO, 'wb') as f:
        f.write(r.read())

FONTS = {
    'ExtraBold': 'Poppins-ExtraBold.ttf',
    'Bold': 'Poppins-Bold.ttf',
    'SemiBold': 'Poppins-SemiBold.ttf',
    'Regular': 'Poppins-Regular.ttf',
}
font_dir = os.path.join(TMP, 'fonts')
os.makedirs(font_dir, exist_ok=True)
for name in FONTS.values():
    path = os.path.join(font_dir, name)
    if not os.path.exists(path):
        url = 'https://github.com/google/fonts/raw/main/ofl/poppins/' + name
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=60) as r, open(path, 'wb') as f:
            f.write(r.read())


def font(weight, size):
    return ImageFont.truetype(os.path.join(font_dir, FONTS[weight]), size)


src = Image.open(PHOTO).convert('RGBA')
src.save(os.path.join(PUBLIC, 'paul-cutout.png'), optimize=True)

crop = src.crop((120, 150, 312, 342))
NAVY = (18, 21, 42, 255)


def icon(size, radius_ratio=0.24):
    base = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    face = Image.new('RGBA', (size, size), NAVY)
    face.alpha_composite(crop.resize((size, size), Image.LANCZOS))
    mask = Image.new('L', (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        (0, 0, size - 1, size - 1), radius=int(size * radius_ratio), fill=255
    )
    base.paste(face, (0, 0), mask)
    return base


icon(180).save(os.path.join(PUBLIC, 'apple-touch-icon.png'))
icon(64).save(os.path.join(PUBLIC, 'favicon.png'))
icon(256).save(os.path.join(PUBLIC, 'favicon-256.png'))
icon(48).save(os.path.join(PUBLIC, 'favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])

W, H = 1200, 630
og = Image.new('RGBA', (W, H), (18, 21, 42, 255))
d = ImageDraw.Draw(og)
f_xb = font('ExtraBold', 74)
f_b = font('Bold', 32)
f_sb = font('SemiBold', 30)
f_r = font('Regular', 26)
f_logo = font('ExtraBold', 34)
f_wm = font('ExtraBold', 300)

d.rectangle((0, 0, W, 8), fill=(233, 78, 78, 255))
wb = d.textbbox((0, 0), 'Paul', font=f_wm)
d.text(
    (W - 50 - (wb[2] - wb[0]) - wb[0], H - (wb[3] - wb[1]) - 10 - wb[1]),
    'Paul',
    font=f_wm,
    fill=(29, 36, 73, 255),
)
ph = 570
pw = int(src.width * ph / src.height)
og.alpha_composite(src.resize((pw, ph), Image.LANCZOS), (W - pw - 40, H - ph))

d.text((80, 46), 'paul', font=f_logo, fill=(255, 255, 255, 255))
lw = d.textbbox((0, 0), 'paul', font=f_logo)[2]
d.text((80 + lw, 46), '.b', font=f_logo, fill=(233, 78, 78, 255))
d.text((80, 168), 'Byamukama Paul', font=f_xb, fill=(255, 255, 255, 255))
d.text((80, 288), 'CTO at Averse & Founder of TryJobora', font=f_b, fill=(233, 78, 78, 255))
d.line((80, 352, 690, 352), fill=(255, 255, 255, 40), width=2)
d.text((80, 380), 'Kampala, Uganda', font=f_sb, fill=(203, 208, 224, 255))
d.text((80, 428), 'Builder of simple tech that', font=f_r, fill=(154, 161, 184, 255))
d.text((80, 464), 'solves real problems.', font=f_r, fill=(154, 161, 184, 255))
og.convert('RGB').save(os.path.join(PUBLIC, 'og-image.png'), optimize=True)

print('Assets written to', PUBLIC)
