"""Mộc (concept Vietnamese tasting room) — table flat lay. Usage: python restaurant.py -- W H out.png [hero|bowl]"""
import sys, math, random, bpy
sys.path.insert(0, "/home/user/BizForge-AI/tools/render"); from kit import *
a = sys.argv[sys.argv.index("--")+1:]; W, H, OUT = int(a[0]), int(a[1]), a[2]; VAR = a[3] if len(a) > 3 else "hero"
random.seed(3)
s = reset(W, H, samples=160); s.view_settings.look = "AgX - Medium High Contrast"
# table: pale ash wood (stretched noise grain)
wood = bump(stone_color(mat("ash", rough=0.55), (0.80,0.70,0.58), (0.70,0.58,0.45), 3.0, stretch=(1,14,1)), 120, 0.06)
bpy.ops.mesh.primitive_cube_add(location=(0,-1.5,-0.02)); tb = bpy.context.object; tb.scale=(4,4.5,0.02); bpy.ops.object.transform_apply(scale=True); assign(tb, wood)
fl, wall = cyc(color=(0.86,0.83,0.78), rough=0.95, wall_y=3.0); wall.visible_shadow = False; fl.hide_render = True   # rice-paper wall, no shadow
# lacquer tray (deep cinnabar)
lac = mat("lacquer", (0.11,0.012,0.009), rough=0.3, coat=0.8)
bpy.ops.mesh.primitive_cube_add(location=(0.1, 0.05, 0.03)); t = bpy.context.object; t.scale = (0.95, 0.62, 0.025)
bpy.ops.object.transform_apply(scale=True); smooth(assign(t, lac), sub=2, bevel=0.06)
T = 0.056
cel = bump(mat("celadon", (0.55,0.64,0.56), rough=0.15, coat=0.5, sss=0.1), 30, 0.02)
white = mat("porcelain", (0.92,0.91,0.88), rough=0.15, coat=0.5)
def bowl(name, at, R, Hh, m):
    b = lathe(name, [(0,0),(R*0.42,0),(R*0.45,0.012),(R*0.98,Hh*0.9),(R,Hh),(R*0.95,Hh),(R*0.93,Hh*0.92),(R*0.4,0.03),(0,0.03)])
    assign(b, m); b.location = at; return b
# rice bowl with grains
RB = (-0.32, 0.12, T); bowl("rice_bowl", RB, 0.30, 0.20, cel)
dome = lathe("dome", [(0,0.245),(0.12,0.23),(0.22,0.18),(0.25,0.155),(0,0.155)]); dome.location = RB
grain_m = mat("rice", (0.94,0.92,0.87), rough=0.3, sss=0.5)
grain_m.node_tree.nodes["Principled BSDF"].inputs["Subsurface Radius"].default_value = (1.0, 0.85, 0.6)
grain_m.node_tree.nodes["Principled BSDF"].inputs["Subsurface Scale"].default_value = 0.01
assign(dome, mat("ricebase", (0.80,0.78,0.72), rough=0.6))
import bmesh
bm = bmesh.new(); tmpl = bmesh.new(); bmesh.ops.create_uvsphere(tmpl, u_segments=10, v_segments=6, radius=0.011)
base = [v.co.copy() for v in tmpl.verts]; faces = [[v.index for v in f.verts] for f in tmpl.faces]
from mathutils import Matrix, Vector
def dome_z(r): return 0.165 + 0.10*max(0.0, 1-(r/0.24)**2)**0.7
for i in range(8500):
    rr = 0.235*math.sqrt(random.random()); th = random.uniform(0, 6.283)
    x, y = rr*math.cos(th), rr*math.sin(th); z = dome_z(rr) - random.uniform(0, 0.018)
    M = Matrix.Translation((x, y, z)) @ (Matrix.Rotation(random.uniform(0,6.28),4,"Z") @ Matrix.Rotation(random.uniform(-0.6,0.6),4,"X")) @ Matrix.Diagonal((1.0, 0.42, 0.40, 1)) @ Matrix.Scale(random.uniform(0.85,1.15), 4)
    vs = [bm.verts.new(M @ co) for co in base]
    for f in faces: bm.faces.new([vs[k] for k in f])
me = bpy.data.meshes.new("rice"); bm.to_mesh(me); rice = bpy.data.objects.new("rice", me); bpy.context.collection.objects.link(rice)
for p in me.polygons: p.use_smooth = True
assign(rice, grain_m); rice.location = RB
# tea cup + tea
TC = (0.30, 0.34, T); c = lathe("cup", [(0,0),(0.08,0),(0.085,0.01),(0.12,0.10),(0.115,0.10),(0.075,0.015),(0,0.015)]); assign(c, white); c.location = TC
tea = lathe("tea", [(0,0.075),(0.108,0.075)]); assign(tea, mat("tea", (0.80,0.50,0.12), rough=0.0, trans=0.95, ior=1.33)); tea.location = TC
# sauce dish
SD = (0.42, -0.05, T); bowl("sauce", SD, 0.11, 0.035, white)
soy = lathe("soy", [(0,0.034),(0.095,0.034)]); assign(soy, mat("soy", (0.08,0.03,0.01), rough=0.02, coat=1.0)); soy.location = SD
# chopsticks on a ceramic rest (laid off the tray)
dark = mat("ebony", (0.10,0.07,0.05), rough=0.35, coat=0.4)
bpy.ops.mesh.primitive_cube_add(location=(0.72, 0.25, T+0.015)); rest = bpy.context.object; rest.scale = (0.035, 0.07, 0.015)
bpy.ops.object.transform_apply(scale=True); smooth(assign(rest, white), sub=2, bevel=0.01)
for dx in (-0.018, 0.018):
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.014, radius2=0.007, depth=0.9, location=(0.72+dx, -0.05, T+0.035))
    ch = bpy.context.object; ch.rotation_euler = (math.radians(90), 0, math.radians(dx*40)); smooth(assign(ch, dark), sub=0)
SUN = (35, 0, 120)
sun(SUN, strength=5.0, angle=4.0, color=(1.0,0.88,0.72))
area((-3, -3, 2.5), (60, 0, -45), size=5, power=110, color=(1.0,0.95,0.9))
if VAR == "hero":
    camera((-0.05, -1.75, 0.95), (0.05, 0.02, 0.12), lens=55, fstop=3.5)
else:
    camera((-0.25, -1.25, 0.62), (-0.32, 0.12, 0.17), lens=85, fstop=2.2)
render(OUT)
