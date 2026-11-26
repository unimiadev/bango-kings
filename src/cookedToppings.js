import * as T from 'three';

// Each slice follows the same rounded shoulder in burger coordinates, so the
// two layers stay nested even where their square corners hang down the side.
export function cheddarSlice(rotation, height, color) {
  const sheet = new T.BoxGeometry(2.22, .022, 2.22, 56, 1, 56);
  sheet.rotateY(rotation);
  const vertices = sheet.attributes.position;
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i), z = vertices.getZ(i);
    const radius = Math.hypot(x, z);
    const angle = Math.atan2(z, x);
    const shoulder = 1.24 + .015 * Math.sin(3 * angle);
    const overhang = Math.max(0, radius - shoulder);
    const bend = Math.min(overhang / .16, Math.PI / 2);
    const foldedRadius = Math.min(radius, shoulder) + .16 * Math.sin(bend);
    const drop = .16 * (1 - Math.cos(bend)) + Math.max(0, overhang - .16 * Math.PI / 2);
    const skin = vertices.getY(i);
    const scale = (foldedRadius + skin * Math.sin(bend)) / (radius || 1);
    const wrinkle = .006 * Math.sin(5 * x + z) * Math.cos(3 * z);
    vertices.setXYZ(i, x * scale, height + wrinkle - drop + skin * Math.cos(bend), z * scale);
  }
  sheet.computeVertexNormals();
  return new T.Mesh(sheet, new T.MeshStandardMaterial({ color, roughness: .48 }));
}

// Swept lentil-shaped cross sections give the cooked strips a broad, folded
// face and thin edges. All strips share one indexed mesh and one draw call.
export function caramelizedOnions() {
  const positions = [], colors = [], indices = [];
  const dark = new T.Color('#421a09'), amber = new T.Color('#b47537');
  const tone = new T.Color();
  let seed = 483;
  const random = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
  const segments = 38, sides = 10;
  for (let strip = 0; strip < 38; strip++) {
    const azimuth = strip * 2.39996;
    const center = .72 * Math.sqrt(random());
    const cx = center * Math.cos(azimuth), cz = center * Math.sin(azimuth);
    const heading = random() * 2 * Math.PI;
    const length = .67 + .63 * random(), arc = .16 + .25 * random();
    const width = .055 + .067 * random(), phase = 6.28 * random();
    const depth = .275 + .105 * random(), seasoning = random();
    const offset = positions.length / 3;
    for (let j = 0; j <= segments; j++) {
      const t = j / segments, envelope = Math.sin(Math.PI * t);
      const along = length * (t - .5);
      const across = arc * envelope + .085 * Math.sin(7 * t + phase);
      const tangent = heading + Math.atan2(arc * Math.PI * Math.cos(Math.PI * t) + .595 * Math.cos(7 * t + phase), length);
      const x = cx + along * Math.cos(heading) - across * Math.sin(heading);
      const z = cz + along * Math.sin(heading) + across * Math.cos(heading);
      const taper = Math.pow(envelope, .48);
      const twist = .65 * Math.sin(8 * t + phase);
      for (let k = 0; k < sides; k++) {
        const a = 2 * Math.PI * k / sides;
        const u = width * taper * Math.cos(a) * (1 + .18 * Math.sin(11 * t + phase));
        const v = .021 * taper * Math.sin(a);
        const lateral = u * Math.cos(twist) - v * Math.sin(twist);
        positions.push(x - Math.sin(tangent) * lateral,
          depth + .035 * Math.sin(7 * t + phase) + u * Math.sin(twist) + v * Math.cos(twist),
          z + Math.cos(tangent) * lateral);
        const glaze = .16 + .36 * seasoning + .21 * Math.sin(9 * t + phase) + .24 * Math.sin(a) + .12 * envelope;
        tone.copy(dark).lerp(amber, T.MathUtils.clamp(glaze, 0, 1));
        colors.push(tone.r, tone.g, tone.b);
        if (j < segments) {
          const p = offset + j * sides + k, q = offset + j * sides + (k + 1) % sides;
          indices.push(p, p + sides, q, q, p + sides, q + sides);
        }
      }
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return new T.Mesh(geometry, new T.MeshStandardMaterial({ vertexColors: true, roughness: .37 }));
}
