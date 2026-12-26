"""Writes the picture icons in public/images/icons/ and the module that exports them.

Run from the repository root: python3 scripts/make_icons.py
Each icon has one colour family, matching the ones the subjects use.
"""
from pathlib import Path

OUT = Path('public/images/icons')
MODULE = Path('src/app/components/ui/icons.js')

# family: (outline, fill, pale)
BLUE, GREEN, AMBER = ('#40A5E5', '#72C6FF', '#EBF7FF'), ('#35B27A', '#72E5A8', '#ECFFF4'), ('#E5A840', '#FFC972', '#FFF6E5')
PURPLE, CYAN, RED = ('#A05CFF', '#C48CFF', '#F5EEFF'), ('#2BB8D8', '#8CEFFF', '#E8FBFF'), ('#FF7272', '#FF9B9B', '#FFF0F0')
TEAL, PINK, SLATE = ('#2EBE9B', '#5CD9B8', '#E6FBF5'), ('#E57BB6', '#FFA8D8', '#FFF0F8'), ('#7C8798', '#C9CFD9', '#F3F4F6')
SUN, WHITE, INK = '#FFD166', '#FFFFFF', '#4B5563'


def shape(tag, fill, line, sw, **a):
    attrs = ' '.join(f'{k}="{v}"' for k, v in a.items())
    stroke = f' stroke="{line}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round"' if line else ''
    return f'<{tag} {attrs} fill="{fill}"{stroke}/>'


def P(d, fill, line=None, w=5.5): return shape('path', fill, line, w, d=d)
def C(x, y, r, fill, line=None, w=5.5): return shape('circle', fill, line, w, cx=x, cy=y, r=r)
def R(x, y, wd, h, rx, fill, line=None, w=5.5): return shape('rect', fill, line, w, x=x, y=y, width=wd, height=h, rx=rx)
def S(d, colour, w=5.5): return shape('path', 'none', colour, w, d=d)


def face(x, y, colour=INK, gap=10, smile=True):
    out = C(x - gap, y, 3.4, colour) + C(x + gap, y, 3.4, colour)
    if smile:
        out += S(f'M{x-6} {y+7}Q{x} {y+13} {x+6} {y+7}', colour, 3.4)
    return out


def person(x, y, k, line, mid, pale):
    """Head and shoulders, k times the base size, centred on x with the head at y."""
    r = 14 * k
    top = y + r + 5
    return (C(x, y, r, pale, line) +
            P(f'M{x-24*k} {top+26*k}C{x-24*k} {top+8*k} {x-12*k} {top} {x} {top}C{x+12*k} {top} {x+24*k} {top+8*k} {x+24*k} {top+26*k}Z', mid, line))


def star_path(cx, cy, r, inner):
    import math
    pts = []
    for i in range(10):
        a = math.radians(-90 + i * 36)
        d = r if i % 2 == 0 else inner
        pts.append(f'{cx+d*math.cos(a):.1f} {cy+d*math.sin(a):.1f}')
    return 'M' + 'L'.join(pts) + 'Z'


def page(line, mid, pale):
    """A sheet of paper with a folded corner."""
    return P('M28 22C28 19 31 17 34 17H70L92 39V98C92 101 89 103 86 103H34C31 103 28 101 28 98Z', pale, line) + P('M70 17V39H92', mid, line)


ICONS = {}


def icon(name, family):
    def add(draw):
        ICONS[name] = draw(*family)
        return draw
    return add


