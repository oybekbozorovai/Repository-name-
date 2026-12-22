/* Weapon Ball Showdown: bouncing fighters, each with one spinning tool that gets stronger on every hit.
   Motion: constant-cruise-speed agents, elastic walls and elastic ball-ball contact, equal and opposite knockback. */
const WPN={
 sword:{n:"SWORD",len:146,w:13,om:3.1,dmg:1.5,rule:"+1 DAMAGE EVERY HIT"},
 dagger:{n:"DAGGER",len:104,w:11,om:5.2,dmg:2,rule:"SPINS FASTER EVERY HIT"},
 spear:{n:"SPEAR",len:190,w:9,om:2.8,dmg:3,rule:"GROWS LONGER EVERY HIT"},
 hammer:{n:"HAMMER",len:122,w:12,om:2.1,dmg:2.75,head:40,rule:"HEAVY HITS, BIG KNOCKBACK"},
 axe:{n:"AXE",len:128,w:12,om:2.8,dmg:2,head:30,rule:"EVERY 3RD HIT IS x3"},
 scythe:{n:"SCYTHE",len:158,w:11,om:3.0,dmg:2.5,rule:"HEALS ITSELF ON EVERY HIT"},
 mace:{n:"MACE",len:118,w:10,om:3.4,dmg:2.5,head:28,rule:"HEAD GROWS EVERY HIT"},
 twin:{n:"TWIN BLADES",len:96,w:11,om:2.5,dmg:.8,two:1,rule:"TWO BLADES, +0.2 DAMAGE"}};
const WKEYS=Object.keys(WPN);
const DUEL_FLAGS="USA BRA GBR FRA GER ITA ESP JPN KOR CHN IND MEX ARG CAN AUS TUR EGY NGA ZAF IDN SAU POL NED SWE NOR POR GRE THA VNM PHL COL CHL PER MAR KEN UZB KAZ".split(" ");
const DUEL_APART=[["IND","CHN"],["KOR","JPN"],["GRE","TUR"],["USA","CHN"]];
function wStat(f){const k=f.k;return k=="dagger"?"SPIN "+Math.abs(f.om).toFixed(1):k=="spear"?"LENGTH "+Math.round(f.len):k=="mace"?"HEAD "+Math.round(f.head):k=="scythe"?"HEALED "+Math.round(f.healed):"DAMAGE "+(+f.dmg.toFixed(1))}
function segPt(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let u=l?((px-ax)*dx+(py-ay)*dy)/l:0;u=clamp(u,0,1);return[ax+dx*u,ay+dy*u]}
function segSeg(a,b){let best=1e9,bx=0,by=0;const t=(p,q,r,s,e,f)=>{const c=segPt(p,q,r,s,e,f),d=Math.hypot(p-c[0],q-c[1]);if(d<best){best=d;bx=(p+c[0])/2;by=(q+c[1])/2}};
 t(a[0],a[1],b[0],b[1],b[2],b[3]);t(a[2],a[3],b[0],b[1],b[2],b[3]);t(b[0],b[1],a[0],a[1],a[2],a[3]);t(b[2],b[3],a[0],a[1],a[2],a[3]);
 const d1x=a[2]-a[0],d1y=a[3]-a[1],d2x=b[2]-b[0],d2y=b[3]-b[1],den=d1x*d2y-d1y*d2x;
 if(Math.abs(den)>1e-9){const u=((b[0]-a[0])*d2y-(b[1]-a[1])*d2x)/den,v=((b[0]-a[0])*d1y-(b[1]-a[1])*d1x)/den;if(u>=0&&u<=1&&v>=0&&v<=1){best=0;bx=a[0]+d1x*u;by=a[1]+d1y*u}}
 return[best,bx,by]}
