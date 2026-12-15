/* AgentGraph hero · living atlas plate, real 3D Facet crystal inside dense agent graph */
(function(){
const stage=document.querySelector('.stage'),cv=document.getElementById('graphCanvas');
if(!stage||!cv||!window.THREE)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.set(0,.4,15.5);
scene.add(new THREE.AmbientLight(0xfff6e0,.95));
const sun=new THREE.DirectionalLight(0xffffff,1.6);sun.position.set(5,8,7);scene.add(sun);
const rim=new THREE.PointLight(0xc8ff1e,26,30);rim.position.set(-6,-3,5);scene.add(rim);
const world=new THREE.Group();world.rotation.x=.1;scene.add(world);

/* ---- Facet crystal: elongated hexagonal bipyramid, flat-shaded vertex colours ---- */
function crystal(){
 const eq=[];for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;eq.push(new THREE.Vector3(Math.cos(a)*1.55,0,Math.sin(a)*1.55))}
 const top=new THREE.Vector3(0,2.65,0),bot=new THREE.Vector3(0,-3.15,0),mid=new THREE.Vector3(0,0,0);
 const topCols=[0xeaffb0,0xc8ff1e,0x9fe800,0xd8ffa0,0xb4f000,0xe2ffb8];
 const botCols=[0x4d7a00,0x639c00,0x3c6200,0x558a00,0x2f5200,0x6fae00];
 const pos=[],col=[],c=new THREE.Color();
 function tri(a,b,d,hex){pos.push(a.x,a.y,a.z,b.x,b.y,b.z,d.x,d.y,d.z);c.setHex(hex);for(let k=0;k<3;k++)col.push(c.r,c.g,c.b)}
 for(let i=0;i<6;i++){const a=eq[i],b=eq[(i+1)%6];
  tri(top,a,b,topCols[i]);tri(bot,b,a,botCols[i]);
  /* inner facet split for crafted cut */
  const m=a.clone().add(b).multiplyScalar(.5);
  tri(top.clone().multiplyScalar(.55).add(m.clone().multiplyScalar(.45)),a,m,topCols[(i+2)%6]);
 }
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
 g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
 g.computeVertexNormals();
 const mesh=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.3,metalness:.05,emissive:0x2c4a00,emissiveIntensity:.28,transparent:true,opacity:.97}));
 const edges=new THREE.LineSegments(new THREE.EdgesGeometry(g,12),new THREE.LineBasicMaterial({color:0xf6f1e5,transparent:true,opacity:.55}));
 const core=new THREE.Mesh(new THREE.OctahedronGeometry(.3),new THREE.MeshStandardMaterial({color:0x14200a,flatShading:true,roughness:.4}));
 core.scale.y=1.5;
 const grp=new THREE.Group();grp.add(mesh,edges,core);return grp;
}
const facet=crystal();world.add(facet);