# -- Getting around -----------------------------------------------------------
icon('home', BLUE)(lambda l, m, p: R(27, 52, 66, 48, 9, p, l) + P('M15 58L60 20L105 58Z', '#FF9B9B', '#FF7272') + R(50, 72, 20, 28, 6, m, l, 4.5) + R(34, 66, 12, 12, 3, SUN) + R(76, 66, 10, 12, 3, SUN))
icon('compass', PURPLE)(lambda l, m, p: C(60, 60, 43, p, l) + P('M78 42L66 67L53 53Z', '#FF8A8A', '#FF7272', 3.5) + P('M42 78L53 53L66 67Z', m, l, 3.5) + C(60, 60, 4, WHITE, l, 3) + C(60, 27, 3, m) + C(93, 60, 3, m) + C(60, 93, 3, m) + C(27, 60, 3, m))
icon('gamepad', PINK)(lambda l, m, p: P('M36 34H84C98 34 106 55 106 76C106 90 96 96 88 88L76 76H44L32 88C24 96 14 90 14 76C14 55 22 34 36 34Z', p, l) + S('M36 48V66M27 57H45', l, 7) + C(78, 50, 5.5, '#72C6FF') + C(91, 62, 5.5, SUN) + face(60, 52, INK, 7))
icon('envelope', AMBER)(lambda l, m, p: R(16, 32, 88, 60, 11, p, l) + P('M18 40L60 70L102 40', 'none', l) + C(92, 32, 11, '#FF8A8A', WHITE, 4))
icon('envelope-open', AMBER)(lambda l, m, p: P('M16 50L60 20L104 50V96H16Z', m, l) + R(30, 34, 60, 46, 6, WHITE, l, 4) + S('M42 48H78M42 60H70', '#72C6FF', 5) + P('M16 52L60 80L104 52V92C104 95 101 98 98 98H22C19 98 16 95 16 92Z', p, l))
icon('person', BLUE)(lambda l, m, p: C(60, 60, 43, p, l) + C(60, 50, 16, '#FFE0BD', l, 4.5) + P('M32 92C34 74 46 71 60 71C74 71 86 74 88 92C80 99 70 103 60 103C50 103 40 99 32 92Z', m, l, 4.5) + face(60, 48, INK, 6))
icon('gear', SLATE)(lambda l, m, p: P('M52 16H68L71 29L79 33L91 26L101 40L92 50V60L105 68L97 83L83 79L76 86L77 101L61 104L54 92H47L36 101L24 90L30 78L26 70L14 66L17 50L30 47L33 39L27 27L40 18L50 27Z', p, l) + C(60, 60, 16, m, l, 4.5))
icon('grid', PURPLE)(lambda l, m, p: R(18, 18, 38, 38, 10, m, l) + R(66, 18, 36, 38, 10, p, l) + R(18, 66, 38, 36, 10, p, l) + R(66, 66, 36, 36, 10, SUN, '#E5A840'))
icon('map', TEAL)(lambda l, m, p: P('M16 30L44 20L76 32L104 22V90L76 100L44 88L16 98Z', p, l) + P('M44 20V88L76 100V32Z', m, l, 4) + S('M28 78Q40 48 58 62T90 44', '#FF7272', 5) + C(90, 42, 6, '#FF7272'))
icon('route', TEAL)(lambda l, m, p: S('M30 92H76C96 92 96 62 76 62H46C26 62 26 32 46 32H88', m, 13) + S('M30 92H76C96 92 96 62 76 62H46C26 62 26 32 46 32H88', l, 3) + C(28, 92, 9, SUN, '#E5A840', 4) + C(91, 32, 11, '#FF9B9B', '#FF7272', 4))

# -- Rewards ------------------------------------------------------------------
icon('star', AMBER)(lambda l, m, p: P(star_path(60, 63, 46, 23), SUN, l) + face(60, 61, '#7A4E0B', 9))
icon('trophy', AMBER)(lambda l, m, p: S('M32 34H18C18 52 26 60 38 60M88 34H102C102 52 94 60 82 60', l, 6) + P('M32 20H88V46C88 64 75 76 60 76C45 76 32 64 32 46Z', m, l) + R(52, 76, 16, 14, 3, m, l, 4.5) + R(36, 90, 48, 13, 5, p, l) + P(star_path(60, 46, 14, 6.5), WHITE))
icon('medal', BLUE)(lambda l, m, p: P('M30 16H52L66 54H46Z', '#FF9B9B', '#FF7272', 4.5) + P('M90 16H68L54 54H74Z', m, l, 4.5) + C(60, 74, 28, SUN, '#E5A840') + P(star_path(60, 75, 15, 7), WHITE))
def medal(disc, rim):
    return lambda l, m, p: P('M30 16H52L66 54H46Z', '#FF9B9B', '#FF7272', 4.5) + P('M90 16H68L54 54H74Z', m, l, 4.5) + C(60, 74, 28, disc, rim) + P(star_path(60, 75, 15, 7), WHITE)


