import os
import base64
import qrcode
from PIL import Image, ImageDraw, ImageFont

OUTPUT_DIR = "banners"
os.makedirs(OUTPUT_DIR, exist_ok=True)

WHATSAPP_URL = "https://wa.me/9779812414094"
PHONE_DISPLAY = "+977 9812414094"
ICON_PATH = "assets/images/digititup_icon_transparent.png"

# Base QR Code generation
qr_gen = qrcode.QRCode(
    version=1,
    error_correction=qrcode.constants.ERROR_CORRECT_M,
    box_size=1,
    border=2,
)
qr_gen.add_data(WHATSAPP_URL)
qr_gen.make(fit=True)
matrix = qr_gen.get_matrix()
matrix_size = len(matrix)

with open(ICON_PATH, "rb") as f:
    icon_b64 = base64.b64encode(f.read()).decode("utf-8")

def create_svg_banner(theme, filename):
    w, h = 350, 50
    radius = 25 if theme.get("pill") else 12
    
    qr_card_w = 40
    qr_card_x = 298
    qr_card_y = 5
    qr_pad = 3.5
    qr_inner = qr_card_w - (qr_pad * 2)
    cell_w = qr_inner / matrix_size
    
    qr_rects = []
    for r in range(matrix_size):
        for c in range(matrix_size):
            if matrix[r][c]:
                rx = qr_card_x + qr_pad + c * cell_w
                ry = qr_card_y + qr_pad + r * cell_w
                qr_rects.append(f'<rect x="{rx:.2f}" y="{ry:.2f}" width="{cell_w:.2f}" height="{cell_w:.2f}" fill="#050a06"/>')
    qr_svg_content = "".join(qr_rects)

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">
  <defs>
    <linearGradient id="bgGrad_{theme['id']}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{theme['bg_start']}"/>
      <stop offset="100%" stop-color="{theme['bg_end']}"/>
    </linearGradient>
    <linearGradient id="laserGrad_{theme['id']}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="{theme['laser_color']}" stop-opacity="0"/>
      <stop offset="25%" stop-color="{theme['laser_color']}" stop-opacity="0.95"/>
      <stop offset="50%" stop-color="{theme['laser_bright']}" stop-opacity="1"/>
      <stop offset="75%" stop-color="{theme['laser_color']}" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="{theme['laser_color']}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="titleGrad_{theme['id']}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="{theme['title_start']}"/>
      <stop offset="50%" stop-color="{theme['title_mid']}"/>
      <stop offset="100%" stop-color="{theme['title_end']}"/>
    </linearGradient>
  </defs>

  <!-- Base Capsule Background -->
  <rect x="0.5" y="0.5" width="{w-1}" height="{h-1}" rx="{radius}" fill="url(#bgGrad_{theme['id']})" stroke="{theme['border_color']}" stroke-width="1.2"/>
  
  <!-- Specular Top Laser Rim -->
  <rect x="18" y="0.5" width="{w-36}" height="2" rx="1" fill="url(#laserGrad_{theme['id']})"/>

  <!-- Left Icon Emblem Container -->
  <g transform="translate(8, 7)">
    <rect x="0" y="0" width="36" height="36" rx="{18 if theme.get('pill') else 9}" fill="{theme['icon_bg']}" stroke="{theme['icon_border']}" stroke-width="1"/>
    <image href="data:image/png;base64,{icon_b64}" x="4.5" y="4.5" width="27" height="27" preserveAspectRatio="xMidYMid meet"/>
  </g>

  <!-- Center Typography Content -->
  <!-- Line 1: Title -->
  <g transform="translate(52, 20)">
    <text font-family="-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif" font-size="12" font-weight="900" letter-spacing="0.04em" fill="url(#titleGrad_{theme['id']})">
      {theme['headline']}
    </text>
  </g>

  <!-- Line 2: WhatsApp Number & Subtitle -->
  <g transform="translate(52, 38)">
    <!-- WhatsApp Icon Mini -->
    <g transform="translate(0, -9)">
      <circle cx="5" cy="5" r="5" fill="#25D366"/>
      <path d="M5 2.2a2.8 2.8 0 0 0-2.4 4.2L2.1 8l1.7-.4A2.8 2.8 0 1 0 5 2.2zm1.6 3.9c-.1.2-.3.3-.5.3-.2 0-.3 0-.5-.2-.3-.2-.7-.5-.9-.8-.2-.3-.3-.5-.3-.6 0-.2.1-.3.2-.3l.2-.2c0-.1 0-.2 0-.2l-.3-.6c-.1-.2-.2-.2-.3-.2h-.2c-.1 0-.2.1-.3.2-.2.2-.4.4-.4.8s.5 1 .6 1.1c.1.1.8 1.1 1.7 1.6.3.1.5.2.7.2.3 0 .4 0 .6 0 .2-.1.6-.3.7-.6.1-.3.1-.5 0-.6z" fill="#ffffff"/>
    </g>
    <text x="14" y="0" font-family="-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Arial, sans-serif" font-size="10" font-weight="700" fill="#ffffff" letter-spacing="0.01em">
      {PHONE_DISPLAY}
    </text>
    <text x="108" y="0" font-family="-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Arial, sans-serif" font-size="8.5" font-weight="600" fill="{theme['tag_color']}" letter-spacing="0.02em">
      · {theme['sub_tag']}
    </text>
  </g>

  <!-- Right Scannable QR Code Tile -->
  <g transform="translate({qr_card_x}, {qr_card_y})">
    <!-- White Card Background for 100% Optical Contrast -->
    <rect x="0" y="0" width="{qr_card_w}" height="{qr_card_w}" rx="7" fill="#ffffff" stroke="{theme['qr_border']}" stroke-width="1"/>
    <!-- QR Matrix Points -->
    {qr_svg_content}
    <!-- Tiny WhatsApp Corner Accent -->
    <g transform="translate({qr_card_w - 11}, {qr_card_w - 11})">
      <circle cx="5" cy="5" r="5.5" fill="#ffffff"/>
      <circle cx="5" cy="5" r="4.5" fill="#25D366"/>
      <path d="M5 2.5a2.5 2.5 0 0 0-2.2 3.8L2.5 7.5l1.3-.3A2.5 2.5 0 1 0 5 2.5zm1.4 3.5c-.1.2-.3.3-.5.3-.2 0-.3 0-.5-.2-.3-.2-.7-.5-.9-.8-.2-.3-.3-.5-.3-.7 0-.2.1-.3.2-.3l.2-.2c0-.1 0-.2 0-.3l-.3-.6c-.1-.2-.2-.2-.3-.2h-.2c-.1 0-.3.1-.3.2-.2.2-.4.4-.4.9s.5 1.1.6 1.2c.1.1.8 1.2 1.8 1.7.3.1.5.2.7.2.3 0 .5 0 .7 0 .2-.1.7-.3.8-.6.1-.3.1-.5 0-.6z" fill="#ffffff"/>
    </g>
  </g>
