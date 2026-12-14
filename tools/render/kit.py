"""Small Blender (bpy) toolkit for BizForge concept renders. All assets are procedurally
generated here → owned by BizForge, no third-party image licence involved."""
import bpy, math, mathutils

def reset(w=2000, h=1250, samples=96):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = "CYCLES"; s.cycles.device = "CPU"; s.cycles.samples = samples
    s.cycles.use_denoising = True
    s.render.resolution_x, s.render.resolution_y = w, h
    s.view_settings.view_transform = "AgX"; s.view_settings.look = "AgX - Medium High Contrast" if False else "None"
    s.cycles.max_bounces = 8; s.cycles.transmission_bounces = 8
    s.render.film_transparent = False
    world = bpy.data.worlds.new("W"); s.world = world; world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[1].default_value = 0.15
    return s

def mat(name, color=(0.8,0.8,0.8), rough=0.5, metal=0.0, trans=0.0, ior=1.45, coat=0.0, sss=0.0, alpha=1.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    b.inputs["Transmission Weight"].default_value = trans; b.inputs["IOR"].default_value = ior
    b.inputs["Coat Weight"].default_value = coat
    b.inputs["Subsurface Weight"].default_value = sss
    b.inputs["Alpha"].default_value = alpha
    return m

def _obj(nt, stretch=(1,1,1)):
    """Object-space coordinates (texture scale = per metre), optionally stretched (veins/streaks)."""
    tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = stretch
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"]); return mp.outputs["Vector"]

def bump(m, scale=40.0, strength=0.15, detail=8.0):
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = scale; n.inputs["Detail"].default_value = detail
    nt.links.new(_obj(nt), n.inputs["Vector"])
    bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = strength
    nt.links.new(n.outputs["Fac"], bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    return m

def stone_color(m, c1, c2, scale=6.0, stretch=(1,1,1)):
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = scale; n.inputs["Detail"].default_value = 12
    n.inputs["Distortion"].default_value = 0.4; nt.links.new(_obj(nt, stretch), n.inputs["Vector"])
    r = nt.nodes.new("ShaderNodeValToRGB")
    r.color_ramp.elements[0].color = (*c1, 1); r.color_ramp.elements[1].color = (*c2, 1)
    nt.links.new(n.outputs["Fac"], r.inputs["Fac"]); nt.links.new(r.outputs["Color"], b.inputs["Base Color"])
    return m

def pores(m, scale=60.0, strength=0.5):
    """Travertine-like pits: voronoi F1 → bump."""
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    v = nt.nodes.new("ShaderNodeTexVoronoi"); v.inputs["Scale"].default_value = scale
    nt.links.new(_obj(nt, (1, 1, 4)), v.inputs["Vector"])
    r = nt.nodes.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = 0.0; r.color_ramp.elements[1].position = 0.12
    nt.links.new(v.outputs["Distance"], r.inputs["Fac"])
    bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = strength
    nt.links.new(r.outputs["Color"], bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    return m

def assign(o, m):
    o.data.materials.clear(); o.data.materials.append(m); return o

def smooth(o, sub=2, bevel=None):
    if bevel:
        md = o.modifiers.new("bev", "BEVEL"); md.width = bevel; md.segments = 6
    if sub:
        md = o.modifiers.new("sub", "SUBSURF"); md.levels = sub; md.render_levels = sub
    for p in o.data.polygons: p.use_smooth = True
    return o

def cyc(color=(0.92,0.9,0.87), rough=0.8, size=30, wall_y=6.0):
    """Infinite curved backdrop (cyclorama)."""
    bpy.ops.mesh.primitive_plane_add(size=size, location=(0, 0, 0))
    floor = bpy.context.object
    bpy.ops.mesh.primitive_plane_add(size=size, location=(0, wall_y, size/2), rotation=(math.radians(90),0,0))
    wall = bpy.context.object
    m = mat("bg", color, rough); assign(floor, m); assign(wall, m)
    return floor, wall

def area(loc, rot, size=4, power=800, color=(1,0.97,0.93), shape="RECTANGLE", size_y=None):
    bpy.ops.object.light_add(type="AREA", location=loc, rotation=[math.radians(a) for a in rot])
    l = bpy.context.object; l.data.energy = power; l.data.color = color; l.data.shape = shape
    l.data.size = size
    if size_y: l.data.size_y = size_y
    return l

def sun(rot, strength=3.0, angle=2.0, color=(1,0.95,0.88)):
    bpy.ops.object.light_add(type="SUN", rotation=[math.radians(a) for a in rot])
    l = bpy.context.object; l.data.energy = strength; l.data.angle = math.radians(angle); l.data.color = color
    return l

def camera(loc, target, lens=85, fstop=None, focus=None):
    bpy.ops.object.camera_add(location=loc); c = bpy.context.object
    d = mathutils.Vector(target) - c.location
    c.rotation_euler = d.to_track_quat("-Z", "Y").to_euler(); c.data.lens = lens
    if fstop:
        c.data.dof.use_dof = True; c.data.dof.aperture_fstop = fstop
        c.data.dof.focus_distance = focus or d.length
    bpy.context.scene.camera = c; return c

def lathe(name, profile, segments=96):
    """Revolve a (r, z) profile around Z → bottles, jars, bowls."""
    verts, faces = [], []
    n = len(profile)
    for i in range(segments):
        a = 2*math.pi*i/segments
        for r, z in profile: verts.append((r*math.cos(a), r*math.sin(a), z))
    for i in range(segments):
        j = (i+1) % segments
        for k in range(n-1):
            faces.append((i*n+k, j*n+k, j*n+k+1, i*n+k+1))
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update()
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    for p in me.polygons: p.use_smooth = True
    return o

def gobo(loc, rot, size=6, kind="leaves", density=7.0, tilt=0.0, window=(2.0, 3.0)):
    """Shadow-casting plane with procedural holes (window blinds / leaves)."""
    bpy.ops.mesh.primitive_plane_add(size=size, location=loc, rotation=[math.radians(a) for a in rot])
    o = bpy.context.object
    m = bpy.data.materials.new("gobo"); m.use_nodes = True; nt = m.node_tree
    out = nt.nodes["Material Output"]; nt.nodes.remove(nt.nodes["Principled BSDF"])
    co = _obj(nt)
    tr = nt.nodes.new("ShaderNodeBsdfTransparent"); df = nt.nodes.new("ShaderNodeBsdfDiffuse"); mix = nt.nodes.new("ShaderNodeMixShader")
    if kind == "branch":
        # elongated leaves (stretched voronoi cells) masked by large clusters → branch-like shadows
        mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (1, 1.7, 1)
        mp.inputs["Rotation"].default_value = (0, 0, math.radians(35)); nt.links.new(co, mp.inputs["Vector"])
        v = nt.nodes.new("ShaderNodeTexVoronoi"); v.inputs["Scale"].default_value = density; v.inputs["Randomness"].default_value = 0.9
        nt.links.new(mp.outputs["Vector"], v.inputs["Vector"])
        leaf = nt.nodes.new("ShaderNodeValToRGB"); leaf.color_ramp.elements[0].position = 0.34; leaf.color_ramp.elements[1].position = 0.40
        nt.links.new(v.outputs["Distance"], leaf.inputs["Fac"])          # 0 inside leaf, 1 outside
        n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 0.35; n.inputs["Detail"].default_value = 1
        nt.links.new(co, n.inputs["Vector"])
        cl = nt.nodes.new("ShaderNodeValToRGB"); cl.color_ramp.elements[0].position = 0.42; cl.color_ramp.elements[1].position = 0.56
        nt.links.new(n.outputs["Fac"], cl.inputs["Fac"])                  # 0 = inside cluster
        mx = nt.nodes.new("ShaderNodeMath"); mx.operation = "MAXIMUM"
        nt.links.new(leaf.outputs["Color"], mx.inputs[0]); nt.links.new(cl.outputs["Color"], mx.inputs[1])
        fac = mx.outputs[0]
    elif kind == "window":
        # opaque plane with one window opening (wx × wy metres) crossed by slats → a patch of striped light
        sep = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(co, sep.inputs[0])
        def inside(axis, half):
            ab = nt.nodes.new("ShaderNodeMath"); ab.operation = "ABSOLUTE"; nt.links.new(sep.outputs[axis], ab.inputs[0])
            lt = nt.nodes.new("ShaderNodeMath"); lt.operation = "LESS_THAN"; lt.inputs[1].default_value = half
            nt.links.new(ab.outputs[0], lt.inputs[0]); return lt.outputs[0]
        mul = nt.nodes.new("ShaderNodeMath"); mul.operation = "MULTIPLY"
        nt.links.new(inside(0, window[0]/2), mul.inputs[0]); nt.links.new(inside(1, window[1]/2), mul.inputs[1])
        w = nt.nodes.new("ShaderNodeTexWave"); w.inputs["Scale"].default_value = density; w.inputs["Distortion"].default_value = 0
        w.wave_profile = "SAW"; nt.links.new(co, w.inputs["Vector"])
        slat = nt.nodes.new("ShaderNodeMath"); slat.operation = "GREATER_THAN"; slat.inputs[1].default_value = 0.28
        nt.links.new(w.outputs["Fac"], slat.inputs[0])
        m2 = nt.nodes.new("ShaderNodeMath"); m2.operation = "MULTIPLY"
        nt.links.new(mul.outputs[0], m2.inputs[0]); nt.links.new(slat.outputs[0], m2.inputs[1]); fac = m2.outputs[0]
    elif kind == "blinds":
        w = nt.nodes.new("ShaderNodeTexWave"); w.inputs["Scale"].default_value = density; w.inputs["Distortion"].default_value = 0
        mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Rotation"].default_value = (0, 0, math.radians(tilt))
        nt.links.new(co, mp.inputs["Vector"]); nt.links.new(mp.outputs["Vector"], w.inputs["Vector"])
        ramp = nt.nodes.new("ShaderNodeValToRGB"); ramp.color_ramp.elements[0].position = 0.45; ramp.color_ramp.elements[1].position = 0.55
        nt.links.new(w.outputs["Fac"], ramp.inputs["Fac"]); fac = ramp.outputs["Color"]
    else:
        v = nt.nodes.new("ShaderNodeTexVoronoi"); v.inputs["Scale"].default_value = density
        n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = density*0.35; n.inputs["Detail"].default_value = 3
        nt.links.new(co, v.inputs["Vector"]); nt.links.new(co, n.inputs["Vector"])
        add = nt.nodes.new("ShaderNodeMath"); add.operation = "ADD"
        nt.links.new(v.outputs["Distance"], add.inputs[0]); nt.links.new(n.outputs["Fac"], add.inputs[1])
        ramp = nt.nodes.new("ShaderNodeValToRGB"); ramp.color_ramp.elements[0].position = 0.80; ramp.color_ramp.elements[1].position = 0.86
        nt.links.new(add.outputs[0], ramp.inputs["Fac"]); fac = ramp.outputs["Color"]
    nt.links.new(fac, mix.inputs["Fac"]); nt.links.new(df.outputs[0], mix.inputs[1]); nt.links.new(tr.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs["Surface"])
    o.data.materials.append(m); o.visible_camera = False
    return o

def sun_gobo(rot, target=(0,0,0.5), dist=5.0, size=14, kind="leaves", density=3.0, tilt=0.0, window=(2.0, 3.0), spin=0.0):
    """Gobo plane placed on the sun ray through target, facing the sun."""
    from mathutils import Euler, Vector
    d = Euler([math.radians(a) for a in rot]).to_matrix() @ Vector((0,0,-1))
    loc = Vector(target) - d*dist
    g = gobo(tuple(loc), rot, size=size, kind=kind, density=density, tilt=tilt, window=window)
    g.rotation_mode = "XYZ"; g.rotation_euler.rotate_axis("Z", math.radians(spin)); return g

def render(path):
    bpy.context.scene.render.filepath = path
    bpy.context.scene.render.image_settings.file_format = "PNG"
    bpy.ops.render.render(write_still=True)

def wrap_text(text, font, size, radius, z, center=(0,0,0), color=(0.15,0.14,0.13), depth=0.0006, tracking=0.0, align="CENTER", rough=0.6):
    """Text printed on a cylindrical surface (label): text mesh bent around Z with SimpleDeform."""
    import os
    cu = bpy.data.curves.new("t", "FONT"); cu.body = text
    cu.font = bpy.data.fonts.load(os.path.join(os.path.dirname(__file__), "fonts", font))
    cu.size = size; cu.extrude = depth; cu.space_character = 1 + tracking
    cu.align_x = align; cu.align_y = "CENTER"
    o = bpy.data.objects.new("txt", cu); bpy.context.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.convert(target="MESH")
    o = bpy.context.object
    # text lies in XY; stand it up facing -Y, move onto the cylinder surface
    o.rotation_euler = (math.radians(90), 0, 0); bpy.ops.object.transform_apply(rotation=True)
    o.location = (0, -radius, 0); bpy.ops.object.transform_apply(location=True)
    # bend each vertex around Z: x → arc length on radius
    for v in o.data.vertices:
        r = -v.co.y; a = v.co.x / radius
        v.co.x, v.co.y = r*math.sin(a), -r*math.cos(a)
    o.location = (center[0], center[1], center[2] + z)
    assign(o, mat("ink", color, rough)); return o
