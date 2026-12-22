/* Rock Paper Scissors arena: every piece chases what it beats and runs from what beats it.
   Pieces are constant-speed agents; a touch turns the loser into the winner's kind. */
const RPS_N=["ROCK","PAPER","SCISSORS"];
function rpsIcon(g,k,x,y,r,hue,look,mood){
 circ(g,x,y+r*.1,r*1.03,"rgba(0,0,0,.35)");const gr=g.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);gr.addColorStop(0,hsl(hue,85,62));gr.addColorStop(1,hsl(hue,85,36));g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();
 g.lineWidth=Math.max(2,r*.08);g.strokeStyle="rgba(0,0,0,.85)";g.stroke();g.save();g.translate(x,y);g.scale(r/50,r/50);g.lineJoin="round";g.lineCap="round";g.lineWidth=4;g.strokeStyle="rgba(0,0,0,.85)";
 if(k==0){g.fillStyle="#b9bec7";g.beginPath();g.moveTo(-30,8);g.lineTo(-24,-16);g.lineTo(-6,-30);g.lineTo(18,-26);g.lineTo(32,-6);g.lineTo(28,20);g.lineTo(6,31);g.lineTo(-20,27);g.closePath();g.fill();g.stroke();
  g.fillStyle="#e3e6ea";g.beginPath();g.moveTo(-18,-10);g.lineTo(-4,-22);g.lineTo(12,-19);g.lineTo(2,-8);g.closePath();g.fill()}
 else if(k==1){g.rotate(-.12);g.fillStyle="#ffffff";g.beginPath();g.moveTo(-24,-32);g.lineTo(12,-32);g.lineTo(26,-18);g.lineTo(26,32);g.lineTo(-24,32);g.closePath();g.fill();g.stroke();g.fillStyle="#cfd6de";g.beginPath();g.moveTo(12,-32);g.lineTo(12,-18);g.lineTo(26,-18);g.closePath();g.fill();g.stroke();
  g.lineWidth=3;g.strokeStyle="#9aa6b2";for(let i=0;i<3;i++){g.beginPath();g.moveTo(-15,8+i*8);g.lineTo(17,8+i*8);g.stroke()}}
 else{g.lineWidth=4;[[-1],[1]].forEach(s=>{g.save();g.rotate(s[0]*.42);g.fillStyle="#eef2f6";g.beginPath();g.moveTo(-5,6);g.lineTo(0,-36);g.lineTo(6,6);g.closePath();g.fill();g.stroke();g.restore()});
  [[-13],[13]].forEach(s=>{g.lineWidth=7;g.strokeStyle="rgba(0,0,0,.85)";g.beginPath();g.arc(s[0],21,10,0,TAU);g.stroke();g.lineWidth=4;g.strokeStyle="#ff4d5e";g.beginPath();g.arc(s[0],21,10,0,TAU);g.stroke()});circ(g,0,2,4,"#333")}
 /* eyes */
 const ey=k==2?-4:k==1?-10:-2,ex=11,lx=look?look[0]:0,ly=look?look[1]:0;
 [-ex,ex].forEach(e=>{if(mood=="happy"){g.lineWidth=4;g.strokeStyle="#111";g.beginPath();g.arc(e,ey+3,6,Math.PI*1.1,Math.PI*1.9);g.stroke()}else{circ(g,e,ey,7.5,"#fff");g.lineWidth=2;g.strokeStyle="#111";g.beginPath();g.arc(e,ey,7.5,0,TAU);g.stroke();circ(g,e+lx*3,ey+ly*3,3.6,"#111")}});
 g.restore()}
