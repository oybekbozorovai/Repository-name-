/* Color Sort: mixed balls in glass tubes get sorted by colour, one ball at a time. A solver finds the moves; the balls just follow them. */
function sortSolve(start,cap,limit){
 const key=t=>t.map(x=>x.join(",")).sort().join("|"),uni=x=>x.every(c=>c==x[0]);
 const hh=t=>{let h=0;const seen={};for(const x of t){if(!x.length)continue;let run=1;while(run<x.length&&x[run]==x[0])run++;h+=x.length-run;if(seen[x[0]])h+=run;else seen[x[0]]=1}return h};
 const heap=[],push=n=>{heap.push(n);let i=heap.length-1;while(i>0){const p=(i-1)>>1;if(heap[p].f<=heap[i].f)break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}},
 popm=()=>{const top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;let i=0;for(;;){let l=2*i+1,r=l+1,m=i;if(l<heap.length&&heap[l].f<heap[m].f)m=l;if(r<heap.length&&heap[r].f<heap[m].f)m=r;if(m==i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m}}return top};
 const seen=new Set([key(start)]);push({t:start,g:0,f:hh(start)*3,p:null,mv:null});let n=0;
 while(heap.length&&n++<limit){const cur=popm(),t=cur.t;if(hh(t)==0&&t.every(x=>!x.length||x.length==cap)){const out=[];for(let c=cur;c.p;c=c.p)out.push(c.mv);return out.reverse()}
  for(let i=0;i<t.length;i++){const a=t[i];if(!a.length||(a.length==cap&&uni(a)))continue;const c=a[a.length-1];let usedEmpty=false;
   for(let j=0;j<t.length;j++){if(j==i)continue;const b=t[j];if(b.length>=cap)continue;if(b.length){if(b[b.length-1]!=c)continue}else{if(usedEmpty||uni(a))continue;usedEmpty=true}
    if(cur.mv&&cur.mv[0]==j&&cur.mv[1]==i)continue;const nt=t.map((x,q)=>q==i?x.slice(0,-1):q==j?x.concat(c):x),k=key(nt);if(seen.has(k))continue;seen.add(k);push({t:nt,g:cur.g+1,f:cur.g+1+hh(nt)*3,p:cur,mv:[i,j]})}}}
 return null}
