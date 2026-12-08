const byId = id => document.getElementById(id);
const profiles = [
  {name:'Software systems',tag:'SOFTWARE',desc:'Test how parallel workers handle an API request queue.', demand:210,capacity:42},
  {name:'Commerce engines',tag:'E-COMMERCE',desc:'Explore checkout throughput during a burst of orders.', demand:310,capacity:33},
  {name:'SaaS platforms',tag:'SAAS',desc:'Model shared processing capacity across tenant workloads.', demand:250,capacity:38}
];
const profile = byId('profile'), workers = byId('workers');
profiles.forEach((item,i) => {
  profile.add(new Option(item.name,i));
  const card = document.createElement('button');
  card.className = 'card';
  card.innerHTML = '<span class="tag">'+item.tag+'</span><span class="arrow" aria-hidden="true">↗</span><strong>'+item.name+'</strong><p>'+item.desc+'</p>';
  card.onclick = () => { profile.value = i; simulate(); location.hash = 'lab'; profile.focus({preventScroll:true}); };
  document.querySelector('.cards').append(card);
});
function simulate(){
  const item = profiles[profile.selectedIndex], capacity = Number(workers.value)*item.capacity;
  let queue=0,total=0;
  const values=Array.from({length:60},(_,i)=>{
    const arrival=Math.round(item.demand*(.65+.26*Math.sin(i*.14)+.16*Math.sin(i*1.7)+(i>28&&i<44?.64:0)));
    const done=Math.min(capacity,queue+arrival);
    queue+=arrival-done; total+=done; return done;
  });
  byId('rate').textContent=(total/60).toFixed(1);
  byId('summary').textContent=item.name+' · '+workers.value+' workers · '+total.toLocaleString()+' completed · '+queue.toLocaleString()+' queued after 60 s.';
  const c=byId('plot').getContext('2d');
  c.clearRect(0,0,720,100); c.strokeStyle='#263941';
  for(let y=15;y<100;y+=25){c.beginPath();c.moveTo(0,y);c.lineTo(720,y);c.stroke();}
  const peak=Math.max(...values)*1.12;
  values.forEach((v,i)=>{const h=v/peak*98;c.fillStyle=i%5===0?'#9dfcdc':'#47bba2';c.fillRect(i*12,100-h,8,h);});
}
workers.oninput=()=>{byId('count').value=workers.value;byId('summary').textContent='Worker count changed. Run simulation to update results.'};
profile.onchange=simulate; byId('run').onclick=simulate;simulate();
function drawCore(){
  const c=byId('core').getContext('2d');
  const point=(x,y,z)=>[330+(x-y)*10,220+(x+y)*4.3-z];
  function line(points,color,width=1){
    c.strokeStyle=color;c.lineWidth=width;c.beginPath();
    points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
  }
  [0,46,92].forEach((z,layer)=>{
    const r=9;
    const outline=[[-r,-r],[r,-r],[r,r],[-r,r],[-r,-r]].map(([x,y])=>point(x,y,z));
    line(outline,'#89f8d4',2);c.fillStyle=['#122c2b','#163b36','#19423a'][layer];c.fill();
    for(let i=-r;i<=r;i++){line([point(i,-r,z),point(i,r,z)],'#448c784f');line([point(-r,i,z),point(r,i,z)],'#448c784f');}
    for(let j=0;j<38;j++){const x=((j*7)%17)-8,y=((j*11+layer*2)%17)-8;
      line([point(x,y,z),point(x+1,y,z),point(x+1,y+1,z)],'#81eac7',1.3);
      const [a,b]=point(x,y,z);c.fillStyle='#aaffdd';c.fillRect(a-1.5,b-1.5,3,3);}
    for(const [x,y] of [[r,r],[-r,r],[r,-r]])line([point(x,y,z),point(x,y,z-12)],'#5da48f');
  });
  line([[330,128],[395,86],[486,86]],'#85cab5');c.fillStyle='#b2d5cc';c.font='12px monospace';c.fillText('COMPUTE LAYER',492,90);
}
drawCore();