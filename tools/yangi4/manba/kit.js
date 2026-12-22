/* ---------- shared helpers for the four new games ---------- */
const hsl=(h,s,l,a)=>"hsla("+((h%360+360)%360).toFixed(0)+","+s+"%,"+l+"%,"+(a==null?1:a)+")";
/* smiley: a glossy coloured ball with the core's face (moods: "", happy, angry, scared, smug, dead) */
function smiley(g,x,y,r,hue,mood,lx,ly,sat){const gr=g.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);gr.addColorStop(0,hsl(hue,sat==null?88:sat,68));gr.addColorStop(1,hsl(hue,sat==null?85:sat,44));
 circ(g,x,y+r*.09,r*1.02,"rgba(0,0,0,.35)");g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();gloss(g,x,y,r,.7);
 g.lineWidth=Math.max(2,r*.07);g.strokeStyle="rgba(0,0,0,.8)";g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();face(g,x,y,r,mood||"",lx||0,ly||0)}
function big(n){n=Math.round(n);if(n<1e4)return String(n);const u=["K","M","B","T","Qa","Qi"];let i=-1;while(n>=1000&&i<u.length-1){n/=1000;i++}return(n>=100?n.toFixed(0):n>=10?n.toFixed(1):n.toFixed(2))+u[i]}
/* floating texts */
function pop(T,x,y,s,col,sz){T.push({x,y,s:String(s),c:col,z:sz||54,t:0})}
function stepT(T,dt){for(let i=T.length-1;i>=0;i--){const p=T[i];p.t+=dt;p.y-=90*dt;if(p.t>.9)T.splice(i,1)}}
function drawT(g,T){T.forEach(p=>{g.globalAlpha=clamp(1.6-p.t*1.8,0,1);const k=1+.5*Math.max(0,.15-p.t)/.15;txt(g,p.s,p.x,p.y,p.z*k,p.c,"center",800,8)});g.globalAlpha=1}
/* time-based screen shake (no random numbers) */
function shakeXY(t,amp){return[Math.sin(t*97)*amp,Math.cos(t*113)*amp]}
/* banner card */
function card(g,x,y,w,h,r,fill,stroke,lw){g.fillStyle=fill;rrect(g,x,y,w,h,r);g.fill();if(stroke){g.lineWidth=lw||5;g.strokeStyle=stroke;rrect(g,x,y,w,h,r);g.stroke()}}
const F_THEME2={id:"theme",label:"Dizayn",type:"select",opts:[["auto","Har safar yangi"]].concat(THEMES.map((t,i)=>[String(i),t.n])),def:"auto"};
function pickTheme(S,R){return THEMES[S.theme&&S.theme!="auto"?+S.theme:R.i(0,THEMES.length-1)]}
function ytText(title,lines,tags,hash){return title+"\n\n"+lines.join("\n")+"\n\nEverything you see is a real physics simulation made with code. No edits, no tricks.\nTags: "+tags+"\n"+hash}
