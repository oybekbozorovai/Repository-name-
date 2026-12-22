/* Rule Race: two bouncing balls break through the same tower of floors. Each side grows its power by a different rule.
   Gravity is constant; every bounce launches at the same speed, so both sides hit at the same rhythm and only the rule decides. */
function prRule(kind,v,ev){
 if(kind=="mulF")return{kind,big:"×"+v,small:ev==2?"EVERY 2 FLOORS":"EVERY FLOOR",hit:p=>p,floor:(p,n)=>n%(ev||1)==0?p*v:p};
 if(kind=="addH")return{kind,big:"+"+v,small:"EVERY HIT",hit:p=>p+v,floor:p=>p};
 if(kind=="mulH")return{kind,big:"×"+v,small:"EVERY HIT",hit:p=>p*v,floor:p=>p};
 return{kind,big:"+"+v,small:"EVERY FLOOR",hit:p=>p,floor:p=>p+v}}
function prHits(rule,hps){let p=1,h=0;for(let k=0;k<hps.length;k++){let hp=hps[k];while(hp>0&&h<4000){hp-=p;h++;p=rule.hit(p)}p=rule.floor(p,k+1)}return h}
const POWER={
 id:"rule-race",name:"Rule Race",h1:"Rule <b>Race</b>",
 lead:"Ikki shar bir xil qavatlarni sindirib pastga tushadi. Birining kuchi har qavatda ko'payadi, ikkinchisiniki har zarbada oshadi. Kim birinchi yetib boradi?",
 pvFrames:420,thumbFrames:700,
 fields:[{id:"ch",label:"Kanal nomi",type:"text",def:"Rule Race"},{id:"ep",label:"Epizod",type:"num",def:1},
 {id:"duo",label:"Qoidalar",type:"select",opts:[["auto","Har safar yangi"],["ma","Ko'paytirish va qo'shish"],["mm","Ikki xil ko'paytirish"],["aa","Ikki xil qo'shish"]],def:"auto"},
 {id:"floors",label:"Qavatlar soni",type:"select",opts:[["auto","Har safar yangi"],["8","8 qavat"],["10","10 qavat"],["12","12 qavat"]],def:"auto"},
 F_THEME2,F_INST,F_MEL,F_PAD],
 build(S){
 const R=RNG(S.seed),fx=RNG(S.seed+"fx"),audio=pickAudio(S,R),th=pickTheme(S,R);if(S.pad!="off")audio.pad=1;
 const W=1080,H=1920,BG=makeBG(th,R,W,H),nF=S.floors&&S.floors!="auto"?+S.floors:R.pick([8,9,10,11,12]),duo=S.duo&&S.duo!="auto"?S.duo:R.pick(["ma","ma","ma","mm","aa"]);
 /* pick two rules, then find a tower (base, growth) on which both need almost the same number of hits */
 const mf=()=>R.pick([["mulF",2],["mulF",2],["mulF",1.5],["mulF",3,2]]),ah=()=>["addH",R.pick([1,2,3])],af=()=>["addF",R.pick([5,10,20])],mh=()=>["mulH",R.pick([1.1,1.15,1.2])];
 let best=null;
 for(let tr=0;tr<14&&!(best&&best.d<=1&&best.ok);tr++){const pa=duo=="aa"?ah():mf(),pb=duo=="ma"?(R()<.7?ah():af()):duo=="mm"?(pa[2]?["mulF",2]:R()<.6?mh():["mulF",3,2]):af();
  const ra=prRule(...pa),rb=prRule(...pb);if(ra.big+ra.small==rb.big+rb.small)continue;
  for(const base of [3,4,5,6,8,10])for(let gr=1.15;gr<=2.6;gr+=.01){const hps=[];for(let k=0;k<nF;k++)hps.push(Math.max(2,Math.round(base*Math.pow(gr,k))));const a=prHits(ra,hps),b=prHits(rb,hps),d=Math.abs(a-b),ok=Math.min(a,b)>=30&&Math.max(a,b)<=46;
   const sc=(ok?0:1000)+d*10+fx()*8;if(!best||sc<best.sc)best={sc,d,ok,ra,rb,hps,a,b}}}
 const swap=R()<.5,rules=swap?[best.rb,best.ra]:[best.ra,best.rb],hps=best.hps,h0=R.f(0,360),hue=[h0,(h0+R.pick([150,180,210]))%360];
 const GAP=430,TH=100,G=2600,VJ=1050,BR=66,X0=[70,565],SW=445,VT=470,VH=1170;
 const side=i=>({i,rule:rules[i],p:1,fl:0,hp:hps.slice(),x:X0[i]+SW/2+R.f(-90,90),y:-BR-R.f(180,330),vx:R.pick([-1,1])*R.f(130,210),vy:0,cam:-540,hits:0,fin:0,sq:0,fl_t:0,brk:[]});
 const Sd=[side(0),side(1)];
 const w={dims:[W,H],t:0,P:[],T:[],done:false,winner:null};
 const rn=r=>r.big+" "+r.small.toLowerCase(),nm2=rules.map(rn);
 const TIT=["{a} vs {b}: Who Breaks Through First? #{ep}","Multiply or Add? Pick a Side! #{ep}","{a} vs {b} | Which Rule Is Stronger? #{ep}","Which Ball Reaches the Bottom First? {a} vs {b} #{ep}","Pick One: {a} or {b}? #{ep}"];
 const ytOf=win=>ytText(ytPick(S.seed,TIT,{ep:S.ep,a:rules[0].big,b:rules[1].big}),["Left ball: "+nm2[0]+". Right ball: "+nm2[1]+".","Same "+nF+" floors, same bounce. Only the rule is different.",win?"Winner: "+win+"!":"Pick a side before the first hit and comment your choice!"],
  "satisfying simulation, physics simulation, bouncing ball, multiply simulation, x2 vs, which is stronger, math simulation, who wins, pick a side, simulation shorts","#shorts #simulation #satisfying #math");
 w.meta={dna:[["Qoidalar",nm2.join("  /  ")],["Qavatlar",nF+" ta: "+hps.slice(0,4).join(", ")+"…"],["Zarbalar",best.a+" va "+best.b],["Dizayn",th.n],["Musiqa",INST_N[audio.inst]]],yt:ytOf(null)};
 w.metaFinal=()=>ytOf(w.winner&&w.winner.name);w.audioStart=()=>{applyAudio(audio,RNG(S.seed+"au"));AU.chord(60,"maj",.06,.3)};
 let st="intro",stT=0,lead=-1,shake=0,subT=0;
 const depth=s=>s.fin?nF+1:s.fl+clamp((s.y+BR-(s.fl-1)*GAP)/GAP,0,.99);
 function sub(s,h){
  if(s.fin)return;s.vy+=G*h;s.x+=s.vx*h;s.y+=s.vy*h;
  if(s.x<X0[s.i]+BR){s.x=X0[s.i]+BR;s.vx=Math.abs(s.vx)}if(s.x>X0[s.i]+SW-BR){s.x=X0[s.i]+SW-BR;s.vx=-Math.abs(s.vx)}
  const Y=s.fl*GAP;
  if(s.y+BR>=Y&&s.vy>0){
   if(s.fl>=nF){s.y=Y-BR;s.fin=w.t+subT;s.vy=0;burst(w.P,s.x,VT+540,50,[hsl(hue[s.i],90,62),"#fff","#ffd23f"],700,fx,.9);return}
   const d=s.p;s.hp[s.fl]-=d;s.hits++;s.sq=.2;s.p=s.rule.hit(s.p);const sy=VT+(Y-s.cam);pop(w.T,X0[s.i]+SW/2,sy-60,"-"+big(d),"#ffffff",56);AU.next(.34,.04);shake=Math.max(shake,.1);
   if(s.hp[s.fl]<=0){s.brk.push({k:s.fl,t:0});const c=hsl(hue[s.i],80,58);for(let q=0;q<5;q++)burst(w.P,X0[s.i]+SW*(q+.5)/5,sy+TH/2,7,[c,"#ffffff",hsl(hue[s.i],70,40)],520,fx,.7);
    s.fl++;s.p=s.rule.floor(s.p,s.fl);s.vy=0;s.fl_t=.5;AU.noise(.16,.25,500,"lowpass");AU.tone(150,.2,"sine",.28,-70);shake=.3;pop(w.T,X0[s.i]+SW/2,sy-150,s.rule.kind[3]=="F"&&s.rule.floor(1,s.fl)!=1?s.rule.big+"!":"BREAK!",hsl(hue[s.i],95,72),74)}
   else{s.y=Y-BR;s.vy=-VJ}}}
 w.step=dt=>{
  if(w.done)return;w.t+=dt;stT+=dt;stepP(w.P,dt,1500);stepT(w.T,dt);shake=Math.max(0,shake-dt);
  Sd.forEach(s=>{s.sq=Math.max(0,s.sq-dt);s.fl_t=Math.max(0,s.fl_t-dt);const tg=Math.min(s.fl,nF)*GAP-540;s.cam+=(tg-s.cam)*(1-Math.exp(-dt*5))});
  if(st=="intro"){if(stT>1.5){st="run";stT=0;AU.sfx("pop")}return}
  if(st=="end"){if(stT<2.2){const h=dt/4;for(let i=0;i<4;i++)Sd.forEach(s=>sub(s,h))}if(stT>3.4)w.done=true;return}
  const h=dt/4;for(let i=0;i<4;i++){subT=i*h;Sd.forEach(s=>sub(s,h))}
  const d0=depth(Sd[0]),d1=depth(Sd[1]),ld=Math.abs(d0-d1)<.35?lead:d0>d1?0:1;
  if(ld!=lead){if(lead>=0&&stT>3){pop(w.T,W/2,VT+90,"LEAD CHANGE!","#ffd23f",70);AU.sfx("sparkle")}lead=ld}
  const f=Sd.filter(s=>s.fin);if(f.length){const win=f.sort((a,b)=>a.fin-b.fin)[0];w.winner={name:rn(win.rule),i:win.i};st="end";stT=0;confetti(w.P,W,fx,150);AU.chord(60,"maj",.1,.4);AU.sfx("cheer")}
  if(stT>75){const win=d0>=d1?Sd[0]:Sd[1];w.winner={name:rn(win.rule),i:win.i};st="end";stT=0}};
 w.draw=(g,sc)=>{
  g.setTransform(sc,0,0,sc,0,0);drawBG(g,BG,w.t);
  txt(g,"WHO BREAKS THROUGH FIRST?",W/2,74,60,th.t1,"center",800,10);
  const sh=shake>0?shakeXY(w.t,shake*20):[0,0];
  Sd.forEach(s=>{const x=X0[s.i],c=hsl(hue[s.i],90,60),lt=th.light;
   card(g,x-20,150,SW+40,290,30,lt?"rgba(255,255,255,.85)":"rgba(10,12,22,.72)",c,lead==s.i?10:5);
   fitTxt(g,s.rule.big,x+108,262,124,196,c,"center",800,10);fitTxt(g,s.rule.small,x+335,222,36,220,th.t1);
   txt(g,"POWER",x+335,286,26,th.dim,"center",700);fitTxt(g,big(s.p),x+335,340,66,210,th.t1,"center",800,6);
   card(g,x-8,400,SW+16,22,11,"rgba(0,0,0,.5)");g.fillStyle=c;rrect(g,x-5,403,Math.max(16,(SW+10)*clamp(depth(s)/(nF+.01),0,1)),16,8);g.fill();
   if(lead==s.i&&st!="intro")crownIcon(g,x+SW/2,152,62);
   /* shaft */
   g.save();g.translate(sh[0],sh[1]);rrect(g,x,VT,SW,VH,26);g.fillStyle=lt?"#ffffff":"#10141f";g.fill();g.save();rrect(g,x,VT,SW,VH,26);g.clip();
   for(let k=0;k<=nF;k++){const y=VT+(k*GAP-s.cam);if(y<VT-TH||y>VT+VH+20)continue;
    if(k==nF){for(let a=0;a<12;a++)for(let b=0;b<2;b++){g.fillStyle=(a+b)%2?"#111":"#fff";g.fillRect(x+a*SW/12,y+b*22,SW/12+1,22)}txt(g,"FINISH",x+SW/2,y+90,58,c,"center",800,8);continue}
    if(k<s.fl)continue;const fr=clamp(s.hp[k]/hps[k],0,1),hit=k==s.fl&&s.sq>0?s.sq*30:0;
    g.fillStyle="rgba(0,0,0,.4)";rrect(g,x+14,y+10+hit,SW-28,TH,18);g.fill();const gr=g.createLinearGradient(0,y,0,y+TH);gr.addColorStop(0,hsl(hue[s.i]+k*9,62,lt?62:50));gr.addColorStop(1,hsl(hue[s.i]+k*9,62,lt?46:32));g.fillStyle=gr;rrect(g,x+14,y+hit,SW-28,TH,18);g.fill();
    g.fillStyle="rgba(255,255,255,.22)";rrect(g,x+26,y+8+hit,SW-52,14,7);g.fill();
    if(fr<1){g.strokeStyle="rgba(0,0,0,.6)";g.lineWidth=5;g.lineJoin="round";const nC=Math.ceil((1-fr)*5);for(let q=0;q<nC;q++){const cxk=x+40+((k*53+q*97)%(SW-80));g.beginPath();g.moveTo(cxk,y+hit);g.lineTo(cxk+((q*37+k*11)%40-20),y+TH*.45+hit);g.lineTo(cxk+((q*61+k*23)%50-25),y+TH+hit);g.stroke()}}
    fitTxt(g,big(Math.max(0,Math.ceil(s.hp[k]))),x+SW/2,y+TH/2+3+hit,62,SW-70,"#ffffff","center",800,8);
    txt(g,k+1,x+38,y-22,26,th.dim,"center",700)}
   const by=VT+(s.y-s.cam),m=st=="end"?(w.winner.i==s.i?"happy":"dead"):s.fl_t>0?"happy":lead>=0&&lead!=s.i?"scared":"angry",sq=1+Math.sin(s.sq*40)*s.sq*.7;
   g.save();g.translate(s.x,by);g.scale(sq,2-sq);smiley(g,0,0,BR,hue[s.i],m,0,.6);g.restore();
   card(g,s.x-78,by-BR-66,156,52,26,"rgba(0,0,0,.78)",c,4);fitTxt(g,big(s.p),s.x,by-BR-38,38,136,"#fff");
   g.restore();rrect(g,x,VT,SW,VH,26);g.lineWidth=10;g.strokeStyle=c;g.shadowColor=c;g.shadowBlur=lead==s.i?30:10;g.stroke();g.shadowBlur=0;g.restore()});
  drawP(g,w.P);drawT(g,w.T);
  txt(g,"VS",W/2,128,44,th.acc,"center",800,8);
  if(st=="intro"){const k=ease(clamp(stT/.35,0,1));g.globalAlpha=k;txt(g,"PICK A SIDE!",W/2,1050,132*k,"#ffffff","center",800,18);g.globalAlpha=1}
  if(st=="end"&&stT>.7){const k=easeBack(clamp((stT-.7)/.4,0,1)),wi=w.winner.i,c=hsl(hue[wi],90,62);g.save();g.translate(W/2,1050);g.scale(k,k);g.translate(-W/2,-1050);card(g,90,760,900,580,48,th.light?"rgba(255,255,255,.95)":"rgba(8,10,20,.93)",c,10);
   crownIcon(g,W/2,835,110);smiley(g,W/2,1010,120,hue[wi],"happy");fitTxt(g,rules[wi].big+" "+rules[wi].small,W/2,1196,76,820,c,"center",800,8);txt(g,"WINS!",W/2,1280,64,th.t1);g.restore()}
  drawBrand(g,W,H,th)};
 return w;
}};
startApp(POWER);