const RPS={
 id:"rps-arena",name:"Rock Paper Scissors Arena",h1:"Rock Paper Scissors <b>Arena</b>",
 lead:"Tosh, qaychi va qog'oz maydonda yuradi. Tekkanda yutqazgan tomon g'olibning turiga aylanadi. Oxirida faqat bitta tur qoladi.",
 pvFrames:260,thumbFrames:520,
 fields:[{id:"ch",label:"Kanal nomi",type:"text",def:"RPS Arena"},{id:"ep",label:"Epizod",type:"num",def:1},
 {id:"bal",label:"Kuchlar",type:"select",opts:[["eq","Teng sonda"],["one","Bittasi ko'pchilikka qarshi"],["rnd","Har xil sonda"]],def:"eq"},
 {id:"n",label:"Nechta bo'lsin",type:"select",opts:[["auto","Har safar yangi"],["45","45 ta (yirik)"],["60","60 ta"],["90","90 ta (mayda)"]],def:"auto"},
 {id:"arena",label:"Maydon shakli",type:"select",opts:[["auto","Har safar yangi"],["rect","To'rtburchak"],["circle","Aylana"],["hex","Olti burchak"],["pillar","Ustunli maydon"]],def:"auto"},
 F_THEME2,F_INST,F_MEL,F_PAD],
 build(S){
 const R=RNG(S.seed),fx=RNG(S.seed+"fx"),audio=pickAudio(S,R),th=pickTheme(S,R);if(S.pad!="off")audio.pad=1;
 const W=1080,H=1920,BG=makeBG(th,R,W,H),cx=540,cy=1060;
 const shape=S.arena&&S.arena!="auto"?S.arena:R.pick(["rect","rect","circle","hex","pillar"]),total=S.n&&S.n!="auto"?+S.n:R.pick([45,60,60,75]);
 const rr=total<=45?44:total<=60?39:total<=75?35:32,h0=R.f(0,360),hue=[h0,(h0+120)%360,(h0+240)%360];
 let cnt;if(S.bal=="one"){const u=R.i(0,2),m=Math.floor((total-1)/2);cnt=[m,m,m];cnt[u]=1}else if(S.bal=="rnd"){const a=R.f(.2,.45),b=R.f(.2,.45);cnt=[Math.round(total*a),Math.round(total*b),0];cnt[2]=Math.max(4,total-cnt[0]-cnt[1])}else{const m=Math.floor(total/3);cnt=[m,m,m]}
 const under=S.bal=="one"?cnt.indexOf(1):-1;
 /* walls: list of [nx,ny,dist] half-planes or a circle; pillars are fixed discs */
 const hw=485,hh=570,planes=shape=="circle"?null:shape=="hex"?[0,1,2,3,4,5].map(k=>[Math.cos(k*TAU/6+Math.PI/6),Math.sin(k*TAU/6+Math.PI/6),500]):[[1,0,hw],[-1,0,hw],[0,1,hh],[0,-1,hh]],CR=500;
 const pillars=shape=="pillar"?(R()<.5?[[0,0,70],[-250,-300,50],[250,-300,50],[-250,300,50],[250,300,50]]:[[-200,0,62],[200,0,62],[0,-320,62],[0,320,62]]).map(p=>({x:cx+p[0],y:cy+p[1],r:p[2]})):[];
 let shr=1;const inside=(x,y,m)=>{if(pillars.some(p=>Math.hypot(x-p.x,y-p.y)<p.r+m))return false;if(!planes)return Math.hypot(x-cx,y-cy)<CR-m;return planes.every(p=>(x-cx)*p[0]+(y-cy)*p[1]<p[2]-m)};
 /* placement: mixed, or three camps */
 const camps=R()<.6||under>=0,A=[],ca=R.f(0,TAU);
 for(let k=0;k<3;k++)for(let i=0;i<cnt[k];i++){let x,y,tr=0;do{if(camps){const a=ca+k*TAU/3,d=R.f(0,230);const b=R.f(0,TAU);x=cx+Math.cos(a)*300+Math.cos(b)*d;y=cy+Math.sin(a)*360+Math.sin(b)*d}else{x=cx+R.f(-hw,hw);y=cy+R.f(-hh,hh)}tr++}while((!inside(x,y,rr+4)||A.some(o=>Math.hypot(o.x-x,o.y-y)<rr*2.05))&&tr<300);
  const a=R.f(0,TAU);A.push({k,x,y,vx:Math.cos(a)*60,vy:Math.sin(a)*60,r:rr,sp:R.f(.9,1.1),pu:0,cd:0,lx:0,ly:0})}
 const w={dims:[W,H],t:0,P:[],T:[],done:false,winner:null};
 const names=cnt.map((c,k)=>c+" "+RPS_N[k][0]+RPS_N[k].slice(1).toLowerCase()+(c>1&&k<2?"s":""));
 const TIT=under>=0?["Can 1 "+RPS_N[under]+" Survive? Rock Paper Scissors Simulation #{ep}","1 "+RPS_N[under]+" vs "+(total-1)+" Enemies | Rock Paper Scissors #{ep}","The Last "+RPS_N[under]+": Impossible Comeback? #{ep}"]:
  ["Rock vs Paper vs Scissors: Who Wins? #{ep}",names.join(" vs ")+" | Who Survives? #{ep}","Pick One! Rock, Paper or Scissors? #{ep}","Rock Paper Scissors Battle Royale #{ep}","Only One Can Win: Rock, Paper, Scissors #{ep}"];
 const ytOf=win=>ytText(ytPick(S.seed,TIT,{ep:S.ep}),[names.join(" • "),"Every touch turns the loser into the winner.",win?"Winner: "+win+"!":"Pick one before it starts and comment your choice!"],
  "rock paper scissors, rock paper scissors simulation, rps battle, who wins, satisfying simulation, physics simulation, battle royale simulation, pick one, simulation shorts","#shorts #rockpaperscissors #simulation #satisfying");
 w.meta={dna:[["Sonlar",cnt.join(" / ")],["Maydon",shape],["Boshlanish",camps?"3 ta qarorgoh":"aralash"],["Dizayn",th.n],["Musiqa",INST_N[audio.inst]]],yt:ytOf(null)};
 w.metaFinal=()=>ytOf(w.winner&&w.winner.name);w.audioStart=()=>{applyAudio(audio,RNG(S.seed+"au"));AU.chord(60,"maj",.06,.3)};
 let st="intro",stT=0,clockT=0,alive=cnt.slice(),gone=[0,0,0],V=150+(90-total)*.5,boost=1,CDL=1.2,CDW=.7,TURN=.8;
 function wall(a){
  if(!planes){const dx=a.x-cx,dy=a.y-cy,d=Math.hypot(dx,dy),L=CR*shr-a.r;if(d>L){const nx=dx/d,ny=dy/d;a.x=cx+nx*L;a.y=cy+ny*L;const vn=a.vx*nx+a.vy*ny;if(vn>0){a.vx-=2*vn*nx;a.vy-=2*vn*ny}}}
  else for(const p of planes){const d=(a.x-cx)*p[0]+(a.y-cy)*p[1],L=p[2]*shr-a.r;if(d>L){a.x-=p[0]*(d-L);a.y-=p[1]*(d-L);const vn=a.vx*p[0]+a.vy*p[1];if(vn>0){a.vx-=2*vn*p[0];a.vy-=2*vn*p[1]}}}
  for(const p of pillars){const dx=a.x-p.x,dy=a.y-p.y,d=Math.hypot(dx,dy)||1,L=p.r+a.r;if(d<L){const nx=dx/d,ny=dy/d;a.x=p.x+nx*L;a.y=p.y+ny*L;const vn=a.vx*nx+a.vy*ny;if(vn<0){a.vx-=2*vn*nx;a.vy-=2*vn*ny}}}}
 function tick(dt){
  const n=A.length;
  for(let i=0;i<n;i++){const a=A[i];a.cd-=dt;a.pu=Math.max(0,a.pu-dt);let bp=1e9,px=0,py=0,bq=1e9,qx=0,qy=0;const prey=(a.k+2)%3,pred=(a.k+1)%3;
   for(let j=0;j<n;j++){if(j==i)continue;const o=A[j],dx=o.x-a.x,dy=o.y-a.y,d=dx*dx+dy*dy;if(o.k==prey){if(d<bp){bp=d;px=dx;py=dy}}else if(o.k==pred){if(d<bq){bq=d;qx=dx;qy=dy}}}
   let ux=0,uy=0;if(bp<1e9){const d=Math.sqrt(bp)||1;ux+=px/d;uy+=py/d;a.lx=px/d;a.ly=py/d}
   if(bq<200*200){const d=Math.sqrt(bq)||1,wgt=bp<1e9?.85:1.3;ux-=qx/d*wgt;uy-=qy/d*wgt}
   const l=Math.hypot(ux,uy);if(l>.01){ux/=l;uy/=l}else{const s=Math.hypot(a.vx,a.vy)||1;ux=a.vx/s;uy=a.vy/s}
   const sp=V*a.sp*boost,s0=Math.hypot(a.vx,a.vy)||1,cr=(a.vx*uy-a.vy*ux)/s0,dtp=(a.vx*ux+a.vy*uy)/s0,dif=Math.atan2(cr,dtp),tr=clamp(dif,-TURN*dt,TURN*dt),ca=Math.cos(tr),sa=Math.sin(tr),nx=(a.vx*ca-a.vy*sa)/s0,ny=(a.vx*sa+a.vy*ca)/s0;a.vx=nx*sp;a.vy=ny*sp;a.x+=a.vx*dt;a.y+=a.vy*dt}
  for(let pass=0;pass<2;pass++){for(let i=0;i<n;i++){const a=A[i];for(let j=i+1;j<n;j++){const b=A[j],dx=b.x-a.x,dy=b.y-a.y,RR=a.r+b.r,d2=dx*dx+dy*dy;if(d2>=RR*RR)continue;const d=Math.sqrt(d2)||1,ux=dx/d,uy=dy/d,p=(RR-d)/2;a.x-=ux*p;a.y-=uy*p;b.x+=ux*p;b.y+=uy*p;
    if(a.k!=b.k&&!pass){const aw=(a.k+2)%3==b.k,win=aw?a:b,los=aw?b:a;if(los.cd<=0&&win.cd<=0){alive[los.k]--;alive[win.k]++;const old=los.k;los.k=win.k;los.pu=.3;los.cd=CDL;win.cd=CDW;burst(w.P,(a.x+b.x)/2,(a.y+b.y)/2,7,[hsl(hue[win.k],90,65),"#ffffff"],260,fx,.4);AU.next(.3,.055);
      if(alive[old]==0&&!gone[old]){gone[old]=1;pop(w.T,cx,cy-80,RPS_N[old]+" IS OUT!",hsl(hue[old],95,70),92);AU.sfx("boom");shake=.4}}}}wall(a)}}}
 let shake=0;
 w.step=dt=>{
  if(w.done)return;w.t+=dt;stT+=dt;stepP(w.P,dt,0);stepT(w.T,dt);shake=Math.max(0,shake-dt);
  if(st=="intro"){if(stT>1.3){st="run";stT=0;AU.sfx("pop")}return}
  if(st=="end"){if(stT<.8)tick(dt*.35);if(stT>3)w.done=true;return}
  clockT+=dt;if(clockT>26){shr=Math.max(.6,1-(clockT-26)*.018);boost=1.3}
  if(clockT>26&&clockT-dt<=26){AU.sfx("whoosh")}
  tick(dt);
  const left=alive.filter(x=>x>0).length;
  if(left==1||clockT>50){let k=0;for(let i=1;i<3;i++)if(alive[i]>alive[k])k=i;w.winner={name:RPS_N[k],k};st="end";stT=0;if(left>1)pop(w.T,cx,cy-200,"TIME IS UP!","#ffd23f",90);confetti(w.P,W,fx,150);AU.chord(60,"maj",.1,.4);AU.sfx("cheer")}};
 w.draw=(g,sc)=>{
  g.setTransform(sc,0,0,sc,0,0);drawBG(g,BG,w.t);
  const sh=shake>0?shakeXY(w.t,shake*24):[0,0];g.save();g.translate(sh[0],sh[1]);
  const path=m=>{g.beginPath();if(!planes)g.arc(cx,cy,CR*shr+m,0,TAU);else if(planes.length==4){rrect(g,cx-hw*shr-m,cy-hh*shr-m,(hw*shr+m)*2,(hh*shr+m)*2,40)}else{const vr=(500*shr+m)/Math.cos(Math.PI/6);for(let k=0;k<6;k++){const a=k*TAU/6;g.lineTo(cx+Math.cos(a)*vr,cy+Math.sin(a)*vr)}g.closePath()}};
  path(16);g.fillStyle="rgba(0,0,0,.45)";g.fill();path(0);g.fillStyle=th.light?"#ffffff":"#141a28";g.fill();g.lineWidth=12;g.strokeStyle=shr<1?"#ffc93d":th.rc;g.shadowColor=g.strokeStyle;g.shadowBlur=22;g.stroke();g.shadowBlur=0;
  for(const p of pillars){circ(g,p.x,p.y+6,p.r+3,"rgba(0,0,0,.4)");circ(g,p.x,p.y,p.r,th.rc);circ(g,p.x,p.y,p.r*.62,th.light?"#fff":"#141a28")}
  for(const a of A){const s=1+Math.sin(a.pu*30)*a.pu*.9;if(a.cd>0&&st=="run"){g.globalAlpha=.25;circ(g,a.x,a.y,a.r*1.28,"#ffffff");g.globalAlpha=1}rpsIcon(g,a.k,a.x,a.y,a.r*s,hue[a.k],[a.lx,a.ly],st=="end"?"happy":"")}
  drawP(g,w.P);drawT(g,w.T);g.restore();
  txt(g,under>=0?"CAN 1 "+RPS_N[under]+" SURVIVE?":"WHO WINS?",W/2,104,under>=0?70:98,th.t1,"center",800,12);
  const tot=alive[0]+alive[1]+alive[2];let bx=40;
  for(let k=0;k<3;k++){const x=40+k*340,out=alive[k]==0;g.globalAlpha=out?.35:1;card(g,x,176,320,190,30,th.light?"rgba(255,255,255,.85)":"rgba(10,12,22,.72)",hsl(hue[k],90,60),6);rpsIcon(g,k,x+82,271,62,hue[k],null,out?"":"");txt(g,alive[k],x+222,258,88,th.t1,"center",800,8);txt(g,RPS_N[k],x+222,330,30,hsl(hue[k],90,th.light?40:70));g.globalAlpha=1}
  card(g,40,388,1000,36,18,"rgba(0,0,0,.5)");bx=44;for(let k=0;k<3;k++){const bw=992*alive[k]/tot;if(bw>1){g.fillStyle=hsl(hue[k],88,56);rrect(g,bx,392,bw,28,alive[k]==tot?14:4);g.fill()}bx+=bw}
  if(st=="run"&&shr<1&&clockT%1<.6)txt(g,"ARENA IS SHRINKING!",W/2,452,40,"#ffc93d","center",800,8);
  if(st=="intro"){const k=ease(clamp(stT/.35,0,1));g.globalAlpha=k;txt(g,"PICK ONE!",cx,cy,150*k,"#ffffff","center",800,18);g.globalAlpha=1}
  if(st=="end"&&stT>.8){const k=easeBack(clamp((stT-.8)/.4,0,1)),wk=w.winner.k;g.save();g.translate(W/2,cy);g.scale(k,k);g.translate(-W/2,-cy);card(g,90,cy-300,900,600,48,th.light?"rgba(255,255,255,.95)":"rgba(8,10,20,.93)",hsl(hue[wk],90,60),10);
   crownIcon(g,W/2,cy-225,110);rpsIcon(g,wk,W/2,cy-20,140,hue[wk],null,"happy");txt(g,RPS_N[wk]+(wk==2?" WIN!":" WINS!"),W/2,cy+210,92,hsl(hue[wk],92,th.light?42:68),"center",800,10);g.restore()}
  drawBrand(g,W,H,th)};
 return w;
}};
startApp(RPS);