const SORTG={
 id:"color-sort",name:"Color Sort",h1:"Color <b>Sort</b>",
 lead:"Aralash rangli sharchalar shisha idishlarga birma-bir, rangiga qarab teriladi. Har tushgan sharcha kuyning bitta notasini chaladi.",
 pvFrames:420,thumbFrames:900,
 fields:[{id:"ch",label:"Kanal nomi",type:"text",def:"Color Sort"},{id:"ep",label:"Epizod",type:"num",def:1},
 {id:"fmt",label:"Format",type:"select",opts:[["short","Shorts: bitta topshiriq"],["long","Uzun video: 8 bosqich"]],def:"short"},
 {id:"k",label:"Ranglar soni",type:"select",opts:[["auto","Har safar yangi"],["6","6 ta rang"],["7","7 ta rang"],["8","8 ta rang"]],def:"auto"},
 {id:"skin",label:"Sharchalar",type:"select",opts:[["smile","Smayliklar"],["plain","Yaltiroq sharlar"]],def:"smile"},
 F_THEME2,F_INST,F_MEL,F_PAD],
 build(S){
 const R=RNG(S.seed),fx=RNG(S.seed+"fx"),audio=pickAudio(S,R),th=pickTheme(S,R);if(S.pad!="off")audio.pad=1;
 const long=S.fmt=="long",W=long?1920:1080,H=long?1080:1920,BG=makeBG(th,R,W,H),CAP=4;
 const levels=long?[4,5,6,7,8,9,10,11]:[S.k&&S.k!="auto"?+S.k:R.pick([6,7,7,8])],h0=R.f(0,360),smile=S.skin!="plain";
 const AR=long?{x:50,y:240,w:1820,h:790}:{x:30,y:450,w:1020,h:1200};
 const w={dims:[W,H],t:0,P:[],T:[],done:false,winner:null};
 let li=-1,K=0,tubes=[],moves=[],mi=0,ph=0,mt=1,st="intro",stT=0,pos=[],rB=50,fly=null,total=0,doneT=[],hues=[],lvMoves=[],jump=0;
 function setup(){li++;K=levels[li];const n=K+2;hues=[];for(let i=0;i<K;i++)hues.push([(h0+i*360/K+li*23)%360,i%2?78:92,i%3==1?50:i%3==2?64:57]);
  for(let tr=0;tr<12;tr++){const bag=[];for(let c=0;c<K;c++)for(let q=0;q<CAP;q++)bag.push(c);const sh=R.shuf(bag);tubes=[];for(let i=0;i<K;i++)tubes.push(sh.slice(i*CAP,i*CAP+CAP));tubes.push([],[]);tubes=R.shuf(tubes.slice(0,K)).concat([[],[]]);
   if(tubes.some(x=>x.length&&x.every(c=>c==x[0])))continue;moves=sortSolve(tubes.map(x=>x.slice()),CAP,K>7?80000:30000);if(moves&&moves.length>=K*3)break}
  if(!moves){tubes=[];for(let c=0;c<K;c++)tubes.push([c,c,c,c]);tubes.push([],[]);moves=[];const tk=[];for(let q=0;q<K*7;q++){const src=[],dst=[];tubes.forEach((x,i)=>{if(x.length)src.push(i);if(x.length<CAP)dst.push(i)});const i=R.pick(src),j=R.pick(dst.filter(d=>d!=i));tubes[j].push(tubes[i].pop());tk.push([j,i])}moves=tk.reverse()}
  /* layout: one or two rows, whichever gives bigger balls */
  let best=null;for(const rows of [1,2]){const cols=Math.ceil(n/rows),cw=AR.w/cols,ch=AR.h/rows,r=Math.min(cw*.36,(ch-150)/8.35,78);if(!best||r>best.r)best={rows,cols,cw,ch,r}}
  rB=best.r;pos=[];for(let i=0;i<n;i++){const row=Math.floor(i/best.cols),inRow=row==best.rows-1?n-row*best.cols:best.cols,col=i-row*best.cols;pos.push({x:AR.x+AR.w/2+(col-(inRow-1)/2)*best.cw,b:AR.y+(row+1)*best.ch-26})}
  mi=0;ph=0;doneT=tubes.map(()=>0);lvMoves[li]=moves.length;mt=long?clamp(60/moves.length,.7,1.3):clamp(46/moves.length,.6,1.2);fly=null;st="intro";stT=0}
 setup();
 const slotY=(i,s)=>pos[i].b-rB-8-s*(2*rB+5),topY=i=>pos[i].b-CAP*(2*rB+5)-rB-46;
 const TIT=long?["8 Levels of Satisfying Color Sort | Relax and Watch #{ep}","Color Sort Puzzle Solves Itself: 4 to 11 Colors #{ep}","The Most Satisfying Ball Sort You Will See Today #{ep}"]:
  ["Satisfying Color Sort: {k} Colors, {m} Moves #{ep}","Can It Sort All {k} Colors? #{ep}","This Puzzle Solves Itself | Color Sort #{ep}","Oddly Satisfying Ball Sort in {m} Moves #{ep}","Watch Every Ball Find Its Color #{ep}"];
 const yt=()=>ytText(ytPick(S.seed,TIT,{ep:S.ep,k:levels[0],m:lvMoves[0]}),[long?"Eight levels, from 4 colors up to 11. Every ball lands on its own color.":levels[0]+" colors, "+(levels[0]+2)+" tubes, solved in "+lvMoves[0]+" moves.","Every drop plays the next note of the melody.","Did you see the solution before the end? Comment how many moves you would need!"],
  "color sort, ball sort puzzle, satisfying, oddly satisfying, sorting simulation, relaxing, asmr, puzzle solved, color sorting, simulation shorts","#shorts #satisfying #colorsort #puzzle");
 w.meta={dna:[["Ranglar",levels.join(", ")],["Yurishlar",String(moves.length)],["Dizayn",th.n],["Musiqa",INST_N[audio.inst]]],yt:yt()};
 w.metaFinal=yt;w.audioStart=()=>{applyAudio(audio,RNG(S.seed+"au"));AU.chord(60,"maj",.06,.3)};
 const full=x=>x.length==CAP&&x.every(c=>c==x[0]);
 w.step=dt=>{
  if(w.done)return;w.t+=dt;stT+=dt;stepP(w.P,dt,900);stepT(w.T,dt);jump+=dt;doneT=doneT.map(v=>v>0?v+dt:0);
  if(st=="intro"){if(stT>1.5){st="play";stT=0}return}
  if(st=="lv"){if(stT>2.3){if(li<levels.length-1)setup();else{st="end";stT=0}}return}
  if(st=="end"){if(stT>(long?3.2:2.6))w.done=true;return}
  if(mi>=moves.length){st=long?"lv":"end";stT=0;confetti(w.P,W,fx,long?90:150);AU.chord(60,"maj",.1,.4);AU.sfx(long&&li<levels.length-1?"sparkle":"cheer");return}
  const mv=moves[mi],same=mi>0&&moves[mi-1][0]==mv[0]&&moves[mi-1][1]==mv[1],T=mt*(same?.72:1);
  if(!fly){const c=tubes[mv[0]].pop();fly={c,from:mv[0],to:mv[1],s0:tubes[mv[0]].length,s1:tubes[mv[1]].length};ph=0;AU.noise(.05,.07,2600);total++}
  ph+=dt/T;
  if(ph>=1){tubes[fly.to].push(fly.c);const x=pos[fly.to].x,y=slotY(fly.to,fly.s1);AU.next(.42,.03);burst(w.P,x,y+rB,6,[hsl(...hues[fly.c]),"#ffffff"],220,fx,.35);
   if(full(tubes[fly.to])){doneT[fly.to]=.001;AU.sfx("sparkle");burst(w.P,x,topY(fly.to)+60,34,[hsl(...hues[fly.c]),"#ffffff","#ffd23f"],520,fx,.8);pop(w.T,x,topY(fly.to)-10,"✓",hsl(hues[fly.c][0],90,65),80)}
   fly=null;mi++}};
 function ball(g,c,x,y,r,m,lx,ly){const hu=hues[c];if(smile){smiley(g,x,y,r,hu[0],m,lx,ly,hu[1])}else{circ(g,x,y+r*.09,r*1.02,"rgba(0,0,0,.35)");const gr=g.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);gr.addColorStop(0,hsl(hu[0],hu[1],hu[2]+14));gr.addColorStop(1,hsl(hu[0],hu[1],hu[2]-14));g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();gloss(g,x,y,r,1);g.lineWidth=Math.max(2,r*.07);g.strokeStyle="rgba(0,0,0,.8)";g.beginPath();g.arc(x,y,r,0,TAU);g.stroke()}}
 function flyPos(){const a=pos[fly.from],b=pos[fly.to],y0=slotY(fly.from,fly.s0),y1=slotY(fly.to,fly.s1),ya=Math.min(topY(fly.from),topY(fly.to))-rB*.2,p=ph;
  if(p<.3){const k=ease(p/.3);return[a.x,lerp(y0,topY(fly.from),k),1]}
  if(p<.68){const k=(p-.3)/.38,e=k*k*(3-2*k);return[lerp(a.x,b.x,e),lerp(topY(fly.from),topY(fly.to),e)-Math.sin(k*Math.PI)*(rB*1.1+Math.abs(b.x-a.x)*.08)+0*ya,1]}
  const k=(p-.68)/.32;return[b.x,lerp(topY(fly.to),y1,k*k),1]}
 w.draw=(g,sc)=>{
  g.setTransform(sc,0,0,sc,0,0);drawBG(g,BG,w.t);
  const fp=fly?flyPos():null,lt=th.light,solved=tubes.filter(full).length;
  tubes.forEach((x,i)=>{const p=pos[i],tw=rB*2+26,thh=CAP*(2*rB+5)+34,tx=p.x-tw/2,ty=p.b-thh,dn=doneT[i]>0;
   g.fillStyle=lt?"rgba(0,0,0,.06)":"rgba(255,255,255,.07)";g.beginPath();g.moveTo(tx,ty);g.lineTo(tx,p.b-tw/2);g.arc(p.x,p.b-tw/2,tw/2,Math.PI,0,true);g.lineTo(tx+tw,ty);g.closePath();g.fill();
   x.forEach((c,s)=>{const y=slotY(i,s),land=fly==null&&s==x.length-1?0:0,hop=dn?Math.max(0,Math.sin((doneT[i]*9-s*.7)))*Math.max(0,1-doneT[i])*rB*.45:st=="end"||st=="lv"?Math.abs(Math.sin(jump*6+i+s*.6))*rB*.18:0;
    const lx=fp?clamp((fp[0]-p.x)/300,-1,1):0,ly=fp?clamp((fp[1]-y)/300,-1,1):0;ball(g,c,p.x,y-hop,rB,dn||st=="end"||st=="lv"?"happy":"",lx,ly)});
   g.lineWidth=7;g.strokeStyle=dn?hsl(hues[x[0]][0],90,65):lt?"rgba(0,0,0,.55)":"rgba(255,255,255,.75)";if(dn){g.shadowColor=g.strokeStyle;g.shadowBlur=24}g.beginPath();g.moveTo(tx,ty);g.lineTo(tx,p.b-tw/2);g.arc(p.x,p.b-tw/2,tw/2,Math.PI,0,true);g.lineTo(tx+tw,ty);g.stroke();g.shadowBlur=0;
   g.lineWidth=5;g.strokeStyle="rgba(255,255,255,.35)";g.beginPath();g.moveTo(tx+12,ty+16);g.lineTo(tx+12,p.b-tw/2-6);g.stroke();
   g.lineWidth=9;g.lineCap="round";g.strokeStyle=g.strokeStyle=dn?hsl(hues[x[0]][0],90,65):lt?"rgba(0,0,0,.55)":"rgba(255,255,255,.75)";g.beginPath();g.moveTo(tx-8,ty);g.lineTo(tx+4,ty);g.moveTo(tx+tw-4,ty);g.lineTo(tx+tw+8,ty);g.stroke()});
  if(fly){const sq=ph>.68?1+.0*ph:1;ball(g,fly.c,fp[0],fp[1],rB*1.06*sq,"happy",0,ph<.3?-1:ph>.68?1:0)}
  drawP(g,w.P);drawT(g,w.T);
  /* HUD */
  const c1=lt?"rgba(255,255,255,.85)":"rgba(10,12,22,.72)";
  if(long){txt(g,"COLOR SORT",330,82,76,th.t1,"center",800,10);card(g,690,34,340,100,26,c1,th.acc,5);txt(g,"LEVEL "+(li+1)+" / "+levels.length,860,86,48,th.t1);card(g,1060,34,340,100,26,c1,th.rc,5);txt(g,"MOVES "+mi,1230,86,48,th.t1);card(g,1430,34,440,100,26,c1,th.rc,5);txt(g,"SORTED "+solved+" / "+K,1650,86,48,th.t1);
   txt(g,K+" COLORS · CAN IT SORT THEM ALL?",W/2,186,40,th.acc,"center",800,6)}
  else{txt(g,"COLOR SORT",W/2,104,104,th.t1,"center",800,12);txt(g,"CAN IT SORT ALL "+K+" COLORS?",W/2,196,46,th.acc,"center",800,8);
   card(g,60,258,460,130,30,c1,th.rc,6);txt(g,"MOVES",170,324,34,th.dim,"center",700);txt(g,mi,370,326,84,th.t1,"center",800,6);
   card(g,560,258,460,130,30,c1,th.acc,6);txt(g,"SORTED",680,324,34,th.dim,"center",700);txt(g,solved+" / "+K,890,326,76,th.t1,"center",800,6)}
  const mx=W/2,my=long?600:1050;
  if(st=="intro"){const k=ease(clamp(stT/.35,0,1));g.globalAlpha=k*clamp((1.5-stT)/.25,0,1);card(g,mx-430,my-110,860,220,44,"rgba(0,0,0,.72)",th.acc,8);txt(g,long?"LEVEL "+(li+1):"WATCH CLOSELY",mx,my-28,92,"#ffffff","center",800,10);txt(g,moves.length+" MOVES TO SORT "+K+" COLORS",mx,my+56,42,th.acc);g.globalAlpha=1}
  if((st=="end"||st=="lv")&&stT>.5){const k=easeBack(clamp((stT-.5)/.4,0,1));g.save();g.translate(mx,my);g.scale(k,k);g.translate(-mx,-my);card(g,mx-430,my-170,860,340,48,lt?"rgba(255,255,255,.95)":"rgba(8,10,20,.93)",th.acc,10);
   txt(g,st=="lv"&&li<levels.length-1?"LEVEL "+(li+1)+" DONE!":"PERFECT!",mx,my-56,108,th.acc,"center",800,10);txt(g,"SORTED IN "+lvMoves[li]+" MOVES",mx,my+70,56,th.t1);g.restore()}
  drawBrand(g,W,H,th)};
 return w;
}};
startApp(SORTG);