icon('medal-silver', BLUE)(medal('#D5DCE6', '#8A97A8'))
icon('medal-bronze', BLUE)(medal('#E9A870', '#B5713B'))
icon('award', PURPLE)(lambda l, m, p: P('M40 68L30 104L46 96L56 106L62 74ZM80 68L90 104L74 96L64 106L58 74Z', m, l, 4.5) + C(60, 50, 33, p, l) + C(60, 50, 19, SUN, '#E5A840', 4) + P(star_path(60, 51, 11, 5), WHITE))
icon('certificate', AMBER)(lambda l, m, p: R(16, 24, 88, 64, 9, p, l) + S('M32 42H88M32 55H66', m, 5.5) + P('M76 76L72 100L82 93L92 100L88 76Z', '#FF9B9B', '#FF7272', 3.5) + C(82, 70, 13, SUN, '#E5A840', 4))
icon('gift', RED)(lambda l, m, p: R(24, 54, 72, 48, 8, p, l) + R(17, 38, 86, 20, 7, m, l) + R(52, 40, 16, 60, 2, SUN) + S('M60 36C46 36 34 30 38 21C44 13 56 24 60 36ZM60 36C74 36 86 30 82 21C76 13 64 24 60 36Z', l, 5))
icon('crown', AMBER)(lambda l, m, p: P('M18 40L40 60L60 28L80 60L102 40L92 90H28Z', m, l) + R(28, 90, 64, 12, 5, p, l, 4.5) + C(18, 36, 6, '#FF8A8A') + C(60, 23, 6, '#72C6FF') + C(102, 36, 6, '#72E5A8') + C(60, 72, 6, WHITE))
icon('flame', RED)(lambda l, m, p: P('M62 14C66 34 94 44 94 70C94 90 79 105 60 105C41 105 26 90 26 70C26 56 34 46 40 40C42 50 46 54 52 56C46 40 50 24 62 14Z', m, l) + P('M60 62C68 72 78 76 78 87C78 96 70 101 60 101C50 101 42 96 42 87C42 76 54 72 60 62Z', SUN) + face(60, 84, '#7A4E0B', 7))
icon('heart', PINK)(lambda l, m, p: P('M60 101C36 86 16 70 16 48C16 34 26 25 38 25C48 25 56 31 60 39C64 31 72 25 82 25C94 25 104 34 104 48C104 70 84 86 60 101Z', m, l) + face(60, 55, '#8C2E66') + S('M28 45Q29 36 38 34', WHITE, 5))
icon('smile', AMBER)(lambda l, m, p: C(60, 60, 43, SUN, l) + face(60, 50, '#7A4E0B', 14, False) + P('M38 70Q60 96 82 70Z', WHITE, '#7A4E0B', 4.5))
icon('wink', AMBER)(lambda l, m, p: C(60, 60, 43, SUN, l) + C(44, 50, 4.5, '#7A4E0B') + S('M68 50Q76 44 84 50', '#7A4E0B', 4.5) + S('M40 72Q60 90 80 72', '#7A4E0B', 5))

