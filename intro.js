// The signature uses measured pen strokes. The pencil pivot and the last
// point of ink share a coordinate system, including during the camera move.
(() => {
  const panel = document.querySelector('.intro-stage');
  const canvas = panel.querySelector('canvas'), ctx = canvas.getContext('2d');
  const replay = document.querySelector('.replay'), skip = panel.querySelector('.skip-film');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hand = new Image();
  hand.src='assets/artist-cmyk.webp';
  // Registration point of the graphite vertex in the cutout. The entire
  // image is scaled and rotated about this point in the ink's own space.
  const nib={x:22,y:1144}, artSize=1254;
  const ink=getComputedStyle(document.documentElement);
  const paper=ink.getPropertyValue('--stock').trim();
  const magenta=ink.getPropertyValue('--magenta').trim();
  const clamp = x=>Math.max(0, Math.min(1,x));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=x=>x*x*(3-2*x);
  const range=(x,a,b)=>clamp((x-a)/(b-a));
  const signed=3280, duration=signed+2470;
  let W,H,S,ratio, strokes,tipEnd,tail,begin,frame,active=false,manual=false;
  // Coordinates on an imaginary piece of stationery. Lifts keep connecting
  // strokes out of the counters, and the dot of the i is a separate dab.
  const pen = [
    ['first',0,'M 14 92 C 43 83 145 56 142 6 C 140 -28 95 -4 80 37 C 57 99 59 148 15 159 C -9 165 12 135 51 142 C 91 148 108 166 144 135'],
    ['first',40,'M 183 97 C 176 78 145 92 132 124 C 116 165 148 160 167 133 L 191 86 C 177 114 155 177 203 134 C 219 120 227 91 230 90 C 215 116 203 161 230 148 Q 250 140 270 87 C 247 141 251 176 292 122 C 318 85 295 82 291 96 C 284 121 325 92 334 89 C 314 112 303 151 321 150 Q 331 150 353 121'],
    ['first',25,'M 398 96 C 387 74 352 96 345 130 C 338 166 372 148 391 114 L 405 85 C 381 135 382 177 445 118'],
    ['last',0,'M 16 66 C 21 41 92 -44 80 21 Q 66 88 33 155 C 49 103 129 -14 141 4 C 151 21 113 123 112 139 C 144 85 223 -35 216 4 C 209 38 151 183 196 152 Q 211 142 228 115'],
    ['last',0,'M 228 115 Q 249 82 267 95 C 248 77 211 116 218 143 C 226 170 264 114 276 86 C 252 138 259 171 296 127 Q 308 111 315 91 C 284 154 310 178 344 114 L 358 85 C 337 126 333 182 381 117 C 403 87 382 81 378 95 C 372 123 418 91 422 89 C 388 138 405 185 452 113 L 467 88 C 445 133 441 180 489 121'],
    ['last',86,'M 479 55 l 4 -8'],
    ['last',72,'M 530 104 C 543 74 496 85 483 124 C 472 160 505 159 538 128 C 601 78 552 65 535 123 C 521 164 563 158 592 118'],
    ['last',58,'M 612 110 Q 631 106 653 108'],
    ['last',68,'M 654 150 C 697 95 771 -12 788 -4 C 798 2 754 134 776 158'],
    ['last',110,'M 683 105 Q 729 89 797 84'],
    ['last',79,'M 786 146 Q 825 104 838 82 C 818 128 777 245 780 218 C 790 152 845 63 863 93 C 877 116 828 171 822 143 C 836 169 892 129 911 105 C 940 67 887 88 885 130 C 882 175 945 131 979 72 C 1032 -21 987 -16 957 47 C 922 124 921 185 1009 122']
  ];
  // Convert center lines to pressure-sensitive ribbons. Extra samples on
  // corners slow the pen while a downstroke carries more ink.
  function sample(d,project,weight){
    const path=document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d',d);
    const length=path.getTotalLength(), count=Math.max(7,Math.ceil(length/1.35));
    const points=Array.from({length:count+1},(_,i)=>project(path.getPointAtLength(i*length/count)));
    let cost=0,previousDir;
    for(let i=0;i<points.length;i++){
      const a=points[Math.max(0,i-2)], b=points[Math.min(count,i+2)], p=points[i];
      const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;
      const dir=Math.atan2(dy,dx);
      const bend=previousDir===undefined?0:1-Math.cos(previousDir-dir);
      if(i) cost+=1+Math.min(3,14*bend)+.15*dy/len;
      previousDir=dir;
      const radius=weight*(.74+.28*dy/len+.034*Math.sin(i/9)+.028*Math.cos(i/3));
      Object.assign(p,{nx:-dy/len*radius,ny:dx/len*radius,radius,cost,corner:bend>.09});
    }
    return {points,cost,first:points[0],last:points[count]};
  }
  function position(stroke,t){
    const points=stroke.points, where=t*stroke.cost;
    let a=0,b=points.length-1;
    while(b-a>1){let mid=(a+b)>>1;if(points[mid].cost<where)a=mid;else b=mid}
    const k=range(where,points[a].cost,points[b].cost);
    return {x:mix(points[a].x,points[b].x,k),y:mix(points[a].y,points[b].y,k),index:a+k};
  }
  function strokeInk(stroke,pct) {
    const {points}=stroke, p=position(stroke,pct);
    const n=Math.floor(p.index);
    ctx.beginPath();ctx.moveTo(points[0].x+points[0].nx,points[0].y+points[0].ny);
    for(let i=1;i<=n;i++)ctx.lineTo(points[i].x+points[i].nx,points[i].y+points[i].ny);
    ctx.lineTo(p.x,p.y);
    for(let i=n;i>=0;i--)ctx.lineTo(points[i].x-points[i].nx,points[i].y-points[i].ny);
    ctx.closePath();ctx.fill();
    // Round the firm reversals on the capitals and the stems of lowercase letters.
    ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=3.1*S;
    ctx.beginPath();ctx.moveTo(points[0].x,points[0].y);
    for(let i=1;i<=n;i++)ctx.lineTo(points[i].x,points[i].y);
    ctx.lineTo(p.x,p.y);ctx.strokeStyle=paper;ctx.stroke();
    // Cap the sharp reversals in a downstroke so the wider side of
    // the ribbon stays round as the pen doubles back.
    for(let i=1;i<=n;i++)if(points[i].corner){
      const q=points[i];
      ctx.beginPath();ctx.arc(q.x,q.y,q.radius,0,Math.PI*2);ctx.fill();
    }
    for(const [x,y,r] of [[points[0].x,points[0].y,points[0].radius],[p.x,p.y,points[n].radius]]){
      ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
    }
    return p;
  }
  function resize(){
    W=panel.clientWidth;H=panel.clientHeight;
    ratio=Math.min(2,window.devicePixelRatio||1,Math.sqrt(4e6/(W*H)));
    canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);
    const tall=W/H<1.12;
    S=tall?Math.min(W/1180,H/840):Math.min(W/1700,H/650);
    const angle=tall?-.082:-.065;
    strokes=pen.map(([word,gap,d],ix)=>{
      let scale=S,offsetX,offsetY;
      if(tall){
        scale=S*(word==='first'?1.43:1);
        offsetX=word==='first'?-372:-510;offsetY=word==='first'?-390:-45;
      }else{
        offsetX=word==='first'?-734:-274;offsetY=-132;
      }
      const project=({x,y})=>{
        const X=x*scale+offsetX*S,Y=y*scale+offsetY*S;
        return {x:W*.5+X*Math.cos(angle)-Y*Math.sin(angle),y:H*.5+X*Math.sin(angle)+Y*Math.cos(angle)};
      };
      return {...sample(d,project,(ix===5?9:6.25)*scale),gap};
    });
    // Laura and the capital M are on the paper when the aperture opens.
    // Allocate the remaining time by path length, with a pause for the i.
    const live=strokes.slice(4);
    let cursor=155;
    const cost=live.reduce((sum,s)=>sum+s.cost,0);
    const time=signed-cursor-live.reduce((sum,s)=>sum+s.gap,0)-46;
    live.forEach((s,i)=>{
      s.start=cursor+s.gap;
      s.end=s.start+time*s.cost/cost+(i===1?46:0);
      cursor=s.end;
    });
    tipEnd=strokes.at(-1).last;
    const f=tall?1.13:1;
    const path='M0 0 C 110 -95 167 83 69 188 C -50 315 -395 300 -394 452 C -393 577 -151 415 -289 365 C -506 290 -730 632 -620 815 C -535 954 -180 930 -106 1100';
    tail=sample(path,({x,y})=>({x:tipEnd.x+x*S*f,y:tipEnd.y+y*S*f}),S*6.4);

  }
  function drawHand(p,sz,angle,lift){
    ctx.save();ctx.translate(p.x,p.y);
    ctx.rotate(angle);
    const scale=sz*(1+lift*.028)/artSize;
    ctx.scale(scale,scale);
    ctx.drawImage(hand,-nib.x,-nib.y,artSize,artSize);
    ctx.restore();
  }
  function draw(ms){
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.save();
    ctx.fillStyle=magenta;ctx.fillRect(0,0,W,H);
    const after=ms-signed;
    panel.style.setProperty('--titles',smooth(range(ms,215,505))*(1-smooth(range(after,540,1210))));
    panel.style.setProperty('--elapsed',clamp(ms/duration));
    const travel=range(after,0,1960);
    const traced=1-Math.pow(1-travel,1.52);
    const focus=position(tail,Math.max(0,traced-.065));
    const follow=smooth(range(after,400,1590));
    const push=range(after,450,2220);
    // Start at the graphite tip. Pull back in a single motion, following
    // the baseline instead of making the camera bounce on each letter.
    const written=range(ms,0,signed);
    const pull=(1-written)**2.12;
    const openingZoom=1+(W/H<1.12 ? 2.85 : 3.05)*pull;
    const zoom=openingZoom+1.6*push*push+12*push**5+66*push**13;
    const angle=-.23*Math.sin(Math.PI*push)+.36*push**3;
    const anchor=strokes[4].first;
    const across=written**1.14;
    const trackX=mix(anchor.x+W*(W/H<1.12 ? -.088 : .014),tipEnd.x,across);
    const trackY=mix(anchor.y-H*.033,tipEnd.y,across);
    const cameraX=mix(W/2,trackX,1-1/openingZoom);
    const cameraY=mix(H/2,trackY,1-1/openingZoom);
    ctx.translate(W/2,H/2);
    ctx.rotate(angle);ctx.scale(zoom,zoom);
    ctx.translate(-mix(cameraX,focus.x,follow),-mix(cameraY,focus.y,follow));
    ctx.fillStyle=paper;
    let penTip,lift=0,prior;
    for(const stroke of strokes){
      if(stroke.start===undefined){
        penTip=strokeInk(stroke,1);
      }else if(ms<stroke.start){
        if(stroke.gap){
          const k=range(ms,prior.end,stroke.start);
          lift=Math.sin(k*Math.PI);
          penTip={x:mix(prior.last.x,stroke.first.x,smooth(k)),y:mix(prior.last.y,stroke.first.y,smooth(k))-lift*14*S};
        }
        break;
      }else{
        const k=range(ms,stroke.start,stroke.end);
        penTip=strokeInk(stroke,mix(k,smooth(k),.13));
        // Never let the lift to the next stroke move the tip ahead of fresh ink.
        if(k<1)break;
      }
      prior=stroke;
    }
    if(after>-900){
      const v=smooth(range(after,-810,-55));
      ctx.save();ctx.globalAlpha=v;
      ctx.translate(W*.5,H*.5+(W/H<1.12?263:165)*S+20*(1-v));
      ctx.font='650 '+Math.max(15,27*S)+'px "DM Sans", sans-serif';
      ctx.textAlign='center';ctx.letterSpacing='.14em';
      ctx.fillText('THIS IS MY WORK.',0,0);ctx.restore();
    }
    if(ms>=signed)penTip=strokeInk(tail,traced);
    const tilt=.093+.035*Math.sin((penTip.x/W-.12)*3.2)+.052*(penTip.y/H-.46)-.028*lift;
    const size=Math.min(Math.max(W*.34,H*.30),H*.535,W*.59);
    if(after<1840)drawHand(penTip,size,tilt,lift);
    // The full-size website is underneath the canvas. Expand the actual
    // stroke about the centerline, then cut through that ink to the page.
    if(after>1680){
      const band=(start,end)=>Math.hypot(W,H)*1.85*(range(after,start,end)**2.4)/zoom;
      const p=position(tail,traced),pts=tail.points;
      ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);
      for(let i=1;i<=p.index;i++)ctx.lineTo(pts[i].x,pts[i].y);
      ctx.lineWidth=Math.max(.01,band(1680,2260));ctx.strokeStyle=paper;ctx.stroke();
      if(after>1860){
        if(!document.body.classList.contains('arrived'))document.body.classList.add('arrived');
        ctx.globalCompositeOperation='destination-out';ctx.lineWidth=band(1860,duration-signed);ctx.stroke();
      }
    }
    ctx.restore();
    panel.style.opacity=String(1-smooth(range(ms,duration-120,duration)));
  }
  function tick(now){
    if(!active)return;
    if(!begin)begin=now;
    const elapsed=now-begin;
    if(elapsed>=duration){finish();return}
    try{draw(elapsed);frame=requestAnimationFrame(tick)}catch{finish(true)}
  }
  function finish(skipMotion=false){
    cancelAnimationFrame(frame);active=false;
    const returnFocus=manual||document.activeElement===skip;
    if(panel.open)panel.close();
    document.documentElement.classList.remove('opening');
    panel.style.removeProperty('opacity');
    if(!skipMotion)document.body.classList.add('arrived');
    else document.body.classList.remove('arrived');
    if(manual && returnFocus) replay.focus({preventScroll:true});
  }
  async function play(user=false){
    if(active)return;
    manual=user;active=true;begin=0;
    if(user)window.scrollTo({top:0,behavior:'instant'});
    document.body.classList.remove('arrived');
    document.documentElement.classList.add('opening');
    try{
      panel.showModal();
      await Promise.race([hand.decode(),new Promise((_,reject)=>setTimeout(reject,3000))]);
      if(!active)return;
      resize();
      frame=requestAnimationFrame(tick);
    }catch{finish(true)}
  }
  window.addEventListener('resize',()=>{if(active&&panel.open)resize()});
  document.addEventListener('visibilitychange',()=>{if(active&&document.hidden)finish(true)});
  replay.addEventListener('click',()=>play(true));
  skip.addEventListener('click',()=>finish(true));
  panel.addEventListener('cancel',e=>{e.preventDefault();finish(true)});
  window.addEventListener('hashchange',()=>{
    if(location.hash==='#intro')play(true);
    else if(active)finish(true);
  });
  window.addEventListener('pagehide',()=>{if(active)finish(true)});
  const navigation=performance.getEntriesByType('navigation')[0]?.type;
  // A refresh should replay even after a project or a section changed the hash.
  // Opening a shared deep link still takes visitors straight to that work.
  const atHome=['','#top','#intro'].includes(location.hash);
  if(!reduced.matches && (navigation==='reload' || (atHome && navigation!=='back_forward')))play();
})();
