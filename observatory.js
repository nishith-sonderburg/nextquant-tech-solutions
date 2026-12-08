const atlas = document.querySelector('#atlas');
const ctx = atlas.getContext('2d');
const viewButtons = [...document.querySelectorAll('.views button')];
function renderAtlas(view) {
  const w = atlas.width, h = atlas.height;
  ctx.fillStyle = '#080d19';
  ctx.fillRect(0, 0, w, h);
  let seed = 701;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 680; i++) {
    const x = random()*w, y = random()*h, radius = random()*1.15+.15;
    ctx.fillStyle = 'rgba(201,223,255,' + (.16+random()*.6) + ')';
    ctx.fillRect(x, y, radius, radius);
  }
  ctx.save();
  ctx.translate(w*.5,h*.50);
  ctx.rotate(-.28);
  function halo(radius, stops) {
    const glow = ctx.createRadialGradient(0,0,0,0,0,radius);
    stops.forEach(([at,color]) => glow.addColorStop(at,color));
    ctx.fillStyle = glow;ctx.fillRect(-radius,-radius,radius*2,radius*2);
  }
  halo(220,[[0,'#a195f35c'],[.45,'#5c57aa47'],[1,'#20255300']]);
  for(let ring=1;ring<=7;ring++){
    const r=35+ring*31, tilt=.16+ring*.04;
    ctx.beginPath();ctx.ellipse(0,0,r,r*tilt,0,0,Math.PI*2);
    ctx.strokeStyle=view===1?'#948acc':'#455172';ctx.lineWidth=ring===7?1.8:1;ctx.stroke();
    for(let k=0;k<ring*33;k++){
      const t=random()*Math.PI*2,offset=(random()-.5)*(view===1?2:12);
      const x=(r+offset)*Math.cos(t), y=(r+offset)*tilt*Math.sin(t);
      ctx.fillStyle=random()>.44?'#a1a4e4aa':'#8be9de99';ctx.fillRect(x,y,1+random()*1.8,1);
    }
  }
  if(view===2){
    ctx.beginPath();
    for(let i=0;i<12;i++){
      const a=i*2.4,x=Math.cos(a)*(85+i*12),y=Math.sin(a)*(36+i*6);
      ctx.lineTo(x,y);ctx.fillStyle='#a6fff2';ctx.fillRect(x-3,y-3,6,6);
    }
    ctx.strokeStyle='#8cddd5';ctx.stroke();
  }
  halo(70,[[0,'#ffffff'],[.16,'#e2fdff'],[.28,'#a6a9f4'],[.5,'#9584fe72'],[1,'#7764c700']]);
  ctx.restore();
}
viewButtons.forEach((button,index)=>button.addEventListener('click',()=>{
  viewButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  renderAtlas(index);
}));
renderAtlas(0);