# -- Learning -----------------------------------------------------------------
icon('open-book', GREEN)(lambda l, m, p: P('M16 30C30 22 48 22 60 34C72 22 90 22 104 30V92C90 85 72 85 60 96C48 85 30 85 16 92Z', p, l) + S('M60 34V96', l, 4) + S('M28 46H48M28 59H48M28 72H42M72 46H92M72 59H92M72 72H86', m, 5))
icon('book', BLUE)(lambda l, m, p: P('M28 24C28 19 33 16 38 16H94V88H38C32 88 28 92 28 96Z', m, l) + P('M28 96C28 100 32 104 38 104H94V88H38C32 88 28 92 28 96Z', p, l) + R(44, 32, 34, 20, 5, p) + P('M70 88V104L76 98L82 104V88Z', '#FF8A8A'))
icon('question', PURPLE)(lambda l, m, p: P('M24 20H96C102 20 106 24 106 30V76C106 82 102 86 96 86H54L32 104L34 86H24C18 86 14 82 14 76V30C14 24 18 20 24 20Z', p, l) + S('M47 42C47 26 75 27 75 42C75 54 60 52 60 64', l, 8) + C(60, 75, 5, l))
icon('brain', PINK)(lambda l, m, p: P('M58 22C48 14 34 20 34 32C20 34 16 50 24 58C14 68 22 86 36 85C38 98 52 102 58 94ZM62 22C72 14 86 20 86 32C100 34 104 50 96 58C106 68 98 86 84 85C82 98 68 102 62 94Z', m, l) + S('M34 34Q44 38 42 48M26 58Q38 56 44 66M36 84Q36 74 46 74M86 34Q76 38 78 48M94 58Q82 56 76 66M84 84Q84 74 74 74', WHITE, 4.5))
icon('bulb', AMBER)(lambda l, m, p: C(60, 48, 31, SUN, l) + P('M45 74H75V88H45Z', p, l, 4.5) + R(49, 88, 22, 14, 6, m, l, 4.5) + face(60, 46, '#7A4E0B', 9) + S('M18 28L27 33M102 28L93 33M14 52H22M106 52H98', SUN, 5))
icon('rocket', RED)(lambda l, m, p: P('M42 68L22 80L24 96L44 86ZM78 68L98 80L96 96L76 86Z', m, l, 4.5) + P('M60 12C80 28 82 60 74 88H46C38 60 40 28 60 12Z', p, l) + C(60, 46, 12, '#72C6FF', l, 4.5) + P('M50 92Q60 114 70 92Z', SUN, '#E5A840', 3.5))
icon('palette', PINK)(lambda l, m, p: P('M60 18C34 18 16 36 16 60C16 84 36 102 58 102C70 102 70 92 66 86C62 79 68 72 76 72H88C98 72 104 66 104 56C104 34 86 18 60 18Z', p, l) + C(38, 48, 7, '#FF7272') + C(58, 37, 7, SUN) + C(80, 45, 7, '#72E5A8') + C(36, 71, 7, '#72C6FF'))
icon('paintbrush', PURPLE)(lambda l, m, p: P('M58 56L92 18C97 13 108 24 103 29L68 66Z', SUN, '#E5A840', 4.5) + P('M56 54L70 68L62 76L48 62Z', p, l, 4.5) + P('M48 62C34 62 30 74 28 84C26 92 20 96 14 98C28 108 58 104 62 76Z', m, l))
icon('pencil', AMBER)(lambda l, m, p: P('M78 20L100 42L46 96L20 100L24 74Z', SUN, l) + P('M24 74L46 96L20 100Z', p, l, 4) + P('M68 30L90 52L100 42L78 20Z', '#FF9B9B', '#FF7272', 4.5) + S('M38 80L74 44', WHITE, 5))
icon('shapes', TEAL)(lambda l, m, p: P('M60 14L84 54H36Z', SUN, '#E5A840') + C(34, 82, 21, '#72C6FF', '#40A5E5') + R(64, 62, 40, 40, 9, m, l))
icon('puzzle', GREEN)(lambda l, m, p: P('M22 36H44C38 20 68 20 62 36H84V58C100 52 100 82 84 76V100H62C68 84 38 84 44 100H22V76C38 82 38 52 22 58Z', m, l) + face(53, 56, '#14603F', 8))
icon('dice', PURPLE)(lambda l, m, p: R(20, 20, 80, 80, 19, p, l) + C(40, 40, 7, l) + C(80, 40, 7, l) + C(60, 60, 7, '#FF8A8A') + C(40, 80, 7, l) + C(80, 80, 7, l))
icon('bolt', AMBER)(lambda l, m, p: P('M66 12L24 68H54L48 108L96 48H66L76 12Z', SUN, l))
icon('seedling', GREEN)(lambda l, m, p: S('M60 80V48', l, 6) + P('M59 52C50 30 26 28 20 40C28 58 48 60 59 52Z', m, l, 4.5) + P('M61 46C70 22 94 20 101 32C93 50 72 54 61 46Z', m, l, 4.5) + P('M32 80H88L81 104H39Z', '#FFC972', '#E5A840'))
icon('leaf', GREEN)(lambda l, m, p: P('M22 96C16 46 48 20 102 20C102 74 74 100 22 96Z', m, l) + S('M24 94Q56 68 82 40M46 76H66M58 63V46', WHITE, 5))
icon('scroll', AMBER)(lambda l, m, p: R(30, 24, 60, 72, 4, p, l) + R(18, 16, 84, 18, 9, m, l) + R(18, 86, 84, 18, 9, m, l) + S('M44 48H76M44 60H76M44 72H64', m, 5))
icon('feather', RED)(lambda l, m, p: P('M94 16C56 20 30 46 30 82C62 84 98 60 94 16Z', m, l) + S('M18 104L76 40M42 76H62M52 64V48M62 56H78', l, 4.5))
icon('keyboard', SLATE)(lambda l, m, p: R(12, 32, 96, 58, 11, p, l) + ''.join(R(x, y, 10, 10, 3, m) for y in (43, 58) for x in (23, 39, 55, 71, 87)) + R(36, 73, 48, 9, 4, '#72C6FF'))
icon('headphones', PURPLE)(lambda l, m, p: S('M22 72V58C22 34 38 18 60 18C82 18 98 34 98 58V72', l, 9) + R(14, 62, 24, 38, 11, m, l) + R(82, 62, 24, 38, 11, m, l) + face(60, 62, INK, 8))
icon('hand-up', AMBER)(lambda l, m, p: P('M46 66V22C46 12 62 12 62 22V52L86 58C96 60 100 68 98 78L94 94C92 101 86 104 80 104H58C50 104 44 100 40 92L26 72C20 62 32 54 40 62Z', '#FFE0BD', l))
icon('hand-down', AMBER)(lambda l, m, p: P('M46 54V98C46 108 62 108 62 98V68L86 62C96 60 100 52 98 42L94 26C92 19 86 16 80 16H58C50 16 44 20 40 28L26 48C20 58 32 66 40 58Z', '#FFE0BD', l))
icon('shuffle', TEAL)(lambda l, m, p: C(60, 60, 45, p, l) + S('M30 42H42L76 78H86M30 78H42L76 42H86', l, 6.5) + S('M80 34L90 42L80 50M80 70L90 78L80 86', l, 6.5))

