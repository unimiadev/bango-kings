import { chapterPhase, focusAt } from './ingredientFocus.js';
import * as T from 'three';

const clamp = T.MathUtils.clamp;
const smooth = (x) => { const t = clamp(x, 0, 1); return t*t*(3-2*t); };

// A revolved food profile with small surface variations and baked color variation.
function profile(rings, colors, grit = .01, lobes = 3) {
  const geo = new T.LatheGeometry(rings.map(([r,y]) => new T.Vector2(r,y)), 112);
  const pos = geo.attributes.position;
  const tones = [];
  const color = new T.Color();
  for (let i=0; i<pos.count; i++) {
    const row = i % rings.length;
    const x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i), a=Math.atan2(z,x);
    const wave=Math.sin(a*lobes+.3)*.018+Math.cos(a*7)*.012;
    const grain=Math.sin(x*59+y*23)*Math.cos(z*49-x*7);
    const radius=1+wave+grain*grit;
    pos.setXYZ(i,x*radius,y+grain*grit,z*radius);
    color.set(colors[row]).multiplyScalar(1+grain*(.065+grit*3));
    tones.push(color.r,color.g,color.b);
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(tones,3));
  geo.computeVertexNormals();
  return new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.76,side:T.DoubleSide}));
}

// Tileable baked pores add texture without extra meshes or a per-frame shader pass.
function foodTexture(meat) {
  const tile = document.createElement('canvas');
  tile.width = tile.height = 256;
  const ctx = tile.getContext('2d');
  ctx.fillStyle = '#faf4e9';
  ctx.fillRect(0, 0, 256, 256);
  let seed = 821;
  const random = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 8600; i++) {
    const x = random()*256, y = random()*256, radius = .2 + random()*(meat ? 2 : .9);
    ctx.fillStyle = random()>.22 ? (meat ? '#4b321f6b' : '#a3754332') : '#fff5d882';
    ctx.beginPath();
    ctx.ellipse(x,y,radius,radius*.65,random()*Math.PI,0,Math.PI*2);
    ctx.fill();
  }
  const texture = new T.CanvasTexture(tile);
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.repeat.set(4,1);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}
function makeBurger() {
  const layers=Array.from({length:6},()=>new T.Group());
  const [base,patty,cheese,tomato,leaf,top]=layers;
  base.add(profile([[0,-.86],[1,-.86],[1.24,-.78],[1.29,-.59],[1.24,-.5],[0,-.49]],['#915020','#ac5a23','#e28b3c','#f1b86b','#edc789','#ce913e']));
  patty.add(profile([[0,-.54],[1.17,-.55],[1.31,-.49],[1.36,-.38],[1.31,-.22],[1.16,-.17],[0,-.17]],['#32170e','#411d0d','#69331a','#4d2514','#834323','#532811','#572913'],.047,9));
  const sheet=new T.PlaneGeometry(2.17,2.17,36,36);
  sheet.rotateX(-Math.PI/2);
  const p=sheet.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i);
    p.setY(i,-.106-.59*Math.max(0,Math.hypot(x,z)-1.02)+.026*Math.sin(3*x+5*z));
  }
  sheet.computeVertexNormals();
  const slice=new T.Mesh(sheet,new T.MeshStandardMaterial({color:0xffb21c,side:T.DoubleSide,roughness:.44}));
  slice.rotation.y=.24; cheese.add(slice);
  for(let i=0;i<3;i++){
    const piece=profile([[0,-.12],[.64,-.12],[.7,-.08],[.69,.025],[.65,.05],[0,.05]],['#a92713','#ad2711','#ca3216','#e5431e','#fa5c31','#de4021']);
    const a=i*2.094+.3;piece.position.set(.61*Math.cos(a),i*.017,.61*Math.sin(a));tomato.add(piece);
  }
  for(let i=0;i<8;i++){
    const leafGeo=new T.CircleGeometry(.74,70,0,Math.PI*2);
    leafGeo.rotateX(-Math.PI/2);
    const lp=leafGeo.attributes.position;
    for(let j=1;j<lp.count;j++){
      const x=lp.getX(j),z=lp.getZ(j),a=Math.atan2(z,x);
      const fold=Math.sin(a*8+i)*.07+Math.cos(a*15)*.035;
      lp.setXYZ(j,x*(1+fold),.08+fold*1.65,z*(1+fold));
    }
    leafGeo.computeVertexNormals();
    const mesh=new T.Mesh(leafGeo,new T.MeshStandardMaterial({color:[0x81a12e,0x669328,0x99af37][i%3],side:T.DoubleSide,roughness:.67}));
    const a=i*Math.PI/4;mesh.position.set(.62*Math.cos(a),.08+i*.006,.62*Math.sin(a));mesh.rotation.y=a;leaf.add(mesh);
  }
  const rings=[[0,.21],[1.19,.21],[1.31,.26]],colors=['#edb573','#f5c88a','#efac5e'];
  for(let i=0;i<=28;i++){
    const t=i/28*Math.PI/2;
    rings.push([1.32*Math.cos(t),.33+.69*Math.sin(t)]);
    colors.push(new T.Color('#e9a051').lerp(new T.Color('#be6123'),Math.sin(t)*.92).getStyle());
  }
  top.add(profile(rings,colors,.005));
  const seeds=new T.InstancedMesh(new T.SphereGeometry(1,9,6),new T.MeshStandardMaterial({color:0xffdda0}),85);
  const dummy=new T.Object3D();
  for(let i=0;i<85;i++){
    const a=i*2.39996,r=Math.sqrt((i+.55)/85)*.96;
    dummy.position.set(1.32*r*Math.cos(a),.346+.69*Math.sqrt(1-r*r),1.32*r*Math.sin(a));
    dummy.rotation.set(-r*.58*Math.sin(a),a+i,r*.58*Math.cos(a));
    dummy.scale.set(.067,.017,.027);dummy.updateMatrix();seeds.setMatrixAt(i,dummy.matrix);
  }
  top.add(seeds);
  for (const group of [base, patty, top]) {
    const material = group.children[0].material;
    const texture = foodTexture(group === patty);
    material.map = texture;
    material.bumpMap = texture;
    material.bumpScale = group === patty ? .045 : .014;
  }
  return layers;
}

