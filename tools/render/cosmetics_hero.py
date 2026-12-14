"""Sương (concept skincare) — hero still life. Usage: python cosmetics_hero.py -- W H out.png [variant]"""
import sys, math, bpy
sys.path.insert(0, "/home/user/BizForge-AI/tools/render"); from kit import *
a = sys.argv[sys.argv.index("--")+1:]; W, H, OUT = int(a[0]), int(a[1]), a[2]; VAR = a[3] if len(a) > 3 else "hero"
s = reset(W, H, samples=160)
s.view_settings.look = "AgX - Medium High Contrast"
cyc(color=(0.80, 0.80, 0.75), rough=0.9, wall_y=3.4)

trav = pores(stone_color(mat("trav", rough=0.7), (0.88,0.84,0.77), (0.74,0.68,0.59), 4.0, stretch=(1,1,9)), 45, 0.6)
def block(x, y, sx, sy, h):
    bpy.ops.mesh.primitive_cube_add(location=(x, y, h/2)); o = bpy.context.object
    o.scale = (sx/2, sy/2, h/2); bpy.ops.object.transform_apply(scale=True); smooth(assign(o, trav), sub=0, bevel=0.012)

def bottle(at, scale=1.0):
    k = scale
    P = lambda pts: [(r*k, z*k) for r, z in pts]
    outer = [(0.0,0.0),(0.30,0.0),(0.33,0.03),(0.34,0.10),(0.34,0.86),(0.31,0.97),(0.18,1.06),(0.12,1.10),(0.12,1.18)]
    inner = [(0.105,1.18),(0.105,1.10),(0.16,1.05),(0.29,0.96),(0.315,0.86),(0.315,0.11),(0.28,0.05),(0.0,0.05)]
    b = lathe("bottle", P(outer+inner)); assign(b, mat("glass", (0.98,0.97,0.96), rough=0.08, trans=1.0, ior=1.5)); b.location = at
    l = lathe("liquid", P([(0.0,0.06),(0.312,0.06),(0.312,0.66),(0.0,0.66)])); assign(l, mat("serum", (1.0,0.80,0.52), rough=0.02, trans=1.0, ior=1.36)); l.location = at
    c = lathe("collar", P([(0,1.16),(0.15,1.16),(0.155,1.2),(0.155,1.36),(0.15,1.38),(0,1.38)])); assign(c, mat("brass", (0.80,0.66,0.48), rough=0.35, metal=1.0)); c.location = at
    u = lathe("bulb", P([(0,1.38),(0.10,1.38),(0.112,1.46),(0.104,1.62),(0.07,1.71),(0.0,1.73)])); assign(u, mat("bulb", (0.86,0.83,0.79), rough=0.6)); u.location = at
    # printed directly on glass (no paper band): more premium
    wrap_text("SƯƠNG", "CormorantGaramond.ttf", 0.14*k, 0.342*k, 0.60*k, at, tracking=0.35)
    wrap_text("SERUM PHỤC HỒI", "BeVietnamPro-Medium.ttf", 0.032*k, 0.342*k, 0.47*k, at, tracking=0.25)
    wrap_text("30 ml", "BeVietnamPro-Regular.ttf", 0.028*k, 0.342*k, 0.16*k, at, tracking=0.1)

def jar(at, k=1.0):
    j = lathe("jar", [(r*k,z*k) for r,z in [(0,0),(0.46,0),(0.5,0.03),(0.5,0.36),(0.46,0.38),(0,0.38)]])
    assign(j, mat("opal", (0.93,0.92,0.90), rough=0.22, trans=0.3, sss=0.35)); j.location = at
    d = lathe("lid", [(r*k,z*k) for r,z in [(0,0.38),(0.48,0.38),(0.5,0.41),(0.5,0.56),(0.47,0.59),(0,0.59)]])
    assign(d, mat("lid", (0.80,0.66,0.48), rough=0.38, metal=1.0)); d.location = at
    wrap_text("SƯƠNG", "CormorantGaramond.ttf", 0.075*k, 0.502*k, 0.20*k, at, tracking=0.35)

# composition: products on the right two-thirds, calm space left for the headline
block(0.55, 0.25, 1.5, 1.1, 0.55); block(1.95, -0.15, 1.3, 1.0, 0.28); block(1.3, 1.3, 1.6, 0.9, 1.25)
bottle((0.55, 0.25, 0.55)); jar((1.95, -0.15, 0.28))
# frosted mist bottle with pump, on the tall back block
M0 = (1.2, 1.3, 1.25)
mb = lathe("mist", [(0,0),(0.2,0),(0.22,0.03),(0.22,0.95),(0.2,1.0),(0.08,1.04),(0,1.04)]); mb.location = M0
assign(mb, mat("frost", (0.94,0.93,0.91), rough=0.45, trans=1.0, ior=1.5))
pm = lathe("pump", [(0,1.04),(0.09,1.04),(0.09,1.16),(0.05,1.18),(0.05,1.26),(0.11,1.27),(0.11,1.34),(0,1.35)]); pm.location = M0
assign(pm, mat("brass2", (0.80,0.66,0.48), rough=0.35, metal=1.0))
wrap_text("SƯƠNG", "CormorantGaramond.ttf", 0.085, 0.222, 0.55, M0, tracking=0.35)
wrap_text("XỊT KHOÁNG", "BeVietnamPro-Medium.ttf", 0.026, 0.222, 0.46, M0, tracking=0.25)
peb = mat("pebble", (0.30,0.29,0.27), rough=0.55)
for (x,y,r) in [(2.75,-0.45,0.11),(2.92,-0.28,0.07)]:
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=(x,y,0.28+r*0.7), segments=48, ring_count=24)
    o = bpy.context.object; o.scale=(1.3,1,0.7); smooth(assign(o, peb), sub=1)

SUN = (50, 0, 55)
sun(SUN, strength=6.0, angle=1.2, color=(1.0,0.89,0.76))
sun_gobo(SUN, target=(1.2,0.6,0.6), dist=2.6, size=16, kind="branch", density=3.6)
area((-4, -3, 3), (60, 0, -50), size=6, power=140, color=(0.86,0.92,1.0))
if VAR == "hero":
    camera((0.3, -7.4, 1.75), (0.3, 0.3, 1.02), lens=50, fstop=5.6)
elif VAR == "cream":
    camera((2.3, -3.6, 1.0), (1.95, -0.15, 0.48), lens=85, fstop=2.8)
elif VAR == "mist":
    camera((1.5, -3.4, 2.2), (1.2, 1.3, 1.85), lens=85, fstop=2.8)
else:   # close-up of the serum
    camera((1.2, -4.9, 1.45), (0.75, 0.25, 1.0), lens=85, fstop=2.8)
render(OUT)