# -- Friends and creatures ----------------------------------------------------
icon('robot', CYAN)(lambda l, m, p: S('M60 20V34', l, 5) + C(60, 18, 7, SUN, l, 3.5) + R(14, 54, 14, 24, 6, m, l, 4) + R(92, 54, 14, 24, 6, m, l, 4) + R(24, 34, 72, 66, 18, p, l) + R(34, 46, 52, 30, 10, l) + face(60, 56, WHITE, 11) + S('M46 87H74', l, 5))
icon('paw', PINK)(lambda l, m, p: C(30, 52, 11, m, l, 4.5) + C(48, 31, 11, m, l, 4.5) + C(74, 31, 11, m, l, 4.5) + C(91, 52, 11, m, l, 4.5) + P('M60 56C78 56 92 80 86 94C80 106 68 96 60 96C52 96 40 106 34 94C28 80 42 56 60 56Z', m, l))
icon('car', RED)(lambda l, m, p: P('M30 58L40 34C41 30 45 28 49 28H73C77 28 80 30 82 34L94 58Z', p, l) + R(14, 56, 92, 32, 12, m, l) + C(34, 90, 11, INK, WHITE, 4) + C(86, 90, 11, INK, WHITE, 4) + C(28, 70, 5, SUN) + C(92, 70, 5, SUN) + S('M48 74Q60 82 72 74', WHITE, 4))
icon('tree', GREEN)(lambda l, m, p: R(51, 70, 18, 34, 5, '#D9A066', '#A86F3C', 4.5) + P('M60 14C76 14 86 26 85 38C100 40 106 58 96 70C88 82 70 80 60 74C50 80 32 82 24 70C14 58 20 40 35 38C34 26 44 14 60 14Z', m, l) + face(60, 46, '#14603F'))
icon('dragon', GREEN)(lambda l, m, p: P('M36 30L30 12L50 24ZM84 30L90 12L70 24Z', SUN, '#E5A840', 4.5) + P('M60 20C86 20 98 40 94 62C106 70 104 94 86 98C76 106 44 106 34 98C16 94 14 70 26 62C22 40 34 20 60 20Z', m, l) + face(60, 50, '#14603F', 14, False) + C(48, 80, 4, '#14603F') + C(72, 80, 4, '#14603F') + S('M44 92Q60 100 76 92', '#14603F', 4))
icon('fish', CYAN)(lambda l, m, p: P('M76 60L104 36V84Z', m, l) + P('M14 60C28 32 68 28 86 60C68 92 28 88 14 60Z', p, l) + C(34, 54, 5, INK) + S('M28 68Q35 73 42 68', INK, 3.4) + S('M58 40Q70 60 58 80', m, 5))
icon('horse', AMBER)(lambda l, m, p: P('M62 20L78 10L80 30C96 44 98 74 90 104H56C62 88 58 78 48 76L30 84C18 88 12 74 20 64L44 34C48 26 54 22 62 20Z', '#FFD9A8', '#B57A3C') + P('M74 26C92 34 102 60 96 92C92 70 84 52 68 40Z', '#A86F3C') + C(54, 46, 4.5, INK) + C(26, 70, 3, INK))
icon('cat', AMBER)(lambda l, m, p: P('M22 54L22 18L46 34C55 31 65 31 74 34L98 18V54C104 78 86 100 60 100C34 100 16 78 22 54Z', m, l) + face(60, 60, '#7A4E0B', 16, False) + P('M54 72H66L60 78Z', '#FF8A8A') + S('M60 78Q54 86 48 82M60 78Q66 86 72 82M14 70L32 72M14 84L32 80M106 70L88 72M106 84L88 80', '#7A4E0B', 3.2))

# -- People -------------------------------------------------------------------
icon('child', PINK)(lambda l, m, p: S('M60 58V80M60 64L34 52M60 64L86 52M60 80L44 104M60 80L76 104', l, 9) + C(60, 34, 22, '#FFE0BD', l) + face(60, 31, INK, 8))
icon('users', TEAL)(lambda l, m, p: person(34, 40, .8, l, m, p) + person(86, 40, .8, l, m, p) + person(60, 48, 1.05, '#40A5E5', '#72C6FF', '#EBF7FF'))
icon('user-plus', BLUE)(lambda l, m, p: person(48, 38, 1.2, l, m, p) + C(91, 82, 18, '#72E5A8', '#35B27A', 4.5) + S('M91 73V91M82 82H100', WHITE, 6))
icon('user-check', BLUE)(lambda l, m, p: person(48, 38, 1.2, l, m, p) + C(91, 82, 18, '#72E5A8', '#35B27A', 4.5) + S('M82 82L89 89L101 75', WHITE, 6))
icon('user-cog', BLUE)(lambda l, m, p: person(48, 38, 1.2, l, m, p) + C(91, 82, 17, '#C9CFD9', '#7C8798', 4.5) + S('M91 60V66M91 98V104M69 82H75M107 82H113M76 67L80 71M102 93L106 97M106 67L102 71M80 93L76 97', '#7C8798', 5) + C(91, 82, 6, WHITE))
icon('user-lock', BLUE)(lambda l, m, p: person(46, 38, 1.2, l, m, p) + S('M82 78V70C82 58 100 58 100 70V78', '#E5A840', 5.5) + R(74, 76, 34, 28, 7, SUN, '#E5A840', 4.5) + C(91, 89, 4, '#7A4E0B'))
icon('graduate', PURPLE)(lambda l, m, p: P('M32 54V82C46 96 74 96 88 82V54', p, l) + P('M60 20L108 44L60 68L12 44Z', m, l) + S('M94 52V78', '#E5A840', 4.5) + C(94, 82, 7, SUN, '#E5A840', 3))
icon('teacher', TEAL)(lambda l, m, p: R(14, 18, 92, 64, 8, m, l) + S('M28 36H66M28 50H54', WHITE, 6) + person(84, 56, .9, '#40A5E5', '#72C6FF', '#EBF7FF'))

