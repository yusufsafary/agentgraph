(function(){const cv=document.getElementById('graphCanvas');if(!cv)return;const ctx=cv.getContext('2d');
let W,H,DPR=Math.min(devicePixelRatio||1,2),mx=.5,my=.5,spike=0,running=true,t0=performance.now();
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function resize(){const r=cv.parentElement.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0)}
resize();addEventListener('resize',resize);
cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height});
cv.parentElement.addEventListener('pointerdown',()=>{spike=1});
new IntersectionObserver(es=>{running=es[0].isIntersecting}).observe(cv);
function facet(cx,cy,r,rot,glow){ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);
 const pts=[];for(let i=0;i<6;i++){const a=i*Math.PI/3;pts.push([Math.cos(a)*r,Math.sin(a)*r*.92])}
 for(let i=0;i<6;i++){const p=pts[i],q=pts[(i+1)%6];ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.closePath();
  ctx.fillStyle=i%2?`rgba(200,255,30,${.55+glow*.3})`:`rgba(244,239,230,${.82})`;ctx.fill();ctx.strokeStyle='#17210f';ctx.lineWidth=2;ctx.stroke()}
 ctx.beginPath();ctx.arc(0,0,r*.22,0,7);ctx.fillStyle='#17210f';ctx.fill();
 ctx.beginPath();ctx.arc(0,0,r*.11,0,7);ctx.fillStyle='#c8ff1e';ctx.fill();ctx.restore()}
function draw(now){requestAnimationFrame(draw);if(!running&&!reduced)return;const t=(now-t0)/1000;
 ctx.clearRect(0,0,W,H);const g=ctx.createRadialGradient(W/2,H/2,40,W/2,H/2,Math.max(W,H)*.7);
 g.addColorStop(0,'#26350f');g.addColorStop(1,'#0c1304');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.strokeStyle='rgba(244,239,230,.08)';ctx.lineWidth=1;
 for(let x=0;x<W;x+=44){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}
 for(let y=0;y<H;y+=44){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
 const cx=W/2+(mx-.5)*18,cy=H/2+(my-.5)*14,R=Math.min(W,H)*.42;
 const nodes=[];
 for(let ring=0;ring<5;ring++){const rr=R*(.34+ring*.165),count=10+ring*6,off=t*(ring%2?-.05:.035)+ring;
  ctx.beginPath();ctx.arc(cx,cy,rr,0,7);ctx.strokeStyle='rgba(244,239,230,.22)';ctx.stroke();
  for(let i=0;i<count;i++){const a=off+i/count*Math.PI*2,x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr*.94;
   nodes.push({x,y,ring,a});const s=ring===4?7:5;
   ctx.fillStyle=(i+ring)%7===0?'#c8ff1e':'#f4efe6';ctx.fillRect(x-s/2,y-s/2,s,s)}}
 ctx.strokeStyle='rgba(200,255,30,.5)';ctx.lineWidth=1.4;
 for(let i=0;i<nodes.length;i+=3){const n=nodes[i];ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(n.x,n.y);ctx.stroke()}
 const pulse=.5+.5*Math.sin(t*2.2);spike*=.96;
 ctx.beginPath();ctx.arc(cx,cy,R*(.2+pulse*.03+spike*.12),0,7);ctx.strokeStyle=`rgba(200,255,30,${.5+spike*.5})`;ctx.lineWidth=3;ctx.stroke();
 facet(cx,cy,Math.min(W,H)*(.13+pulse*.008+spike*.02),Math.sin(t*.6)*.14,pulse);
 ctx.fillStyle='#f4efe6';ctx.font='700 12px Space';ctx.fillText('GRAPH Nº 1 · PLANNED SEAL 07:00 UTC',18,H-18);
 if(reduced){running=false}}
requestAnimationFrame(draw);})();