function drawWeapon(g,f,ang,col){const r=f.r,x0=r*.78,x1=r+f.len,w=f.w,k=f.k;g.save();g.translate(f.x,f.y);g.rotate(ang);g.lineJoin="round";g.lineCap="round";
 const steel=g.createLinearGradient(0,-w,0,w);steel.addColorStop(0,"#ffffff");steel.addColorStop(.5,"#c9d3de");steel.addColorStop(1,"#7b8794");
 const out=()=>{g.lineWidth=5;g.strokeStyle="rgba(0,0,0,.85)";g.stroke()};
 const shaft=(c,e)=>{g.beginPath();g.moveTo(x0,0);g.lineTo(e,0);g.lineWidth=w*1.9+6;g.strokeStyle="rgba(0,0,0,.85)";g.stroke();g.lineWidth=w*1.9-2;g.strokeStyle=c;g.stroke()};
 if(k=="sword"||k=="dagger"||k=="twin"){const gd=x0+26;g.fillStyle=steel;g.beginPath();g.moveTo(gd,-w);g.lineTo(x1-w*2.2,-w);g.lineTo(x1,0);g.lineTo(x1-w*2.2,w);g.lineTo(gd,w);g.closePath();g.fill();out();
  g.fillStyle="rgba(255,255,255,.75)";g.fillRect(gd+6,-w*.25,x1-gd-w*2.6,w*.3);g.fillStyle=col;rrect(g,x0,-w*.75,30,w*1.5,5);g.fill();out();g.fillStyle="#ffd23f";rrect(g,gd-7,-w*2.1,14,w*4.2,6);g.fill();out()}
 else if(k=="spear"){shaft("#b0733c",x1-44);g.fillStyle=steel;g.beginPath();g.moveTo(x1-50,-20);g.lineTo(x1,0);g.lineTo(x1-50,20);g.lineTo(x1-38,0);g.closePath();g.fill();out();g.fillStyle=col;rrect(g,x1-66,-11,16,22,4);g.fill();out()}
 else if(k=="hammer"){shaft("#b0733c",x1-10);const h=f.head;g.fillStyle=steel;rrect(g,x1-h*.75,-h*1.25,h*1.5,h*2.5,10);g.fill();out();g.fillStyle=col;g.fillRect(x1-h*.75+4,-7,h*1.5-8,14)}
 else if(k=="axe"){shaft("#b0733c",x1);const h=f.head;g.fillStyle=steel;g.beginPath();g.moveTo(x1-h*1.5,-6);g.quadraticCurveTo(x1-h*.2,-h*.9,x1+h*.45,-h*1.9);g.quadraticCurveTo(x1-h*.1,-h*1.2,x1-h*1.9,-h*1.7);g.closePath();g.fill();out();
  g.beginPath();g.moveTo(x1-h*1.5,6);g.quadraticCurveTo(x1-h*.2,h*.9,x1+h*.45,h*1.9);g.quadraticCurveTo(x1-h*.1,h*1.2,x1-h*1.9,h*1.7);g.closePath();g.fill();out()}
 else if(k=="scythe"){shaft("#6b4a2e",x1);g.fillStyle=steel;g.beginPath();g.moveTo(x1+8,-4);g.quadraticCurveTo(x1-10,-78,x1-104,-92);g.quadraticCurveTo(x1-40,-50,x1-22,-2);g.closePath();g.fill();out()}
 else if(k=="mace"){shaft("#8a8f98",x1-6);const h=f.head;g.fillStyle=steel;g.beginPath();for(let i=0;i<16;i++){const a=i/16*TAU,rr=i%2?h*.92:h*1.38;g.lineTo(x1+Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill();out();circ(g,x1,0,h*.42,col)}
 g.restore()}
const DUEL={
 id:"weapon-balls",name:"Weapon Ball Showdown",h1:"Weapon Ball <b>Showdown</b>",
 lead:"Har bir sharda bitta aylanuvchi qurol bor va u har zarbada kuchayadi. Joni birinchi tugagan chiqib ketadi. 1 ga 1, 4 talik yoki 8 talik turnir.",
 pvFrames:330,thumbFrames:420,
 fields:[{id:"ch",label:"Kanal nomi",type:"text",def:"Weapon Balls"},{id:"ep",label:"Epizod",type:"num",def:1},
 {id:"fmt",label:"Format",type:"select",opts:[["short","Shorts: 1 ga 1"],["four","Shorts: 4 ta shar"],["long","Uzun video: 8 talik turnir"]],def:"short"},
 {id:"cast",label:"Qahramonlar",type:"select",opts:[["smile","Smayliklar"],["flag","Bayroqlar"]],def:"smile"},
 {id:"arena",label:"Maydon shakli",type:"select",opts:[["auto","Har safar yangi"],["0","Aylana"],["4","Kvadrat"],["5","Besh burchak"],["6","Olti burchak"],["8","Sakkiz burchak"]],def:"auto"},
 F_THEME2,F_INST,F_MEL,F_PAD],
 build(S){
 const R=RNG(S.seed),fx=RNG(S.seed+"fx"),audio=pickAudio(S,R),th=pickTheme(S,R);if(S.pad!="off")audio.pad=1;
 const long=S.fmt=="long",four=S.fmt=="four",W=long?1920:1080,H=long?1080:1920,BG=makeBG(th,R,W,H);
 const cx=W/2,cy=long?575:four?1075:1030,RR=long?430:four?455:470,sides=S.arena&&S.arena!="auto"?+S.arena:R.pick([0,0,4,5,6,8]),rot=sides==4?Math.PI/4:sides==5?-Math.PI/2+Math.PI/5:R.pick([0,Math.PI/sides||0]);
 const N=long?8:four?4:2,keys=R.shuf(WKEYS).slice(0,N),h0=R.f(0,360),hero=S.cast=="flag";
 let codes=[];if(hero){for(let tr=0;tr<40;tr++){codes=R.shuf(DUEL_FLAGS.filter(c=>FB[c])).slice(0,N);if(!DUEL_APART.some(p=>codes.includes(p[0])&&codes.includes(p[1])))break}}
 const roster=keys.map((k,i)=>({id:i,k,code:codes[i],hue:(h0+i*360/N+(i%2?18:0))%360,name:hero?nm(codes[i]):WPN[k].n}));
 const colOf=f=>hsl(f.hue,90,62);
 const w={dims:[W,H],t:0,P:[],T:[],done:false,winner:null};
 const tag=a=>a.map(f=>f.name[0]+f.name.slice(1).toLowerCase()).join(" vs ");
 const TIT=long?["8 Weapons, 1 Champion | Weapon Ball Tournament #{ep}","Which Weapon Wins the Tournament? #{ep}","Weapon Ball Tournament: 8 Enter, 1 Survives #{ep}","Every Hit Makes Them Stronger | Tournament #{ep}"]:
  four?["4 Weapons, Last One Standing #{ep}","{a}: Who Survives? #{ep}","Every Hit Makes Them Stronger #{ep}","Pick Your Weapon! Last Ball Standing #{ep}"]:
  ["{a}: Who Wins? #{ep}","{a} | Every Hit Makes Them Stronger #{ep}","Pick One! {a} #{ep}","{a}: Only One Survives #{ep}"];
 const ytOf=win=>ytText(ytPick(S.seed,TIT,{ep:S.ep,a:tag(roster.slice(0,4))}),[roster.map(f=>f.name+(hero?" ("+WPN[f.k].n+")":"")+": "+WPN[f.k].rule.toLowerCase()).join("\n"),win?"Winner: "+win.name+"!":"Pick your favorite before the first hit and comment who you chose!"],
  "weapon ball, weapon balls, ball battle simulation, physics simulation, satisfying simulation, who wins, bouncing balls, sword vs spear, simulation shorts, marble battle","#shorts #simulation #satisfying #weaponball");
 w.meta={dna:[["Qurollar",roster.map(f=>WPN[f.k].n).join(" · ")],["Maydon",sides?sides+" burchak":"Aylana"],["Dizayn",th.n],["Musiqa",INST_N[audio.inst]]],yt:ytOf(null)};
 w.metaFinal=()=>ytOf(w.winner);w.audioStart=()=>{applyAudio(audio,RNG(S.seed+"au"));AU.chord(60,"maj",.06,.3)};
 /* tournament plan */
 const plan=long?[[0,1],[2,3],[4,5],[6,7]]:[roster.map(f=>f.id)],stageN=long?["QUARTER-FINAL 1","QUARTER-FINAL 2","QUARTER-FINAL 3","QUARTER-FINAL 4","SEMI-FINAL 1","SEMI-FINAL 2","GRAND FINAL"]:[""],wins=[];
 let mi=-1,st="",stT=0,fs=[],clockT=0,shr=1,sud=false,slow=0,shake=0,cds={},champ=null,speed=1;
 const V0=long?500:540,HP=four?24:long?28:28;
 function start(){mi++;const ids=plan[mi],n=ids.length,a0=R.f(0,TAU);cds={};clockT=0;shr=1;sud=false;slow=0;
  fs=ids.map((id,i)=>{const b=roster[id],d=WPN[b.k],a=a0+i*TAU/n,va=a+Math.PI+R.f(-.9,.9);
   return{...b,x:cx+Math.cos(a)*RR*.52,y:cy+Math.sin(a)*RR*.52,vx:Math.cos(va)*V0,vy:Math.sin(va)*V0,r:four?58:long?66:78,a:R.f(0,TAU),om:d.om*(R()<.5?-1:1),len:d.len*(four?.86:1),w:d.w,dmg:d.dmg,head:d.head||0,two:d.two||0,hp:HP,max:HP,alive:true,flash:0,hits:0,healed:0,sq:0}});
  st=long?"bracket":"intro";stT=0}
 start();
 const lim=()=>RR*shr;
 function walls(f){
  if(!sides){const dx=f.x-cx,dy=f.y-cy,d=Math.hypot(dx,dy),L=lim()-f.r;if(d>L){const nx=dx/d,ny=dy/d;f.x=cx+nx*L;f.y=cy+ny*L;const vn=f.vx*nx+f.vy*ny;if(vn>0){f.vx-=2*vn*nx;f.vy-=2*vn*ny;return vn}}return 0}
  let hit=0;for(let k=0;k<sides;k++){const a=rot+k*TAU/sides,nx=Math.cos(a),ny=Math.sin(a),d=(f.x-cx)*nx+(f.y-cy)*ny,L=lim()-f.r;if(d>L){f.x-=nx*(d-L);f.y-=ny*(d-L);const vn=f.vx*nx+f.vy*ny;if(vn>0){f.vx-=2*vn*nx;f.vy-=2*vn*ny;hit=Math.max(hit,vn)}}}return hit}
 const blades=f=>{const o=[];for(let k=0;k<(f.two?2:1);k++){const a=f.a+k*Math.PI,ux=Math.cos(a),uy=Math.sin(a);o.push([f.x+ux*f.r*.8,f.y+uy*f.r*.8,f.x+ux*(f.r+f.len),f.y+uy*(f.r+f.len)])}return o};
 function hit(A,B,px,py){const key=A.id+">"+B.id;if(cds[key]>0)return;cds[key]=.42;A.hits++;
  let d=A.dmg;if(A.k=="axe"&&A.hits%3==0)d*=3;if(sud)d*=2;B.hp-=d;B.flash=.2;B.sq=.25;
  let dx=B.x-A.x,dy=B.y-A.y;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const K=A.k=="hammer"?430:210;B.vx+=dx*K;B.vy+=dy*K;A.vx-=dx*K;A.vy-=dy*K;
  if(A.k=="sword")A.dmg+=1;else if(A.k=="dagger")A.om*=1.13;else if(A.k=="spear")A.len+=18;else if(A.k=="hammer")A.dmg+=.25;else if(A.k=="mace")A.head+=5;else if(A.k=="twin")A.dmg+=.2;
  else if(A.k=="scythe"){const hl=Math.min(2.4,A.max-A.hp);A.hp+=hl;A.healed+=hl;if(hl>.2)pop(w.T,A.x,A.y-A.r-30,"+"+hl.toFixed(1).replace(".0",""),"#7cff6b",44)}
  pop(w.T,B.x,B.y-B.r-20,"-"+(+d.toFixed(1)),d>=6?"#ff5a5a":"#ffffff",d>=6?76:58);burst(w.P,px,py,d>=6?22:12,[colOf(A),"#ffffff","#ffd23f"],420,fx,.5);
  shake=Math.max(shake,d>=6?.3:.16);AU.next(Math.min(.5,.3+d*.03),.05);AU.noise(.08,.16,d>=6?900:1800);
  if(B.hp<=0){B.hp=0;B.alive=false;burst(w.P,B.x,B.y,60,[colOf(B),"#ffffff"],700,fx,.9);AU.sfx("boom");shake=.5;
   if(fs.filter(f=>f.alive).length==1){st="ko";stT=0;slow=.9}}}
 function sub(h){
  for(const k in cds)cds[k]-=h;
  for(const f of fs){if(!f.alive)continue;f.a+=f.om*h;const s=Math.hypot(f.vx,f.vy)||1,ns=s+(V0-s)*(1-Math.exp(-h/.7));f.vx*=ns/s;f.vy*=ns/s;f.x+=f.vx*h;f.y+=f.vy*h}
  const L=fs.filter(f=>f.alive);
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const v=lnPair(L[i],L[j],1,1);if(v>260){AU.tone(190,.09,"sine",.12,-60)}}
  for(const f of L)if(walls(f)>300)AU.noise(.03,.035,3800,"highpass");
  const B=L.map(blades);
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const key=L[i].id+"x"+L[j].id;if(cds[key]>0)continue;
   let done=0;for(const a of B[i]){for(const b of B[j]){const q=segSeg(a,b);if(q[0]<L[i].w+L[j].w+Math.max(L[i].head,L[j].head)*.6){L[i].om*=-1;L[j].om*=-1;cds[key]=.3;cds[L[i].id+">"+L[j].id]=Math.max(cds[L[i].id+">"+L[j].id]||0,.12);cds[L[j].id+">"+L[i].id]=Math.max(cds[L[j].id+">"+L[i].id]||0,.12);
     burst(w.P,q[1],q[2],8,["#fff7c2","#ffffff"],360,fx,.3);AU.tone(2100,.07,"triangle",.07,900);AU.tone(3150,.05,"sine",.04);done=1;break}}if(done)break}}
  for(let i=0;i<L.length;i++){const A=L[i];for(const s of B[i])for(const T of L){if(T===A||!T.alive||!A.alive)continue;const c=segPt(T.x,T.y,s[0],s[1],s[2],s[3]),d=Math.hypot(T.x-c[0],T.y-c[1]),dh=A.head?Math.hypot(T.x-s[2],T.y-s[3])-A.head:1e9;
    if(d<T.r+A.w||dh<T.r)hit(A,T,dh<T.r?s[2]:c[0],dh<T.r?s[3]:c[1])}}}
 w.step=dt=>{
  if(w.done)return;w.t+=dt;stT+=dt;stepP(w.P,dt,0);stepT(w.T,dt);shake=Math.max(0,shake-dt);fs.forEach(f=>{f.flash=Math.max(0,f.flash-dt);f.sq=Math.max(0,f.sq-dt)});
  if(st=="bracket"){if(stT>2.4){st="intro";stT=0;AU.sfx("whoosh")}return}
  if(st=="intro"){if(stT>1.5){st="fight";stT=0;AU.sfx("pop")}return}
  if(st=="ko"){const k=slow>0?.3:1;slow-=dt;if(slow>0){const h=dt*k/4;for(let i=0;i<4;i++)sub(h)}
   if(stT>3.1){const win=fs.find(f=>f.alive);wins.push(win.id);
    if(long&&mi<6){if(mi==3)plan.push([wins[0],wins[1]],[wins[2],wins[3]]);if(mi==5)plan.push([wins[4],wins[5]]);start()}else{w.done=true}}
   else if(stT>.9&&!champ&&(!long||mi==6)){champ=fs.find(f=>f.alive);w.winner=roster[champ.id];confetti(w.P,W,fx,150);AU.chord(60,"maj",.1,.4);AU.sfx("cheer")}
   else if(stT>.9&&long&&mi<6&&!fs.cheer){fs.cheer=1;AU.sfx("sparkle")}
   return}
  clockT+=dt;const t0=four?20:long?18:19;if(clockT>t0)shr=Math.max(.6,1-(clockT-t0)*.016);
  if(!sud&&clockT>t0+10){sud=true;AU.sfx("whoosh");pop(w.T,cx,cy,"DOUBLE DAMAGE!","#ffd23f",86)}
  if(clockT>t0+27){const L=fs.filter(f=>f.alive).sort((a,b)=>b.hp/b.max-a.hp/a.max);pop(w.T,cx,cy,"TIME IS UP!","#ffd23f",90);L.slice(1).forEach(f=>{f.alive=false;burst(w.P,f.x,f.y,40,[colOf(f),"#fff"],600,fx,.8)});st="ko";stT=0;slow=0;return}
  const h=dt/4;for(let i=0;i<4&&st=="fight";i++)sub(h)};
 /* ---------- drawing ---------- */
 const mood=f=>!f.alive?"dead":st=="ko"?"happy":f.flash>0?"scared":f.hp<f.max*.3?"scared":"angry";
 function hero_(g,f,x,y,r,m,look){if(hero){cball(g,f.code,x,y,r,{face:1,mood:m,lx:look?look[0]:0,ly:look?look[1]:0})}else smiley(g,x,y,r,f.hue,m,look?look[0]:0,look?look[1]:0)}
 function hpBar(g,x,y,bw,bh,f){card(g,x,y,bw,bh,bh/2,"rgba(0,0,0,.55)","rgba(255,255,255,.85)",4);const k=clamp(f.hp/f.max,0,1);if(k>0){g.fillStyle=k>.5?"#3ddc6a":k>.25?"#ffc93d":"#ff4d4d";rrect(g,x+5,y+5,Math.max(bh-10,(bw-10)*k),bh-10,(bh-10)/2);g.fill()}
  txt(g,Math.ceil(f.hp),x+bw/2,y+bh/2+2,bh*.62,"#fff","center",800,6)}
 function panel(g,f,x,y,pw,ph,al){card(g,x,y,pw,ph,28,th.light?"rgba(255,255,255,.82)":"rgba(10,12,22,.72)",colOf(f),6);const big_=ph>300;
  if(big_){hero_(g,f,x+pw/2,y+130,96,mood(f));fitTxt(g,f.name,x+pw/2,y+268,54,pw-40,th.t1);if(hero)txt(g,WPN[f.k].n,x+pw/2,y+320,34,colOf(f));hpBar(g,x+26,y+370,pw-52,60,f);
   fitTxt(g,WPN[f.k].rule,x+pw/2,y+480,30,pw-40,th.dim,"center",700);fitTxt(g,wStat(f),x+pw/2,y+552,50,pw-40,colOf(f))}
  else{const r=ph*.3;hero_(g,f,x+26+r,y+ph/2,r,mood(f));const tx=x+52+2*r,tw=pw-(tx-x)-22;fitTxt(g,f.name+(hero?" · "+WPN[f.k].n:""),tx,y+ph*.24,ph*.25,tw,th.t1,"left");hpBar(g,tx,y+ph*.42,tw,ph*.27,f);fitTxt(g,wStat(f),tx,y+ph*.84,ph*.2,tw,colOf(f),"left")}}
 function arenaPath(g,rad){g.beginPath();if(!sides)g.arc(cx,cy,rad,0,TAU);else{const vr=rad/Math.cos(Math.PI/sides);for(let k=0;k<sides;k++){const a=rot+(k+.5)*TAU/sides;g.lineTo(cx+Math.cos(a)*vr,cy+Math.sin(a)*vr)}g.closePath()}}
 function bracket(g){g.fillStyle=th.light?"rgba(255,255,255,.9)":"rgba(6,8,16,.9)";g.fillRect(0,0,W,H);txt(g,stageN[mi]||"TOURNAMENT",W/2,110,84,th.acc,"center",800,10);txt(g,"NEXT MATCH",W/2,190,40,th.dim);
  const col=(ids,x,y0,gap,r)=>ids.forEach((id,i)=>{const f=roster[id],y=y0+i*gap,act=plan[mi].includes(id);if(id==null){circ(g,x,y,r,"rgba(128,128,128,.3)");txt(g,"?",x,y,r,th.dim);return}
   const out=wins.length&&!wins.includes(id)&&plan.slice(0,mi).some(p=>p.includes(id));g.globalAlpha=out?.3:1;if(act){circ(g,x,y,r+12,th.acc)}hero_(g,{...f},x,y,r,out?"dead":"");fitTxt(g,f.name,x,y+r+26,28,190,th.t1);g.globalAlpha=1});
  const q=[0,1,2,3,4,5,6,7];q.forEach((id,i)=>{const left=i<4,x=left?190:W-190,y=330+(i%4)*185;col([id],x,y,0,58)});
  [0,1,2,3].forEach(i=>{const left=i<2,x=left?520:W-520,y=420+(i%2)*370;col([wins[i]],x,y,0,66)});
  [4,5].forEach((k,i)=>col([wins[k]],i?W-800:800,605,0,76));crownIcon(g,W/2,560,110);txt(g,"VS",W/2,680,60,th.t1)}
 w.draw=(g,sc)=>{
  g.setTransform(sc,0,0,sc,0,0);drawBG(g,BG,w.t);
  if(st=="bracket"){bracket(g);return}
  const sh=shake>0?shakeXY(w.t,shake*26):[0,0];g.save();g.translate(sh[0],sh[1]);
  /* arena */
  const rad=RR*shr;g.save();arenaPath(g,rad+16);g.fillStyle="rgba(0,0,0,.45)";g.fill();arenaPath(g,rad);const ag=g.createRadialGradient(cx,cy,rad*.1,cx,cy,rad*1.1);ag.addColorStop(0,th.light?"#ffffff":"#1b2233");ag.addColorStop(1,th.light?"#e9e3f2":"#0a0d16");g.fillStyle=ag;g.fill();
  g.clip();g.globalAlpha=.1;g.strokeStyle=th.rc;g.lineWidth=3;for(let i=1;i<4;i++){g.beginPath();g.arc(cx,cy,rad*i/4,0,TAU);g.stroke()}g.globalAlpha=1;g.restore();
  arenaPath(g,rad);g.lineWidth=14;g.strokeStyle=sud?"#ff4d4d":shr<1?"#ffc93d":th.rc;g.shadowColor=g.strokeStyle;g.shadowBlur=26;g.stroke();g.shadowBlur=0;
  for(const f of fs){if(!f.alive)continue;const sq=1+Math.sin(f.sq*40)*f.sq*.5;for(let k=0;k<(f.two?2:1);k++)drawWeapon(g,f,f.a+k*Math.PI,colOf(f));
   const o=fs.find(q=>q!==f&&q.alive),lx=o?clamp((o.x-f.x)/200,-1,1):0,ly=o?clamp((o.y-f.y)/200,-1,1):0;hero_(g,f,f.x,f.y,f.r*sq,mood(f),[lx,ly]);
   if(f.flash>0){g.globalAlpha=f.flash*3;circ(g,f.x,f.y,f.r*sq,"#ffffff");g.globalAlpha=1}
   const bw=f.r*2.1;hpBar(g,f.x-bw/2,f.y-f.r-46,bw,30,f)}
  drawP(g,w.P);drawT(g,w.T);g.restore();
  /* HUD */
  if(long){txt(g,stageN[mi],W/2,70,56,th.acc,"center",800,8);panel(g,fs[0],40,250,410,620);panel(g,fs[1],W-450,250,410,620);txt(g,"VS",W/2,H-36,1,"rgba(0,0,0,0)")}
  else{txt(g,four?"LAST ONE STANDING":"WHO WINS?",W/2,112,four?78:96,th.t1,"center",800,12);
   if(four){txt(g,"4 WEAPONS · EVERY HIT MAKES THEM STRONGER",W/2,192,34,th.acc);fs.forEach((f,i)=>{g.globalAlpha=f.alive?1:.35;panel(g,f,40+(i%2)*510,240+(i>>1)*170,490,152);g.globalAlpha=1});txt(g,"COMMENT YOUR PICK!",W/2,1628,54,th.acc,"center",800,8)}
   else{fitTxt(g,fs[0].name+"  vs  "+fs[1].name,W/2,208,60,980,th.acc,"center",800,8);panel(g,fs[0],36,268,496,190);panel(g,fs[1],548,268,496,190);
    fs.forEach((f,i)=>{card(g,60,1560+i*104,960,88,22,th.light?"rgba(255,255,255,.8)":"rgba(10,12,22,.7)",colOf(f),5);fitTxt(g,WPN[f.k].n+":  "+WPN[f.k].rule,W/2,1606+i*104,38,900,th.t1)})}}
  if(st=="fight"&&shr<1&&!sud&&clockT%1<.6)txt(g,"ARENA IS SHRINKING!",cx,cy-RR-(long?-RR*2-30:34),long?40:44,"#ffc93d","center",800,8);
  if(st=="intro"){const k=ease(clamp(stT/.35,0,1));g.globalAlpha=k;txt(g,long?"FIGHT!":"PICK ONE!",cx,cy,150*k,"#ffffff","center",800,18);txt(g,stT>.9?"GO!":"READY",cx,cy+120,70,th.acc,"center",800,10);g.globalAlpha=1}
  if(st=="ko"&&stT>.9){const win=fs.find(f=>f.alive),k=easeBack(clamp((stT-.9)/.4,0,1)),bw=long?900:900,bh=long?430:560,bx=W/2-bw/2,by=cy-bh/2;g.save();g.translate(W/2,cy);g.scale(k,k);g.translate(-W/2,-cy);
   card(g,bx,by,bw,bh,48,th.light?"rgba(255,255,255,.95)":"rgba(8,10,20,.93)",colOf(win),10);const fin=!long||mi==6;if(fin)crownIcon(g,W/2,by+70,110);txt(g,fin?"WINNER":"ADVANCES",W/2,by+(fin?165:90),60,th.acc);
   hero_(g,win,W/2,by+bh*.56,long?86:120,"happy");fitTxt(g,win.name,W/2,by+bh-78,long?70:84,bw-80,colOf(win),"center",800,8);g.restore()}
  drawBrand(g,W,H,th)};
 return w;
}};
startApp(DUEL);