export function mountBurger(canvas,stage,chapters) {
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(31,1,.1,50);
  const stack=new T.Group(),layers=makeBurger();
  stack.add(...layers);scene.add(stack);
  scene.add(new T.HemisphereLight(0xfff2d8,0xd6a47b,1.85));
  const key=new T.DirectionalLight(0xfff2df,2.4);key.position.set(-4,6,5);scene.add(key);
  const rim=new T.DirectionalLight(0xffda9a,1.65);rim.position.set(3,3,-3);scene.add(rim);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0,lean=0,target=0,width=1,height=1;
  function draw(){
    frame=0;
    const phase = chapterPhase(chapters);
    const { from, to, mix } = focusAt(reduced.matches ? 0 : phase);
    const closing=1-smooth(phase-4);
    const gaps=[0,0,0,0,0];
    for(let i=0;i<5;i++) gaps[i]=smooth(phase-(4-i)*.76)*closing;
    const total=gaps.reduce((a,b)=>a+b,0)*.5;
    let lift=-total/2;
    const emphasis = (from.layer !== undefined ? 1-mix : 0) + (to.layer !== undefined ? mix : 0);
    let aimY = .03 * (1-emphasis);
    layers.forEach((layer,i)=>{
      if(i) lift+=gaps[i-1]*.5;
      layer.position.y=reduced.matches?0:lift;
      const weight = (from.layer === i ? 1-mix : 0) + (to.layer === i ? mix : 0);
      const away = (Math.sign(i - (from.layer ?? i)) * (1-mix) + Math.sign(i - (to.layer ?? i)) * mix);
      layer.position.y += away * 1.6;
      layer.scale.setScalar(1 - .22 * (emphasis-weight));
      if (from.layer === i) aimY += (1-mix) * (layer.position.y + from.y * layer.scale.y);
      if (to.layer === i) aimY += mix * (layer.position.y + to.y * layer.scale.y);
      layer.rotation.z=reduced.matches?0:lift*.08;
    });
    lean+=(target-lean)*.16;
    stack.rotation.set(.025,reduced.matches?.36:.36+lean*.43+total*.22,-.07);
    const dist=Math.max(5.95,5.8/(width/height)) * (1 - .18 * emphasis);
    camera.position.set(0,aimY + dist*(.31+.16*emphasis),dist);camera.lookAt(0,aimY,0);
    renderer.render(scene,camera);
    if(Math.abs(target-lean)>.001) schedule();
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(draw);}
  function resize(){width=canvas.clientWidth;height=canvas.clientHeight;if(!width||!height)return;renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();schedule();}
  function move(e){if(e.pointerType==='mouse'&&!reduced.matches){const b=stage.getBoundingClientRect();target=(e.clientX-b.left)/b.width-.5;schedule();}}
  function leave(){target=0;schedule();}
  const observer=new ResizeObserver(resize);observer.observe(canvas);
  window.addEventListener('scroll',schedule,{passive:true});stage.addEventListener('pointermove',move);stage.addEventListener('pointerleave',leave);reduced.addEventListener('change',schedule);
  resize();canvas.dataset.ready='true';
  return ()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);stage.removeEventListener('pointermove',move);stage.removeEventListener('pointerleave',leave);reduced.removeEventListener('change',schedule);scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose();});renderer.dispose();};
}