/* ---- dense circular graph: 6 rings of square nodes + hairline mesh ---- */
const INK=0x243012,LIME=0xa8e000,COBALT=0x2438ff,CREAM=0xf6f1e5;
const ringGroups=[],nodePts=[];
const RINGS=6;
for(let r=0;r<RINGS;r++){
 const radius=2.35+r*.62,count=16+r*10,grp=new THREE.Group();
 /* hairline circle */
 const pts=[];for(let i=0;i<=128;i++){const a=i/128*Math.PI*2;pts.push(new THREE.Vector3(Math.cos(a)*radius,Math.sin(a)*radius,0))}
 grp.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),
  new THREE.LineBasicMaterial({color:INK,transparent:true,opacity:.28})));
 const ringNodes=[];
 for(let i=0;i<count;i++){
  const a=i/count*Math.PI*2+(r%2?.13:0);
  const p=new THREE.Vector3(Math.cos(a)*radius,Math.sin(a)*radius,(Math.sin(a*3+r)*.14));
  ringNodes.push(p);nodePts.push(p);
 }
 /* square nodes as instanced boxes, slight depth so light catches them */
 const s=r===RINGS-1?.13:.1;
 const inst=new THREE.InstancedMesh(new THREE.BoxGeometry(s,s,s*.7),
  new THREE.MeshStandardMaterial({roughness:.5,metalness:.05}),count);
 const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),one=new THREE.Vector3(1,1,1),cc=new THREE.Color();
 ringNodes.forEach((p,i)=>{
  e.set(0,0,Math.atan2(p.y,p.x));q.setFromEuler(e);
  m4.compose(p,q,one);inst.setMatrixAt(i,m4);
  const pick=(i*7+r*3)%23;
  cc.setHex(pick===0?COBALT:(i+r)%5===0?LIME:INK);inst.setColorAt(i,cc);
 });
 grp.add(inst);
 /* mesh hairlines to next ring handled after, store nodes */
 grp.userData={nodes:ringNodes,dir:r%2?-1:1,speed:.014+r*.004};
 world.add(grp);ringGroups.push(grp);
}
/* mesh: connect each node to two nearest on next ring */
(function(){
 const pos=[];
 for(let r=0;r<RINGS-1;r++){
  const inner=ringGroups[r].userData.nodes,outer=ringGroups[r+1].userData.nodes;
  inner.forEach((p,i)=>{
   const j=Math.round(i/inner.length*outer.length)%outer.length;
   [outer[j],outer[(j+1)%outer.length]].forEach(q=>pos.push(p.x,p.y,p.z-.05,q.x,q.y,q.z-.05));
  });
 }
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
 const mesh=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:INK,transparent:true,opacity:.16}));
 mesh.position.z=-.12;world.add(mesh);world.userData.mesh=mesh;
})();
/* outer tick ring, instrument craft */
(function(){
 const pos=[];const R=2.35+(RINGS-1)*.62+.34;
 for(let i=0;i<96;i++){const a=i/96*Math.PI*2,len=i%8===0?.3:.16;
  pos.push(Math.cos(a)*R,Math.sin(a)*R,0,Math.cos(a)*(R+len),Math.sin(a)*(R+len),0)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
 world.add(new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:INK,transparent:true,opacity:.4})));
})();
/* lime signal path, lower-right arc with travelling pulse */
let pulse;
(function(){
 const R=2.35+(RINGS-1)*.62,pts=[];
 for(let i=0;i<=60;i++){const a=-.25-i/60*1.5;pts.push(new THREE.Vector3(Math.cos(a)*R,Math.sin(a)*R,.12))}
 const curve=new THREE.CatmullRomCurve3(pts);
 world.add(new THREE.Mesh(new THREE.TubeGeometry(curve,72,.035,6),
  new THREE.MeshStandardMaterial({color:0xb8f000,emissive:0x6fae00,emissiveIntensity:.7,roughness:.35})));
 pulse=new THREE.Mesh(new THREE.SphereGeometry(.11,16,16),
  new THREE.MeshStandardMaterial({color:0xc8ff1e,emissive:0x8fbf00,emissiveIntensity:1.4}));
 pulse.userData.curve=curve;world.add(pulse);
 [pts[0],pts[pts.length-1]].forEach(p=>{
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.13,.028,8,24),
   new THREE.MeshStandardMaterial({color:0x9fe800,emissive:0x527d00,emissiveIntensity:.6}));
  ring.position.copy(p);world.add(ring)});
})();
/* expanding seal ring on touch */
const seal=new THREE.Mesh(new THREE.TorusGeometry(1,.02,8,96),
 new THREE.MeshBasicMaterial({color:0x8fbf00,transparent:true,opacity:0}));
world.add(seal);

let W=0,H=0,mx=0,my=0,tx=0,ty=0,spike=0,running=true,shown=false;
function resize(){const r=stage.getBoundingClientRect();W=r.width;H=r.height;
 renderer.setSize(W,H,false);camera.aspect=W/H;
 camera.position.z=W<560?20.5:16.8;camera.updateProjectionMatrix()}
resize();addEventListener('resize',resize);
stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();
 tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2});
stage.addEventListener('pointerdown',()=>{spike=1});
new IntersectionObserver(es=>{running=es[0].isIntersecting}).observe(stage);
const t0=performance.now();
function frame(now){
 requestAnimationFrame(frame);
 if(!running&&shown)return;
 const t=(now-t0)/1000;
 mx+=(tx-mx)*.045;my+=(ty-my)*.045;spike*=.965;
 world.rotation.y=mx*.34+Math.sin(t*.12)*.05;
 world.rotation.x=.1+my*.2;
 facet.rotation.y=t*.42;
 facet.position.y=Math.sin(t*1.15)*.14;
 const fs=1+Math.sin(t*2.1)*.012+spike*.07;facet.scale.set(fs,fs,fs);
 ringGroups.forEach((g,i)=>{g.rotation.z+=g.userData.dir*g.userData.speed*.016*(1+spike*2.4)});
 if(world.userData.mesh)world.userData.mesh.rotation.z=Math.sin(t*.05)*.02;
 const u=(t*.09)%1;pulse.position.copy(pulse.userData.curve.getPoint(u));
 const ps=1+Math.sin(t*5)*.25+spike*1.6;pulse.scale.set(ps,ps,ps);
 rim.intensity=22+Math.sin(t*2.1)*7+spike*46;
 if(spike>.02){const sr=2.2+(1-spike)*3.6;seal.scale.set(sr,sr,1);seal.material.opacity=spike*.75}
 else seal.material.opacity=0;
 renderer.render(scene,camera);
 if(!shown){shown=true;stage.classList.add('live');if(reduced)running=false}
}
requestAnimationFrame(frame);
})();
