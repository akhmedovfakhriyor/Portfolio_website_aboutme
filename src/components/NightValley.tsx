import { useEffect, useRef } from 'react';

// Render at a low native resolution so ridges, trees and reflections share a pixel grid.
function paint(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const scale = Math.max(2, canvas.clientWidth / 650);
  const w = canvas.width = Math.round(canvas.clientWidth / scale);
  const h = canvas.height = Math.round(canvas.clientHeight / scale);
  let seed = 713;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  for (const [i, color] of ['#080f22','#18294a','#455686','#ae7484','#f5b273'].entries()) {
    sky.addColorStop(i * .185, color);
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < w * h / 430; i++) {
    const x = Math.floor(random()*w), y = Math.floor(random()*h*.62);
    ctx.fillStyle = random() > .7 ? '#ffdfa6' : '#d8edff8c';
    ctx.fillRect(x,y,1,1);
    if (random() < .05) {
      ctx.fillStyle='#fff5db77';
      ctx.fillRect(x-1,y,3,1);
      ctx.fillRect(x,y-1,1,3);
    }
  }
  const moon = Math.floor(w * (w < h ? .83 : .5));
  const yMoon = Math.floor(h * (w < h ? .16 : .26));
  const radius = Math.max(9, Math.floor(w*.026));
  const glow = ctx.createRadialGradient(moon,yMoon,0,moon,yMoon,radius*5);
  glow.addColorStop(0,'#ffdf98a8');
  glow.addColorStop(1,'#ffd38c00');
  ctx.fillStyle=glow;
  ctx.fillRect(0,0,w,h);
  ctx.fillStyle='#ffedbd';
  for(let y=-radius;y<=radius;y++){
    const dx=Math.round(Math.sqrt(radius**2-y**2));
    ctx.fillRect(moon-dx,yMoon+y,2*dx+1,1);
  }
  for(let i=0;i<80;i++){
    const x=random()*w, y=Math.floor((.29+random()*.31)*h);
    ctx.fillStyle='#ffc19c22';
    for(let j=0;j<8;j++)ctx.fillRect(Math.floor(x+random()*38),y-Math.floor(random()*4),Math.floor(random()*38),1);
  }

  const lake = Math.floor(h*.79);
  function pine(x:number,y:number,size:number){
    ctx.fillRect(x,y-size,1,size);
    for(let j=1;j<size*.92;j++){
      const half=Math.floor(j*(.11+random()*.09)*(1+(j%5)*.09));
      ctx.fillRect(x-half,y-size+j,half*2+1,1);
    }
  }
  ['#655470','#434565','#2a3654','#17273f','#0d192d'].forEach((color,i)=>{
    ctx.fillStyle=color;
    let noise=0;
    for(let x=0;x<w;x++){
      const t=x/w;
      noise=noise*.96+random()*2-1;
      const valley=Math.abs(t-.51)*2;
      const ridge=Math.sin(t*17+i*5)*.042+Math.sin(t*49+i)*.019+Math.sin(t*95+i)*.007;
      const y=Math.min(lake,Math.floor(h*(.63+i*.043-valley*(.29-i*.025)+ridge)+noise));
      ctx.fillRect(x,y,1,lake-y);
      if(i>=2 && random()<.42)pine(x,y+2,Math.floor(3+random()*(i-1)*h*.021));
    }
  });
  for(let y=lake;y<h;y++){
    const dy=y-lake;
    ctx.drawImage(canvas,0,lake-dy-1,w,1,Math.floor((random()-.5)*6),y,w,1);
    ctx.fillStyle='#101c3999';
    ctx.fillRect(0,y,w,1);
    ctx.fillStyle='#f9b37a99';
    const x=moon+(random()-.5)*(dy+8);
    ctx.fillRect(Math.floor(x),y,Math.floor(random()*15),1);
  }
  ctx.fillStyle='#080f20';
  for(let x=0;x<w;x++){
    const edge=Math.abs(x/w-.5)*2;
    const y=Math.floor(h*(1.12-.36*edge+.014*Math.sin(x*.08)));
    ctx.fillRect(x,y,1,h);
    if(random()<.17)pine(x,y+3,Math.floor(h*(.03+random()*.47*edge**6)));
  }
}

export function NightValley(){
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current!;
    const observer=new ResizeObserver(()=>paint(canvas));
    observer.observe(canvas);
    return ()=>observer.disconnect();
  },[]);
  return <canvas ref={ref} className="valley" aria-hidden="true"/>;
}
