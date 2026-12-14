"""Lặng Spa (concept) — still life. Usage: python spa.py -- W H out.png [hero|stones]"""
import sys, math, random, bpy
sys.path.insert(0, "/home/user/BizForge-AI/tools/render"); from kit import *
a = sys.argv[sys.argv.index("--")+1:]; W, H, OUT = int(a[0]), int(a[1]), a[2]; VAR = a[3] if len(a) > 3 else "hero"
random.seed(7)
s = reset(W, H, samples=160); s.view_settings.look = "AgX - Medium High Contrast"
cyc(color=(0.80, 0.69, 0.56), rough=0.95, wall_y=1.9)          # warm limewash
# limestone counter
top = pores(stone_color(mat("lime", rough=0.6), (0.86,0.82,0.76), (0.78,0.73,0.66), 2.5, stretch=(1,1,1)), 70, 0.25)
bpy.ops.mesh.primitive_cube_add(location=(0.4, -2.6, 0.15)); o = bpy.context.object; o.scale = (3.2, 4.4, 0.15)
bpy.ops.object.transform_apply(scale=True); smooth(assign(o, top), sub=0, bevel=0.02)
Z = 0.30
# folded linen towel (stack of two folds)
lin = mat("linen", (0.93,0.91,0.87), rough=0.95, sss=0.05)
nt = lin.node_tree; w = nt.nodes.new("ShaderNodeTexWave"); w.inputs["Scale"].default_value = 260; w.inputs["Distortion"].default_value = 4
w.bands_direction = "X"; nt.links.new(nt.nodes["Principled BSDF"].inputs["Base Color"].links and None or w.outputs["Fac"], nt.nodes.new("ShaderNodeBump").inputs["Height"]) if False else None
bump(lin, 220, 0.12)
for i, (h, sx) in enumerate([(0.07, 1.25), (0.065, 1.18)]):
    bpy.ops.mesh.primitive_cube_add(location=(-0.35, 0.05, Z + 0.035 + i*0.07)); t = bpy.context.object
    t.scale = (sx/2, 0.45, h/2); t.rotation_euler[2] = math.radians(-6 + i*3); bpy.ops.object.transform_apply(scale=True)
    smooth(assign(t, lin), sub=2, bevel=0.03)
# basalt stones stacked on the towel
bas = bump(mat("basalt", (0.06,0.06,0.055), rough=0.5, coat=0.15), 140, 0.18)
zz = Z + 0.14
for (r, sq, dx) in [(0.26, 0.42, 0.0), (0.21, 0.45, 0.03), (0.16, 0.5, -0.02), (0.11, 0.55, 0.01)]:
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=(-0.35+dx, 0.05, zz + r*sq), segments=64, ring_count=32)
    st = bpy.context.object; st.scale = (1.15, 1.0, sq); st.rotation_euler[2] = random.uniform(0, 3)
    smooth(assign(st, bas), sub=2)
    tx = bpy.data.textures.new("lump", "CLOUDS"); tx.noise_scale = 0.35; tx.noise_depth = 1
    d = st.modifiers.new("disp", "DISPLACE"); d.texture = tx; d.strength = r*0.12; d.mid_level = 0.5
    zz += 2*r*sq*0.93
# stone basin with still water
cer = bump(mat("ceramic", (0.86,0.84,0.80), rough=0.55), 160, 0.05)
bowl = lathe("bowl", [(0,0),(0.3,0),(0.52,0.06),(0.66,0.2),(0.68,0.23),(0.64,0.235),(0.62,0.21),(0.5,0.1),(0.28,0.045),(0,0.045)])
assign(bowl, cer); bowl.location = (0.75, 0.75, Z)
water = lathe("water", [(0,0.17),(0.6,0.17)]); water.location = (0.75, 0.75, Z)
assign(water, mat("water", (0.9,0.95,0.95), rough=0.0, trans=1.0, ior=1.33))
pet = mat("petal", (0.95,0.93,0.88), rough=0.5, sss=0.3)
for (x, y, rz) in [(0.62, 0.62, 20), (0.72, 0.7, 80), (0.9, 0.84, 150)]:
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.07, location=(x, y, Z+0.175), segments=32, ring_count=16)
    p = bpy.context.object; p.scale = (1.0, 0.55, 0.12); p.rotation_euler[2] = math.radians(rz); smooth(assign(p, pet), sub=1)
# a small dark-glass oil bottle
amb = mat("amber", (0.35,0.17,0.06), rough=0.08, trans=1.0, ior=1.5)
ob = lathe("oil", [(0,0),(0.12,0),(0.13,0.02),(0.13,0.34),(0.06,0.42),(0.05,0.47),(0,0.47)]); assign(ob, amb); ob.location = (1.45, 0.25, Z)
cp = lathe("cap", [(0,0.47),(0.055,0.47),(0.055,0.58),(0,0.58)]); assign(cp, mat("wood", (0.42,0.3,0.2), rough=0.6)); cp.location = ob.location
wrap_text("LẶNG", "Newsreader.ttf", 0.06, 0.132, 0.2, ob.location, color=(0.93,0.88,0.8), tracking=0.4)

SUN = (58, 0, 62)
sun(SUN, strength=6.5, angle=0.8, color=(1.0,0.80,0.58))
sun_gobo(SUN, target=(0.3,0.6,0.6), dist=3.0, size=18, kind="window", density=3.2, window=(2.2, 2.6), spin=12)
area((-4, -3, 3), (60, 0, -50), size=6, power=80, color=(1.0,0.9,0.8))
if VAR == "hero":
    camera((0.35, -4.4, 1.05), (0.45, 0.4, 0.62), lens=50, fstop=4.0)
else:
    camera((0.1, -3.6, 0.95), (-0.35, 0.05, 0.68), lens=85, fstop=2.4)
render(OUT)