# -- Progress and reports -----------------------------------------------------
icon('chart-bar', BLUE)(lambda l, m, p: R(16, 18, 88, 84, 13, p, l) + R(30, 62, 14, 28, 4, '#72E5A8') + R(53, 44, 14, 46, 4, m) + R(76, 30, 14, 60, 4, SUN))
icon('chart-line', GREEN)(lambda l, m, p: R(16, 18, 88, 84, 13, p, l) + S('M30 82L48 60L64 70L90 36', l, 7) + C(48, 60, 6, SUN) + C(64, 70, 6, SUN) + C(90, 36, 7, '#FF8A8A'))
icon('chart-pie', PURPLE)(lambda l, m, p: C(60, 60, 43, p, l) + P('M60 60V17C84 17 103 36 103 60Z', SUN, '#E5A840', 4.5) + P('M60 60H103C103 90 74 112 45 100Z', m, l, 4.5))
icon('target', RED)(lambda l, m, p: C(56, 64, 41, p, l) + C(56, 64, 25, m, l, 4.5) + C(56, 64, 9, l) + S('M58 62L94 26', '#40A5E5', 6) + P('M88 20L94 26L100 32L108 24L100 20L96 12Z', '#72C6FF', '#40A5E5', 3.5))
icon('layers', PURPLE)(lambda l, m, p: P('M60 66L104 84L60 104L16 84Z', p, l) + P('M60 44L104 62L60 82L16 62Z', SUN, '#E5A840') + P('M60 18L104 40L60 60L16 40Z', m, l))
icon('history', TEAL)(lambda l, m, p: C(62, 60, 40, p, l) + S('M62 36V60L80 70', l, 7) + P('M12 52L24 68L38 52Z', SUN, '#E5A840', 3.5))
icon('tasks', PURPLE)(lambda l, m, p: R(22, 18, 76, 86, 12, p, l) + R(42, 10, 36, 16, 6, m, l, 4.5) + S('M35 46L41 52L51 40M35 68L41 74L51 62', '#35B27A', 5.5) + S('M62 47H85M62 69H85M38 89H85', m, 6))
icon('report', BLUE)(lambda l, m, p: page(l, m, p) + S('M42 56H78M42 70H78M42 84H64', l, 5.5))
icon('pdf', RED)(lambda l, m, p: page(l, m, p) + R(36, 56, 48, 28, 6, l) + S('M45 77V63H50C57 63 57 71 50 71H45M59 63V77H62C71 77 71 63 62 63ZM76 63H73V77M73 70H76', WHITE, 3))
icon('contract', TEAL)(lambda l, m, p: page(l, m, p) + S('M42 52H76M42 64H68', m, 5.5) + S('M40 88Q48 74 52 86T64 82L78 82', l, 4.5))
icon('invoice', GREEN)(lambda l, m, p: P('M28 16H92V104L80 96L68 104L56 96L44 104L28 96Z', p, l) + C(60, 46, 17, SUN, '#E5A840', 4) + S('M66 39C52 35 50 46 60 46C70 46 68 57 54 53M60 34V58', '#7A4E0B', 3.6) + S('M42 74H78M42 85H66', m, 5))