</svg>'''
    with open(filename, "w") as f:
        f.write(svg)
    print(f"Generated SVG: {filename}")


def create_raster_banner(theme, base_filename):
    scale = 4  # 4x super-sampled internal buffer for supreme anti-aliased downscaling
    w, h = 350 * scale, 50 * scale
    radius = (25 if theme.get("pill") else 12) * scale
    
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # 1. Background Capsule
    draw.rounded_rectangle(
        [0, 0, w - 1, h - 1],
        radius=radius,
        fill=theme["pil_bg"],
        outline=theme["pil_border"],
        width=int(1.2 * scale)
    )

    # 2. Specular Top Laser Line
    laser_h = int(2 * scale)
    laser_margin = int(18 * scale)
    draw.rounded_rectangle(
        [laser_margin, 1, w - laser_margin, laser_h + 1],
        radius=int(scale),
        fill=theme["pil_laser"]
    )

    # 3. Left Icon Frame
    icon_box_size = int(36 * scale)
    icon_x = int(8 * scale)
    icon_y = int(7 * scale)
    icon_radius = int((18 if theme.get("pill") else 9) * scale)
    draw.rounded_rectangle(
        [icon_x, icon_y, icon_x + icon_box_size, icon_y + icon_box_size],
        radius=icon_radius,
        fill=theme["pil_icon_bg"],
        outline=theme["pil_icon_border"],
        width=int(1 * scale)
    )

    # Composite Digititup Media Icon
    icon_img = Image.open(ICON_PATH).convert("RGBA")
    icon_inner_size = int(27 * scale)
    icon_img_resized = icon_img.resize((icon_inner_size, icon_inner_size), Image.Resampling.LANCZOS)
    img.paste(icon_img_resized, (icon_x + int(4.5 * scale), icon_y + int(4.5 * scale)), icon_img_resized)

    # 4. Typography
    font_headline = ImageFont.truetype("/System/Library/Fonts/HelveticaNeue.ttc", int(12.5 * scale))
    font_phone = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", int(10.5 * scale))
    font_sub = ImageFont.truetype("/System/Library/Fonts/HelveticaNeue.ttc", int(9 * scale))

    # Line 1: Headline
    headline_x = int(52 * scale)
    headline_y = int(9.5 * scale)
    draw.text((headline_x, headline_y), theme["headline"], font=font_headline, fill=theme["pil_headline"])

    # Line 2: WhatsApp Phone + Sub Tag
    line2_y = int(27.5 * scale)
    
    # Draw WhatsApp Green Circle Badge
    wa_r = int(5 * scale)
    wa_cx = headline_x + wa_r
    wa_cy = line2_y + wa_r + int(1 * scale)
    draw.ellipse([wa_cx - wa_r, wa_cy - wa_r, wa_cx + wa_r, wa_cy + wa_r], fill=(37, 211, 102, 255))
    
    # Small phone icon dot inside
    draw.ellipse([wa_cx - int(2.5 * scale), wa_cy - int(2.5 * scale), wa_cx + int(2.5 * scale), wa_cy + int(2.5 * scale)], fill=(255, 255, 255, 255))

    phone_x = headline_x + int(14 * scale)
    draw.text((phone_x, line2_y), PHONE_DISPLAY, font=font_phone, fill=(255, 255, 255, 255))

    sub_x = phone_x + int(82 * scale)
    draw.text((sub_x, line2_y + int(1.5 * scale)), f"· {theme['sub_tag']}", font=font_sub, fill=theme["pil_sub_tag"])

    # 5. Right QR Code Card
    qr_card_w = int(40 * scale)
    qr_card_x = int(298 * scale)
    qr_card_y = int(5 * scale)
    qr_card_radius = int(7 * scale)
    draw.rounded_rectangle(
        [qr_card_x, qr_card_y, qr_card_x + qr_card_w, qr_card_y + qr_card_w],
        radius=qr_card_radius,
        fill=(255, 255, 255, 255),
        outline=theme["pil_qr_border"],
        width=int(1 * scale)
    )

    # Integer module QR code paste for 4x
    qr_4x = qrcode.QRCode(version=1, box_size=4, border=2)
    qr_4x.add_data(WHATSAPP_URL)
    qr_4x.make(fit=True)
    img_qr_4x = qr_4x.make_image(fill_color="black", back_color="white").convert("RGBA")
    
    # Center QR code inside 4x card (card is 160x160, QR is 132x132)
    offset_4x_x = qr_card_x + (qr_card_w - img_qr_4x.width) // 2
    offset_4x_y = qr_card_y + (qr_card_w - img_qr_4x.height) // 2
    img.paste(img_qr_4x, (offset_4x_x, offset_4x_y))

    # WhatsApp Mini Corner Badge on QR Card
    corner_r = int(5.5 * scale)
    corner_cx = qr_card_x + qr_card_w - corner_r - int(1 * scale)
    corner_cy = qr_card_y + qr_card_w - corner_r - int(1 * scale)
    draw.ellipse([corner_cx - corner_r, corner_cy - corner_r, corner_cx + corner_r, corner_cy + corner_r], fill=(255, 255, 255, 255))
    inner_wa_r = int(4.5 * scale)
    draw.ellipse([corner_cx - inner_wa_r, corner_cy - inner_wa_r, corner_cx + inner_wa_r, corner_cy + inner_wa_r], fill=(37, 211, 102, 255))

    # Save 4x (1400x200)
    file_4x = f"{base_filename}_4x_1400x200.png"
    img.save(file_4x, "PNG", optimize=True)
    
    # Downsample to 2x (700x100) with crisp QR paste
    img_2x = img.resize((700, 100), Image.Resampling.LANCZOS)
    qr_2x = qrcode.QRCode(version=1, box_size=2, border=2)
    qr_2x.add_data(WHATSAPP_URL)
    qr_2x.make(fit=True)
    img_qr_2x = qr_2x.make_image(fill_color="black", back_color="white").convert("RGBA")
    offset_2x_x = (298 * 2) + (80 - img_qr_2x.width) // 2
    offset_2x_y = (5 * 2) + (80 - img_qr_2x.height) // 2
    img_2x.paste(img_qr_2x, (offset_2x_x, offset_2x_y))
    file_2x = f"{base_filename}_2x_700x100.png"
    img_2x.save(file_2x, "PNG", optimize=True)

    # Downsample to 1x (350x50) with crisp QR paste
    img_1x = img.resize((350, 50), Image.Resampling.LANCZOS)
    qr_1x = qrcode.QRCode(version=1, box_size=1, border=2)
    qr_1x.add_data(WHATSAPP_URL)
    qr_1x.make(fit=True)
    img_qr_1x = qr_1x.make_image(fill_color="black", back_color="white").convert("RGBA")
    offset_1x_x = 298 + (40 - img_qr_1x.width) // 2
    offset_1x_y = 5 + (40 - img_qr_1x.height) // 2
    img_1x.paste(img_qr_1x, (offset_1x_x, offset_1x_y))
    file_1x = f"{base_filename}_350x50.png"
    img_1x.save(file_1x, "PNG", optimize=True)

    print(f"Generated PNGs: {file_1x}, {file_2x}, {file_4x}")


THEMES = {
    "vip_gold": {
        "id": "vip_gold",
        "name": "VIP Founder Gold (Flagship Luxury)",
        "pill": False,
        "headline": "★ PERSONAL BRANDING",
        "sub_tag": "VIP Founder Retainer",
        "bg_start": "#070c09",
        "bg_end": "#040705",
        "border_color": "rgba(229, 192, 123, 0.45)",
        "laser_color": "#dfb235",
        "laser_bright": "#fff0cc",
        "title_start": "#ffffff",
        "title_mid": "#f7e2a9",
        "title_end": "#e5c07b",
        "tag_color": "#e5c07b",
        "icon_bg": "rgba(229, 192, 123, 0.12)",
        "icon_border": "rgba(229, 192, 123, 0.35)",
        "qr_border": "rgba(229, 192, 123, 0.5)",
        "pil_bg": (6, 11, 8, 245),
        "pil_border": (229, 192, 123, 160),
        "pil_laser": (245, 215, 127, 240),
        "pil_icon_bg": (28, 24, 14, 220),
        "pil_icon_border": (229, 192, 123, 130),
        "pil_headline": (247, 226, 169, 255),
        "pil_sub_tag": (229, 192, 123, 230),
        "pil_qr_border": (229, 192, 123, 180),
    },
    "cyber_emerald": {
        "id": "cyber_emerald",
        "name": "Cyber Emerald (Signature Media)",
        "pill": False,
        "headline": "DIGITITUP · PERSONAL BRANDING",
        "sub_tag": "Scan to Connect",
        "bg_start": "#050906",
        "bg_end": "#020503",
        "border_color": "rgba(33, 216, 0, 0.45)",
        "laser_color": "#21d800",
        "laser_bright": "#b8ffaa",
        "title_start": "#ffffff",
        "title_mid": "#4ade80",
        "title_end": "#21d800",
        "tag_color": "#4ade80",
        "icon_bg": "rgba(33, 216, 0, 0.15)",
        "icon_border": "rgba(33, 216, 0, 0.4)",
        "qr_border": "rgba(33, 216, 0, 0.5)",
        "pil_bg": (5, 9, 6, 248),
        "pil_border": (33, 216, 0, 160),
        "pil_laser": (74, 222, 128, 240),
        "pil_icon_bg": (12, 28, 14, 220),
        "pil_icon_border": (33, 216, 0, 130),
        "pil_headline": (255, 255, 255, 255),
        "pil_sub_tag": (74, 222, 128, 230),
        "pil_qr_border": (33, 216, 0, 180),
    },
    "executive_capsule": {
        "id": "executive_capsule",
        "name": "Executive Full-Pill (Modern Minimalist)",
        "pill": True,
        "headline": "★ FOUNDER & EXECUTIVE BRANDING",
        "sub_tag": "WhatsApp Concierge",
        "bg_start": "#09100c",
        "bg_end": "#050806",
        "border_color": "rgba(255, 255, 255, 0.25)",
        "laser_color": "#ffffff",
        "laser_bright": "#e2e8f0",
        "title_start": "#ffffff",
        "title_mid": "#ffffff",
        "title_end": "#e2e8f0",
        "tag_color": "#94a3b8",
        "icon_bg": "rgba(255, 255, 255, 0.08)",
        "icon_border": "rgba(255, 255, 255, 0.2)",
        "qr_border": "rgba(255, 255, 255, 0.4)",
        "pil_bg": (8, 15, 11, 245),
        "pil_border": (255, 255, 255, 90),
        "pil_laser": (255, 255, 255, 210),
        "pil_icon_bg": (20, 26, 22, 220),
        "pil_icon_border": (255, 255, 255, 80),
        "pil_headline": (255, 255, 255, 255),
        "pil_sub_tag": (148, 163, 184, 230),
        "pil_qr_border": (255, 255, 255, 140),
    }
}

for key, theme in THEMES.items():
    print(f"\n--- Generating {theme['name']} ---")
    svg_file = os.path.join(OUTPUT_DIR, f"banner_{key}.svg")
    create_svg_banner(theme, svg_file)
    
    png_base = os.path.join(OUTPUT_DIR, f"banner_{key}")
    create_raster_banner(theme, png_base)

print("\nAll banners generated successfully!")
