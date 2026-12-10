"""Render the site's original kinetic forms to transparent WebP. Build-time art tool only."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-8)


def rotation(ax, ay, az):
    cx, cy, cz = np.cos([ax, ay, az])
    sx, sy, sz = np.sin([ax, ay, az])
    return (np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]])
            @ np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]])
            @ np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]]))


def curve(name, t):
    c, s = np.cos, np.sin
    if name == "knot":
        return np.stack(((2 + .78*c(3*t))*c(2*t), (2 + .78*c(3*t))*s(2*t), .98*s(3*t)), -1)
    if name == "signal":
        return np.stack((2*c(t), 1.7*s(t), .95*s(3*t)), -1)
    if name == "relay":
        return np.stack((2*c(t), 1.25*s(2*t), 1.05*s(t)), -1)
    power = .44 if name == "circuit" else 1
    radius = 1.8 + (.32*c(5*t) if name == "bloom" else 0)
    return np.stack((radius*np.sign(c(t))*abs(c(t))**power,
                     radius*np.sign(s(t))*abs(s(t))**power,
                     .55*s((2 if name == "circuit" else 3)*t)), -1)


def render(name, angles, thickness, twist):
    # Sweep a wide, ribbed band around a closed spatial curve.
    t = np.linspace(.002, 2*np.pi+.002, 420, endpoint=False)
    a = np.linspace(0, 2*np.pi, 144, endpoint=False)
    spine = curve(name, t)
    tangent = unit(np.roll(spine,-1,0) - np.roll(spine,1,0))
    sideways = unit(np.cross(tangent, [0,0,1]))
    up = unit(np.cross(tangent, sideways))
    twist_angle = (.48*np.sin(3*t)+twist*t)[:,None]
    side = sideways*np.cos(twist_angle) + up*np.sin(twist_angle)
    top = up*np.cos(twist_angle) - sideways*np.sin(twist_angle)
    rib = 1 + .047*np.cos(24*a)
    mesh = (spine[:,None,:] + thickness*side[:,None,:]*(rib*np.cos(a))[None,:,None]
            + thickness*.74*top[:,None,:]*(rib*np.sin(a))[None,:,None]) @ rotation(*angles)
    normals = unit(np.cross(np.roll(mesh,-1,0)-np.roll(mesh,1,0),
                            np.roll(mesh,-1,1)-np.roll(mesh,1,1)))
    view = unit([0,0,12]-mesh)
    reflection = 2*np.sum(normals*view,-1,keepdims=True)*normals - view
    # Large strip lights make bright polished edges with dark breaks between flutes.
    light = np.zeros(mesh.shape)
    light[:] = [13,22,36]
    for direction, width, tint in [
            ([-.8,.7,.5], .16,[165,188,207]), ([.7,.6,.25], .065,[185,218,237]),
            ([-.5,-.55,.2],.16,[18,90,190]), ([.8,-.2,-.4],.25,[12,75,169]),
            ([0,.96,-.12],.14,[113,161,201]), ([-.9,.13,-.45],.12,[21,97,186])]:
        distance = 1-np.sum(reflection*unit(direction),-1)
        light += np.exp(-distance/width)[...,None]*tint
    light *= (.84 + .16*(mesh[:,:,2]-mesh[:,:,2].min())/np.ptp(mesh[:,:,2]))[:,:,None]
    rgb = np.clip(light,0,255).astype('uint8')
    xy = mesh[:,:,:2] * (11/(11-mesh[:,:,2:]))
    xy[:,:,1] *= -1
    lo, hi = xy.min((0,1)), xy.max((0,1))
    xy = (xy-(lo+hi)/2) * (1360/max(hi-lo)) + 720
    points = np.stack((xy,np.roll(xy,-1,0),np.roll(np.roll(xy,-1,0),-1,1),np.roll(xy,-1,1)),axis=2)
    centers = (mesh[:,:,2]+np.roll(mesh[:,:,2],-1,0)+np.roll(mesh[:,:,2],-1,1)+np.roll(np.roll(mesh[:,:,2],-1,0),-1,1))/4
    canvas = Image.new('RGBA',(1440,1440))
    draw = ImageDraw.Draw(canvas)
    flat, colors = points.astype(int).reshape(-1,8).tolist(), rgb.reshape(-1,3).tolist()
    for i in centers.ravel().argsort():
        draw.polygon(flat[i],fill=tuple(colors[i]))
    target = Path('src/assets/sculptures')
    target.mkdir(parents=True,exist_ok=True)
    for size, suffix, quality in [(920, '', 87), (420, '-small', 79)]:
        preview = canvas.resize((size, size), Image.Resampling.LANCZOS)
        preview.save(target / (name + suffix + '.webp'), quality=quality, method=6)


if __name__ == '__main__':
    render('knot',(.14,-.31,-.36),.46,1)
    render('circuit',(.56,-.38,.25),.48,1)
    render('bloom',(.13,-.6,.17),.51,2)
    render('signal',(.4,-.38,-.45),.48,2)
    render('relay',(.26,-.3,.73),.48,1)
