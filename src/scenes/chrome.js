import { BufferAttribute, BufferGeometry, Mesh, OrthographicCamera, ShaderMaterial, Vector3, WebGLRenderer } from 'three';

const { sin, cos, PI } = Math;
const tau = PI * 2;

function spine(t, shape) {
  if (shape === 1) return new Vector3(1.54 * cos(t), 1.54 * sin(t), 1.03 * cos(3 * t));
  if (shape === 2) return new Vector3(1.65 * cos(t), 1.25 * sin(2 * t), .91 * sin(t));
  return new Vector3(sin(t) + 1.49 * sin(2*t), cos(t) - 1.49 * cos(2*t), -1.15 * sin(3*t)).multiplyScalar(.855);
}

// Sweep a gently squared ellipse around each closed curve. Cache the
// occlusion from other sections in the mesh so rotation stays inexpensive.
function sculpture(shape) {
  const count = 480, sides = 80;
  const vertices = [], indices = [], shade = [];
  const curve = Array.from({length: count}, (_, i) => spine(tau*i/count,shape));
  for (let i = 0; i < count; i++) {
    const t = tau * i / count;
    const c = curve[i];
    const tangent = curve[(i+1)%count].clone().sub(curve[(i+count-1)%count]).normalize();
    const u = new Vector3(tangent.y, -tangent.x, 0).normalize().applyAxisAngle(tangent, t*2.5+.6*sin(3*t));
    const v = tangent.clone().cross(u);
    // The twist makes two and a half turns. Match opposite vertices at the seam.
    const x = i * sides;
    const y = ((i + 1) % count) * sides;
    const next = k => y + (y === 0 ? (k + sides / 2) % sides : k);
    for (let j = 0; j < sides; j++) {
      const a = tau*j/sides;
      const r = (shape === 1 ? 1.21 : 1) * (.68 + .086*cos(3*t+.4))*(1+.034*cos(4*a));
      const p = c.clone().addScaledVector(u,r*cos(a)).addScaledVector(v,r*.67*sin(a));
      vertices.push(...p.toArray());
      let ao = 0;
      for(let k=0;k<count;k+=8) {
        if(Math.abs(i-k) < 40 || Math.abs(i-k) > count-40) continue;
        const d = p.distanceToSquared(curve[k]);
        ao += 1/(.4+d*d);
      }
      shade.push(Math.exp(-ao*.19));
      const q = (j + 1) % sides;
      indices.push(x+j,x+q,next(j),x+q,next(q),next(j));
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position',new BufferAttribute(new Float32Array(vertices),3));
  geo.setAttribute('shade',new BufferAttribute(new Float32Array(shade),1));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

const vertexShader = `
attribute float shade;
varying vec3 N, P;
varying float ao;
void main() {
  N = normalMatrix * normal;
  P = (modelViewMatrix * vec4(position,1.)).xyz;
  ao = shade;
  gl_Position = projectionMatrix * vec4(P,1.);
}`;

// Procedural studio lights, sampled along the reflected view direction.
const fragmentShader = `
varying vec3 N, P;
varying float ao;
uniform int style;
float strip(float x, float width, float feather) {
  return 1. - smoothstep(width-feather,width+feather,abs(x));
}
void main() {
  vec3 n=normalize(N);
  vec3 r=reflect(normalize(vec3(.085*P.xy,-1.)),n);
  float h=r.y + .48*r.x + .21*sin(4.*r.z+2.*r.x+P.y*.32);
  float f=max(0.,1.-n.z);
  vec3 purple=vec3(.49,.33,1.);
  vec3 cyan=vec3(.42,.89,1.);
  vec3 pink=vec3(1.,.69,.92);
  vec3 ink=vec3(.045,.007,.21);
  vec3 color=mix(purple,pink,smoothstep(-.6,.9,r.x));
  color=mix(color,cyan,smoothstep(-.2,.95,r.z));
  color=mix(color,vec3(.96,.945,1.),smoothstep(.15,.86,h));
  color=mix(color,ink,strip(h+.27,.19,.18));
  color=mix(color,vec3(.22,.08,.74),strip(h+.35,.09,.07));
  color=mix(color,vec3(.92,.9,1.),strip(h+.76,.16,.13));
  color=mix(color,purple,strip(h+1.,.1,.09));
  color=mix(color,ink,strip(h+1.12,.07,.07));
  color=mix(color,cyan,strip(h+.038,.044,.038));
  color+=vec3(.39,.4,.48)*strip(h-.04,.046,.023);
  color+=vec3(.44,.4,.32)*strip(h-.47,.2,.17);
  color=mix(color,vec3(.18,.09,.47),strip(r.x+.86,.052,.045));
  color+=vec3(.72,.75,1.)*strip(r.x+.73,.042,.025);
  color+=vec3(.75,.7,.64)*strip(r.x-.64,.13,.048)*smoothstep(-.7,.1,r.y);
  color=mix(ink,color,ao);
  color+=vec3(.26,.22,.52)*pow(f,2.);
  gl_FragColor=vec4(style == 1 ? mix(color.bgr, color.brg, .75) : (style == 2 ? color.grb : color),1.);
}`;

export function studio(canvas, context) {
  const renderer = new WebGLRenderer({canvas, context, alpha:true, antialias:true});
  const camera = new OrthographicCamera(-3.05,3.05,3.05,-3.05,.01,30);
  camera.position.z = 10;
  const material = new ShaderMaterial({vertexShader,fragmentShader,uniforms:{style:{value:0}}});
  const object = new Mesh(sculpture(0),material);
  const shapes = [object.geometry];

  function paint(shape=0, x=0, y=0, z=0, lift=0) {
    if (!shapes[shape]) shapes[shape] = sculpture(shape);
    object.geometry = shapes[shape];
    material.uniforms.style.value = shape;
    object.rotation.set(x+.11,y-.12,z+(shape===2 ? .72 : .44));
    object.position.y = lift;
    renderer.render(object,camera);
  }
  return {
    paint,
    resize: size => renderer.setSize(size,size,false),
    dispose() {
      shapes.forEach(geo => geo.dispose());
      material.dispose();
      renderer.dispose();
    },
  };
}
