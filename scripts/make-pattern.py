# Generates public/pattern.svg — an original, seamless 480×480 doodle tile (line icons + labels).
# Used as a CSS mask so its colour follows the theme. Run: python3 scripts/make-pattern.py
import math

ICONS = {
 "laptop": '<rect x="6" y="8" width="36" height="24" rx="2"/><path d="M2 38h44l-3 4H5z"/><path d="M11 14h10M11 19h18M11 24h14"/>',
 "code": '<path d="M16 12 6 24l10 12M32 12l10 12-10 12M27 8l-6 32"/>',
 "braces": '<path d="M18 8c-6 0-6 4-6 8v4c0 3-2 4-5 4 3 0 5 1 5 4v4c0 4 0 8 6 8M30 8c6 0 6 4 6 8v4c0 3 2 4 5 4-3 0-5 1-5 4v4c0 4 0 8-6 8"/>',
 "bulb": '<path d="M24 6a12 12 0 0 1 7 22v5H17v-5a12 12 0 0 1 7-22zM18 37h12M20 41h8M21 22l3 4 3-4"/><path d="M24 1v2M8 10l2 1M40 10l-2 1"/>',
 "db": '<ellipse cx="24" cy="12" rx="14" ry="5"/><path d="M10 12v24c0 3 6 5 14 5s14-2 14-5V12M10 24c0 3 6 5 14 5s14-2 14-5"/>',
 "coffee": '<path d="M12 14h24l-3 28H15zM10 9h28v5H10zM17 5h14"/><ellipse cx="24" cy="28" rx="4" ry="6"/><path d="M24 22v12"/>',
 "terminal": '<rect x="4" y="8" width="40" height="32" rx="3"/><path d="M4 16h40M12 25l5 4-5 4M21 34h10"/><circle cx="9" cy="12" r="1"/><circle cx="13" cy="12" r="1"/>',
 "mouse": '<rect x="14" y="16" width="20" height="28" rx="10"/><path d="M24 16v9M24 16c0-6 8-6 8-12"/>',
 "phone": '<rect x="14" y="4" width="20" height="40" rx="4"/><path d="M21 39h6M18 11h12v10H18zM19 26l3 2-3 2"/>',
 "pencil": '<path d="m10 38 4-10L34 8l6 6-20 20zM14 28l6 6M30 12l6 6"/>',
 "clock": '<circle cx="24" cy="24" r="14"/><path d="M24 16v8l6 4"/>',
 "chat": '<path d="M8 10h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H20l-8 7v-7H8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4zM12 18h20M12 24h12"/>',
 "question": '<path d="M17 15a7 7 0 1 1 10 6c-2 1-3 3-3 5v3"/><circle cx="24" cy="36" r="1.2"/>',
 "glasses": '<circle cx="14" cy="26" r="7"/><circle cx="34" cy="26" r="7"/><path d="M21 26h6M7 24l-4-6M41 24l4-6"/>',
 "keyboard": '<rect x="2" y="12" width="44" height="24" rx="3"/><path d="M8 19h2M14 19h2M20 19h2M26 19h2M32 19h2M38 19h2M8 25h2M14 25h2M20 25h2M26 25h2M32 25h2M38 25h2M14 31h20"/>',
}
def gear():
    parts = ['<circle cx="24" cy="24" r="6"/><circle cx="24" cy="24" r="13"/>']
    for k in range(8):
        a = k * math.pi / 4
        x1, y1 = 24 + 13 * math.cos(a), 24 + 13 * math.sin(a)
        x2, y2 = 24 + 18 * math.cos(a), 24 + 18 * math.sin(a)
        parts.append(f'<path d="M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}"/>')
    return "".join(parts)
ICONS["gear"] = gear()

# (icon, x, y, scale, rotate)
PLACED = [
 ("laptop", 20, 22, 1.25, 0), ("code", 170, 14, 1.0, 0), ("bulb", 300, 20, 1.1, 0), ("glasses", 400, 30, 1.0, -8),
 ("gear", 96, 118, 1.15, 0), ("db", 236, 116, 1.05, 0), ("chat", 360, 120, 1.0, 0),
 ("terminal", 16, 214, 1.05, 0), ("coffee", 150, 220, 1.0, 6), ("keyboard", 262, 222, 1.2, 0), ("question", 410, 214, 1.0, 10),
 ("pencil", 70, 330, 1.0, 0), ("braces", 190, 322, 1.0, 0), ("mouse", 296, 330, 1.0, -10), ("phone", 400, 318, 1.0, 6),
 ("clock", 20, 412, 0.9, 0), ("gear", 140, 418, 0.75, 0), ("code", 236, 410, 0.85, 0), ("db", 340, 418, 0.8, 0),
]
LABELS = [("JS", 120, 60, -12), ("PYTHON", 214, 92, 0), ("HTML5", 334, 98, 0), ("C#", 448, 92, 0),
          ("CSS3", 70, 200, 90), ("JAVA", 196, 200, 0), ("SQL", 360, 200, -8), ("REACT", 112, 306, 0),
          ("TS", 250, 306, 10), ("GO", 360, 300, 0), ("NODE", 440, 406, 0), ("RUST", 70, 470, 0), ("SWIFT", 270, 470, 0)]
PLUS = [(150, 100), (290, 182), (60, 290), (440, 270), (210, 392), (110, 400), (460, 170), (330, 458), (20, 140)]
DOTS = [(140, 170), (320, 70), (40, 380), (300, 268), (430, 470), (200, 450), (470, 40), (100, 260)]

out = ['<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 480 480">',
       '<g fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">']
for name, x, y, s, r in PLACED:
    out.append(f'<g transform="translate({x} {y}) rotate({r} 24 24) scale({s})">{ICONS[name]}</g>')
for x, y in PLUS:
    out.append(f'<path d="M{x} {y-5}v10M{x-5} {y}h10"/>')
out.append('</g><g fill="#000">')
for x, y in DOTS:
    out.append(f'<circle cx="{x}" cy="{y}" r="2"/>')
out.append('</g><g fill="#000" font-family="ui-monospace,Menlo,Consolas,monospace" font-size="15" letter-spacing="1.5" text-anchor="middle">')
for t, x, y, r in LABELS:
    out.append(f'<text x="{x}" y="{y}" transform="rotate({r} {x} {y})">{t}</text>')
out.append('</g></svg>')
open("public/pattern.svg", "w").write("".join(out))
print("Wrote public/pattern.svg")
