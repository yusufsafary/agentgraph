
(function(){var c=document.getElementById('graphCanvas');if(!c)return;var x=c.getContext('2d'),W,H,DPR=Math.min(devicePixelRatio||1,2),t0=performance.now(),pulse=-9;
function size(){var r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=W*DPR;c.height=H*DPR;x.setTransform(DPR,0,0,DPR,0,0)}
size();addEventListener('resize',size);
c.addEventListener('pointerdown',function(){pulse=(performance.now()-t0)/1000});
var nodes=[];for(var i=0;i<150;i++){var ring=i%6;nodes.push({ring:ring,a:(i*2.399963)%6.283,s:.25+((i*37)%10)/22,r:1.4+((i*53)%10)/4})}
function frame(now){var t=(now-t0)/1000,cx=W/2,cy=H/2,R=Math.min(W,H)*.46;
 x.clearRect(0,0,W,H);
 var g=x.createRadialGradient(cx,cy,0,cx,cy,R*1.15);g.addColorStop(0,'rgba(139,92,246,.30)');g.addColorStop(.55,'rgba(124,58,237,.10)');g.addColorStop(1,'rgba(7,5,18,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 for(var ring=0;ring<6;ring++){x.beginPath();x.arc(cx,cy,R*(.34+ring*.125),0,6.283);x.strokeStyle='rgba(196,181,253,'+(.30-ring*.035)+')';x.lineWidth=1;x.stroke()}
 var pts=nodes.map(function(n){var rr=R*(.34+n.ring*.125),a=n.a+t*n.s*(n.ring%2?-.06:.06);return[cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,n]});
 x.lineWidth=.7;for(var i=0;i<pts.length;i+=3){var p=pts[i],q=pts[(i+17)%pts.length];x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.strokeStyle='rgba(103,232,249,.10)';x.stroke()}
 pts.forEach(function(p,i){var tw=.65+.35*Math.sin(t*2+i);x.beginPath();x.arc(p[0],p[1],p[2].r*tw,0,6.283);x.fillStyle=i%9?'rgba(196,181,253,.9)':'rgba(103,232,249,1)';x.shadowColor='#8b5cf6';x.shadowBlur=i%9?6:14;x.fill();x.shadowBlur=0});
 var pt=t-pulse;if(pt<1.6){x.beginPath();x.arc(cx,cy,R*.2+pt*R*.55,0,6.283);x.strokeStyle='rgba(103,232,249,'+(0.75*(1-pt/1.6))+')';x.lineWidth=2;x.stroke()}
 var bob=Math.sin(t*1.1)*R*.018,s=R*.30,rot=Math.sin(t*.5)*.06;
 x.save();x.translate(cx,cy+bob);x.rotate(rot);
 var facets=[[[0,-s],[-s*.52,-s*.28],[0,-s*.12],'#ddd6fe'],[[0,-s],[0,-s*.12],[s*.52,-s*.28],'#c4b5fd'],[[-s*.52,-s*.28],[-s*.86,s*.16],[-s*.34,s*.12],'#a78bfa'],[[-s*.52,-s*.28],[-s*.34,s*.12],[0,-s*.12],'#8b5cf6'],[[s*.52,-s*.28],[0,-s*.12],[s*.34,s*.12],'#a78bfa'],[[s*.52,-s*.28],[s*.34,s*.12],[s*.86,s*.16],'#7c3aed'],[[-s*.34,s*.12],[0,s],[-s*.86,s*.16],'#6d28d9'],[[s*.34,s*.12],[s*.86,s*.16],[0,s],'#5b21b6'],[[-s*.34,s*.12],[0,s*.2],[0,s],'#7c3aed'],[[s*.34,s*.12],[0,s],[0,s*.2],'#4c1d95']];
 facets.forEach(function(f){x.beginPath();x.moveTo(f[0][0],f[0][1]);x.lineTo(f[1][0],f[1][1]);x.lineTo(f[2][0],f[2][1]);x.closePath();x.fillStyle=f[3];x.fill();x.strokeStyle='rgba(243,236,255,.35)';x.stroke()});
 x.beginPath();x.moveTo(0,-s*.16);x.lineTo(s*.13,0);x.lineTo(0,s*.16);x.lineTo(-s*.13,0);x.closePath();x.fillStyle='#0d0821';x.fill();
 x.restore();
 requestAnimationFrame(frame)}
requestAnimationFrame(frame)})();