# -- Family account -----------------------------------------------------------
icon('bell', AMBER)(lambda l, m, p: C(60, 96, 10, m, l, 4.5) + P('M22 88C34 76 30 62 32 48C35 30 46 22 60 22C74 22 85 30 88 48C90 62 86 76 98 88Z', SUN, l) + C(60, 18, 7, m, l, 4) + face(60, 56, '#7A4E0B', 9))
icon('clock', CYAN)(lambda l, m, p: C(60, 62, 41, p, l) + S('M60 38V62L76 72', INK, 6) + S('M28 22L16 34M92 22L104 34', l, 9) + C(60, 62, 5, '#FF8A8A'))
icon('calendar', RED)(lambda l, m, p: R(16, 26, 88, 76, 13, p, l) + P('M16 39C16 31 22 26 30 26H90C98 26 104 31 104 39V48H16Z', m, l) + S('M38 16V34M82 16V34', l, 7) + ''.join(R(x, y, 13, 12, 3, '#72C6FF') for y in (60, 80) for x in (30, 54, 77)))
icon('card', BLUE)(lambda l, m, p: R(12, 28, 96, 66, 12, p, l) + R(14, 42, 92, 14, 0, m) + R(24, 66, 22, 17, 4, SUN, '#E5A840', 3) + S('M56 79H74M82 79H94', l, 5))
icon('phone', PURPLE)(lambda l, m, p: R(32, 12, 56, 96, 13, p, l) + R(40, 26, 40, 62, 5, m) + S('M52 98H68', l, 5) + face(60, 52, WHITE, 8))
icon('globe', BLUE)(lambda l, m, p: C(60, 60, 43, m, l) + P('M34 30C50 28 58 34 52 44C46 52 58 56 54 66C50 76 40 70 36 62C30 58 22 62 19 54C21 44 26 36 34 30ZM74 66C88 58 100 64 98 74C92 88 82 96 72 98C66 90 80 82 74 66ZM72 22C84 26 94 34 98 44C88 48 76 42 72 22Z', '#72E5A8', '#35B27A', 3))
icon('cookie', AMBER)(lambda l, m, p: P('M60 17C66 17 72 18 76 20C72 30 80 38 88 36C86 46 94 52 103 52C106 80 86 103 60 103C36 103 17 84 17 60C17 36 36 17 60 17Z', '#FFD9A8', '#B57A3C') + ''.join(C(x, y, r, '#8A5522') for x, y, r in ((42, 42, 7), (68, 58, 6), (38, 72, 6), (62, 82, 7), (82, 76, 5))) + C(98, 24, 5, '#FFD9A8', '#B57A3C', 3))
icon('key', AMBER)(lambda l, m, p: S('M62 58L102 98M88 84L76 96M100 96L90 106', l, 10) + C(44, 40, 28, SUN, l) + C(38, 34, 9, WHITE, l, 4))
icon('shield', GREEN)(lambda l, m, p: P('M60 12L98 26V56C98 80 82 98 60 108C38 98 22 80 22 56V26Z', p, l) + P('M60 24L86 34V56C86 74 76 87 60 95C44 87 34 74 34 56V34Z', m) + S('M46 58L56 69L76 47', WHITE, 8))
icon('ticket', RED)(lambda l, m, p: P('M14 34H106V50C94 50 94 70 106 70V86H14V70C26 70 26 50 14 50Z', m, l) + S('M78 40V46M78 57V63M78 74V80', WHITE, 4) + P(star_path(48, 61, 15, 7), WHITE))
icon('tag', AMBER)(lambda l, m, p: P('M18 24C18 21 21 18 24 18H60L104 62L62 104L18 60Z', m, l) + C(38, 38, 8, WHITE, l, 4) + S('M56 66L76 66M66 56V76', WHITE, 5.5))
icon('cart', TEAL)(lambda l, m, p: S('M12 20H26L40 76H88', l, 6.5) + P('M30 34H106L94 66H38Z', m, l) + C(46, 94, 9, INK) + C(84, 94, 9, INK))
icon('magic', PURPLE)(lambda l, m, p: S('M22 100L74 46', l, 12) + S('M22 100L40 81', INK, 12) + S('M72 48L80 40', WHITE, 8) + C(92, 24, 8, SUN) + C(62, 20, 5, '#FF9B9B') + C(100, 56, 5, '#72E5A8') + C(80, 14, 3, m) + C(104, 36, 3, m))
icon('info', BLUE)(lambda l, m, p: C(60, 60, 43, p, l) + C(60, 38, 7, l) + S('M60 56V84', l, 11))
icon('bug', RED)(lambda l, m, p: S('M34 54L16 44M32 72H12M36 90L20 102M86 54L104 44M88 72H108M84 90L100 102M48 30L38 16M72 30L82 16', INK, 5) + C(60, 40, 18, INK) + P('M60 40C82 40 94 54 92 74C90 94 76 106 60 106C44 106 30 94 28 74C26 54 38 40 60 40Z', m, l) + S('M60 44V104', l, 4) + C(46, 62, 6, l) + C(74, 62, 6, l) + C(46, 84, 6, l) + C(74, 84, 6, l) + face(60, 34, WHITE, 8, False))
icon('hat', AMBER)(lambda l, m, p: P('M14 70C30 86 90 86 106 70C110 90 90 100 60 100C30 100 10 90 14 70Z', m, '#B57A3C') + P('M34 72L40 30C42 20 52 24 60 28C68 24 78 20 80 30L86 72C70 80 50 80 34 72Z', '#FFD9A8', '#B57A3C') + S('M36 64C52 71 68 71 84 64', '#FF7272', 7))
icon('glasses', BLUE)(lambda l, m, p: C(34, 66, 21, p, l, 6.5) + C(86, 66, 21, p, l, 6.5) + S('M55 62Q60 56 65 62M14 60L20 38M106 60L100 38', l, 6.5) + S('M24 62Q28 54 36 54M76 62Q80 54 88 54', WHITE, 4))
icon('pawn', SLATE)(lambda l, m, p: C(60, 34, 19, p, l) + P('M46 56H74L70 62C70 76 76 82 84 88H36C44 82 50 76 50 62Z', m, l) + R(26, 88, 68, 15, 7, p, l))
icon('scales', AMBER)(lambda l, m, p: S('M60 22V96M28 34H92', l, 6.5) + S('M28 34L14 64M28 34L42 64M92 34L78 64M92 34L106 64', l, 3.5) + P('M12 64H44C44 80 12 80 12 64ZM76 64H108C108 80 76 80 76 64Z', m, l, 4.5) + R(38, 94, 44, 11, 5, p, l, 4.5) + C(60, 22, 8, SUN, l, 4))
icon('ban', RED)(lambda l, m, p: C(60, 60, 42, p, l) + S('M31 31L89 89', l, 10) + C(60, 60, 42, 'none', l, 10))
icon('gavel', PURPLE)(lambda l, m, p: S('M62 58L24 98', '#B57A3C', 12) + P('M56 20L98 62L82 78L40 36Z', m, l) + S('M64 14L104 54M34 44L74 84', l, 8) + R(56, 94, 48, 11, 5, p, l, 4.5))
icon('copyright', TEAL)(lambda l, m, p: C(60, 60, 43, p, l) + S('M76 46C62 32 40 40 40 60C40 80 62 88 76 74', l, 9))
icon('handshake', AMBER)(lambda l, m, p: P('M10 40L28 34L42 72L24 82Z', '#72C6FF', '#40A5E5', 4.5) + P('M110 40L92 34L78 72L96 82Z', '#FF9B9B', '#FF7272', 4.5) + P('M32 42L54 36L68 42L88 42L84 70L66 88C60 94 52 90 50 84L34 68Z', '#FFE0BD', '#B57A3C') + S('M56 38L46 52C50 60 58 60 66 50L84 68M56 72L66 82M66 64L76 74', '#B57A3C', 4))
icon('database', CYAN)(lambda l, m, p: P('M22 28V92C22 108 98 108 98 92V28', p, l) + S('M22 50C22 66 98 66 98 50M22 72C22 88 98 88 98 72', l, 5) + shape('ellipse', m, l, 5.5, cx=60, cy=28, rx=38, ry=14) + C(80, 62, 3.5, SUN) + C(80, 84, 3.5, SUN))
icon('paper-plane', BLUE)(lambda l, m, p: P('M12 54L106 16L84 100L56 76Z', p, l) + P('M56 76L106 16L42 68L46 100Z', m, l, 4.5))
icon('chat', TEAL)(lambda l, m, p: P('M26 20H94C102 20 108 26 108 34V70C108 78 102 84 94 84H56L30 104L34 84H26C18 84 12 78 12 70V34C12 26 18 20 26 20Z', p, l) + C(38, 52, 7, m) + C(60, 52, 7, l) + C(82, 52, 7, m))
icon('lock', AMBER)(lambda l, m, p: S('M40 58V40C40 14 80 14 80 40V58', '#7C8798', 10) + R(24, 54, 72, 50, 12, m, l) + C(60, 74, 8, '#7A4E0B') + S('M60 76V88', '#7A4E0B', 7))
icon('search', BLUE)(lambda l, m, p: S('M72 72L100 100', '#B57A3C', 13) + C(50, 50, 33, p, l, 8) + S('M34 46Q36 34 48 32', m, 6))
icon('sunrise', AMBER)(lambda l, m, p: P('M28 82C28 40 92 40 92 82Z', SUN, l) + face(60, 67, '#7A4E0B', 9) + S('M60 22V33M24 38L33 46M96 38L87 46M14 66H23M106 66H97', l, 6) + S('M16 84H104M30 98H90', '#40A5E5', 6))
icon('owl', PURPLE)(lambda l, m, p: P('M26 20L46 30C55 27 65 27 74 30L94 20V68C94 90 79 104 60 104C41 104 26 90 26 68Z', m, l) + C(45, 54, 15, WHITE, l, 4) + C(75, 54, 15, WHITE, l, 4) + C(45, 55, 5.5, INK) + C(75, 55, 5.5, INK) + P('M53 68H67L60 80Z', SUN, '#E5A840', 3) + S('M46 88Q52 93 57 88M63 88Q68 93 74 88', p, 4))


def component(name):
    return ''.join(w.capitalize() for w in name.split('-')) + 'Art'


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, body in ICONS.items():
        (OUT / f'{name}.svg').write_text(
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="9 9 102 102" width="120" height="120">{body}</svg>\n')
    exports = '\n'.join(f"export const {component(n)} = art('icons/{n}');" for n in ICONS)
    MODULE.write_text(
        "// The site's picture icons. Written by scripts/make_icons.py: change the art\n"
        "// there and run it again.\nimport art from './art';\n\n" + exports + '\n')
    print(len(ICONS), 'icons')


if __name__ == '__main__':
    main()
