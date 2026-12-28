/* Flyovers and underpasses. Each follows a stretch of a road; h(s) is its height above the town.
   Named after Patna's real flyovers; lines and heights are simplified. */
const DECKS=[];
{const rd=n=>ROADS.find(r=>r.n==n),ez=u=>{const a=.18;u=Math.max(0,Math.min(1,u));return(u<a?u*u/(2*a):u>1-a?1-a-(1-u)*(1-u)/(2*a):u-a/2)/(1-a)};
 const hitRail=(r)=>{let b=1e9,k=0;const q=new Path(RAIL,0,4);r.path.p.forEach((p,i)=>{const d=q.near(p[0],p[1]).d;if(d<b)b=d,k=i});return k*3};
 const hitRoad=(r,o)=>{let b=1e9,k=0;r.path.p.forEach((p,i)=>{const d=o.path.near(p[0],p[1]).d;if(d<b)b=d,k=i});return k*3};
 const add=(r,o)=>{const d={r,path:r.path,w:r.w,...o,s0:o.a-o.ra,s1:o.b+o.rb,h(s){return s<=this.s0||s>=this.s1?0:this.top*(s<this.a?ez((s-this.s0)/this.ra):s>this.b?ez((this.s1-s)/this.rb):1)}};DECKS.push(d);(r.path.dk||(r.path.dk=[])).push(d)};
 DECKDEF(add,rd,hitRail)}
const deckHash=new Hash(24);
DECKS.forEach((d,k)=>{for(let s=d.s0;s<=d.s1;s+=3){const q=d.path.at(s);deckHash.add({d,s,x:q.x,z:q.z,tx:q.tx,tz:q.tz},q.x,q.z,9)}});
/* height of a road at a distance along it */
const roadY=(path,s)=>{if(path.dk)for(const d of path.dk)if(s>d.s0&&s<d.s1)return d.h(s);return 0};
const _DK=[];
/* every structure over or under a point */
function decksAt(x,z,pad=.5){const l=deckHash.get(x,z),o=_DK;o.length=0;if(!l.length)return o;for(const d of DECKS){let b=1e9,q=null;for(const e of l)if(e.d===d){const k=(e.x-x)**2+(e.z-z)**2;if(k<b)b=k,q=e}if(!q)continue;const dx=x-q.x,dz=z-q.z,f=dx*q.tx+dz*q.tz,off=dx*q.tz-dz*q.tx,s=q.s+f;if(Math.abs(off)>d.w/2+pad||s<=d.s0||s>=d.s1||Math.abs(f)>4)continue;o.push({d,s,off,h:d.h(s),tx:q.tx,tz:q.tz})}return o}
/* the surface a vehicle at height y stands on: it can step up a little, never jump a level */
const SF={h:0,k:0,q:null};
function surf(x,z,y){const l=decksAt(x,z);SF.h=0;SF.k=0;SF.q=null;if(!l.length)return SF;let g=1;for(const q of l)if(q.h<-.02&&Math.abs(q.s-q.d.m)>q.d.lid)g=0;let b=g&&y>-1.1?0:null,bq=null,lo=g?0:1e9,lq=null;for(const q of l){if(q.h<=y+1.1&&(b==null||q.h>b))b=q.h,bq=q;if(q.h<lo)lo=q.h,lq=q}
 if(b==null)b=lo,bq=lq;SF.h=b;SF.q=bq;if(bq)SF.k=(bq.d.h(bq.s+1)-bq.d.h(bq.s-1))/2;return SF}
/* is the road carried on a structure here? */
const onDeck=(x,z,tx,tz)=>{for(const q of decksAt(x,z,-1))if(Math.abs(q.h)>.25&&Math.abs(q.tx*tx+q.tz*tz)>.8)return true;return false};

/* ---------- building them ---------- */
/* sweep a cross-section along the road: f(s) gives [[across,height],...] */
function sweep(B,path,s0,s1,step,f,t,col,open=1){let A=null,a0=null;for(let s=s0;;s+=step){s=Math.min(s,s1);const c=path.at(s),l=f(s),P=l.map(q=>[c.x+c.tz*q[0],q[1],c.z-c.tx*q[0]]);if(A){const o=B.b(c.x,c.z);for(let i=0;i<P.length-1;i++){const p=A[i],q=A[i+1],r=P[i+1],u=P[i],e=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],g=[u[0]-p[0],u[1]-p[1],u[2]-p[2]];let n=[e[1]*g[2]-e[2]*g[1],e[2]*g[0]-e[0]*g[2],e[0]*g[1]-e[1]*g[0]];const L=Math.hypot(...n);if(L<1e-6)continue;n=n.map(v=>v/L);B.quad(o,p,q,r,u,n,typeof t=='function'?t(i):t,typeof col=='function'?col(i,s):col)}}A=P;if(s>=s1)break}}
function deckRoad(d,vs){const P=[],N=[],U=[],I=[];let i=0;for(let s=d.s0;;s+=2){s=Math.min(s,d.s1);const c=d.path.at(s),y=d.h(s)+.015;for(const e of[-1,1]){P.push(c.x+c.tz*e*d.w/2,y,c.z-c.tx*e*d.w/2);N.push(0,1,0);U.push((e+1)/2,s/vs)}if(i){const k=i*2;I.push(k-2,k,k-1,k-1,k,k+1)}i++;if(s>=d.s1)break}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);return g}
/* outline of a trench seen from above, for cutting the ground */
function trenchHoles(){const out=[];for(const d of DECKS)if(d.top<0)for(const[a,b]of[[d.s0+4,d.m-d.lid],[d.m+d.lid,d.s1-4]]){const L=[],Rr=[];for(let s=a;;s+=3){s=Math.min(s,b);const c=d.path.at(s),w=d.w/2+.02;L.push([c.x+c.tz*w,c.z-c.tx*w]);Rr.push([c.x-c.tz*w,c.z+c.tx*w]);if(s>=b)break}out.push([...L,...Rr.reverse()])}return out}
/* folk-art panels in the spirit of the painted walls of Bihar: fish, lotus, sun and leaf borders */
function muralTex(){const c=cv(2048,256),g=c.getContext('2d'),K=['#b3261e','#e0a21b','#1f6a4a','#23408f','#d86a1c'];g.fillStyle='#f3e7cc';g.fillRect(0,0,2048,256);const ink=(w=3)=>{g.strokeStyle='#1c1614';g.lineWidth=w;g.stroke()};
 for(const y of[0,232]){g.fillStyle='#b3261e';g.fillRect(0,y,2048,24);for(let x=0;x<2048;x+=32){g.fillStyle=K[1+(x/32)%3];g.beginPath();g.moveTo(x,y+24);g.lineTo(x+16,y);g.lineTo(x+32,y+24);g.fill();ink(2)}}
 const fish=(x,y,d,a)=>{g.save();g.translate(x,y);g.scale(d,1);g.beginPath();g.moveTo(-78,0);g.quadraticCurveTo(-10,-58,62,0);g.quadraticCurveTo(-10,58,-78,0);g.fillStyle=a;g.fill();ink(4);g.beginPath();g.moveTo(-74,0);g.lineTo(-112,-34);g.lineTo(-100,0);g.lineTo(-112,34);g.closePath();g.fillStyle='#e0a21b';g.fill();ink(4);for(let i=-50;i<30;i+=13)for(let j=-22;j<=22;j+=11){if(Math.abs(j)>30-Math.abs(i+8)*.45)continue;g.beginPath();g.arc(i,j,6,-1.3,1.3);ink(1.6)}g.beginPath();g.arc(38,-6,7,0,7);g.fillStyle='#fff';g.fill();ink(3);g.beginPath();g.arc(39,-6,2.6,0,7);g.fillStyle='#111';g.fill();g.restore()};
 const lotus=(x,y,r)=>{for(let k=0;k<2;k++)for(let i=0;i<9;i++){g.save();g.translate(x,y);g.rotate(i/9*6.283+k*.35);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(r*.3,-r*.5,0,-r*(k?.68:1));g.quadraticCurveTo(-r*.3,-r*.5,0,0);g.fillStyle=k?'#e0a21b':'#b3261e';g.fill();ink(2.4);g.restore()}g.beginPath();g.arc(x,y,r*.2,0,7);g.fillStyle='#1f6a4a';g.fill();ink(3)};
 for(let i=0;i<8;i++){const x=128+i*256;i%2?lotus(x,128,76):(fish(x,98,i%4?1:-1,K[(i/2)%4]),fish(x,168,i%4?-1:1,K[(i/2+2)%4]));for(let y=44;y<220;y+=22){g.beginPath();g.ellipse(x+128,y,5,11,(y/22)%2?.6:-.6,0,7);g.fillStyle='#1f6a4a';g.fill();ink(1.5)}}return c}
function buildDecks(B,scene,hw,rd,lamps){const Y=C(0xe8b820),K0=C(0x23252a),CO=C(0xd9d2c4),WH=C(0xf0ece2),mur=[[],[],[],[]],hash=[];
 const mm=(m)=>{const k=m.clone();k.onBeforeCompile=m.onBeforeCompile;k.customProgramCacheKey=()=>'deck'+m.uuid;k.depthTest=k.depthWrite=true;k.transparent=false;k.blending=T.NormalBlending;return k},mh=mm(hw),mr=mm(rd);const rail=new Path(RAIL,0,4);
 const other=(d,x,z)=>{let b=rail.near(x,z).d-3;for(const r of ROADS)if(r!==d.r&&r!==d.r.ovr&&!(r.ovr&&r.ovr===d.r.ovr)){const q=r.path.near(x,z);b=Math.min(b,q.d-r.w/2)}return b};
 for(const d of DECKS){const p=d.path,w=d.w/2,far=new T.Mesh(deckRoad(d,24),d.r.k=='hw'?mh:mr);far.receiveShadow=true;scene.add(far);
  const wall=(s0,s1,off)=>{for(let s=s0;s<s1;s+=6){const l=Math.min(6,s1-s),q=p.at(s+l/2,off);box(q.x,q.z,.22,l/2+.1,q.h)}};
  if(d.top>0){let sa=d.s0,sb=d.s1;while(d.h(sa)<4.6)sa+=1;while(d.h(sb)<4.6)sb-=1;const lo=s=>s<sa||s>sb?-.05:d.h(s)-1.25;
   for(const e of[-1,1]){const o=e*w;sweep(B,p,d.s0,d.s1,3,s=>{const h=d.h(s),k=Math.min(1,h/.6);const l=[[o+e*.02,h],[o+e*.02,h+.32],[o+e*.02,h+.95*k],[o+e*.34,h+.95*k],[o+e*.34,h-.12],[o+e*.34,lo(s)]];return e>0?l.reverse():l},CON(),(i,s)=>{const j=e>0?4-i:i;return j==0?(Math.floor(s/3)%2?Y:K0):j==1?WH:CO});
    let a=d.s0;while(d.h(a)<.5)a+=1;let b=d.s1;while(d.h(b)<.5)b-=1;wall(a,sa,o+e*.2);wall(sb,b,o+e*.2);
    // painted panels on the solid part of the ramps
    for(const[x,y]of[[a+10,sa-1],[sb+1,b-10]])for(let s=x;s<y;s+=2){const u=Math.min(y,s+2),q=p.at(s,o+e*.37),r=p.at(u,o+e*.37),h0=Math.max(.2,Math.min(d.h(s),d.h(u))-.35),v=Math.min(1,h0/2.6);if(h0<.7)continue;const k=mur[0].length/3,U=mur[1],P=mur[0],t0=s/20,t1=u/20,H=Math.min(2.6,h0);P.push(q.x,.25,q.z,r.x,.25,r.z,r.x,.25+H,r.z,q.x,.25+H,q.z);U.push(t0,0,t1,0,t1,v,t0,v);for(let z=0;z<4;z++)mur[2].push(q.tz*e,0,-q.tx*e);e<0?mur[3].push(k,k+1,k+2,k,k+2,k+3):mur[3].push(k,k+2,k+1,k,k+3,k+2)}}
   sweep(B,p,sa,sb,3,s=>[[-w-.34,lo(s)],[w+.34,lo(s)]],CON(),CO.clone().multiplyScalar(.7));
   for(const o of[-w*.62,0,w*.62])sweep(B,p,sa,sb,6,s=>{const y=lo(s);return[[o-.3,y],[o-.25,y-.7],[o+.25,y-.7],[o+.3,y]]},CON(),CO.clone().multiplyScalar(.8));
   for(const[s,f]of[[sa,1],[sb,-1]]){const c=p.at(s),K=new Kit(B,c.x,c.z,c.h);K.box(0,0,-f*.3,d.w+.68,d.h(s)-1.2,.6,CON(),CO);box(c.x,c.z,w,.5,c.h)}
   let last=-99;for(let s=sa+9;s<sb-6;s+=1){const c=p.at(s);if(s-last<21||other(d,c.x,c.z)<3)continue;last=s;const y=lo(s)-.7,K=new Kit(B,c.x,c.z,c.h);if(d.portal&&s>d.portal[0]&&s<d.portal[1]){for(const e of[-1,1]){K.box(e*(w+.75),0,0,.8,y,1.3,CON(),CO);K.box(e*(w+.75),.4,0,.84,1.1,1.34,FL(),Y);const p=K.w(e*(w+.75),0,0);post(p[0],p[2],.62)}K.box(0,y-1.1,0,d.w+2.3,1.1,1.5,CON(),CO,1);continue}K.lathe(0,0,[[.95,0],[.95,.5],[.72,.55],[.72,y-1.2]],14,CON(),CO);K.lathe(0,0,[[.97,.9],[.97,1.5]],14,FL(),Y);K.ext([[-w*.86,y],[-w*.86,y-.55],[-.8,y-1.45],[.8,y-1.45],[w*.86,y-.55],[w*.86,y]],-.7,.7,CO,CON());post(c.x,c.z,.95)}
   for(let s=d.s0+16,k=0;s<d.s1-10;s+=27,k++){const e=k%2?1:-1,c=p.at(s,e*(w+.18)),h=d.h(s),K=new Kit(B,c.x,c.z,c.h);K.box(0,h+.9,0,.14,7,.14,MET(),C(0xb8bdc0));K.box(-e*1.1,h+7.8,0,2.3,.1,.1,MET(),C(0xb8bdc0));K.box(-e*2.1,h+7.7,0,.7,.12,.3,GLO(),C(0xffe6b0));lamps.push([...K.w(-e*2.1,h+7.6,0),null])}
  }else{const lid=d.lid,cl=-.75;
   for(const e of[-1,1]){const o=e*w;for(const[a,b]of[[d.s0,d.m-lid],[d.m+lid,d.s1]]){sweep(B,p,a,b,3,s=>{const h=d.h(s),k=Math.min(1,-h/.7);const l=[[o,h],[o,h+Math.min(.5,-h)],[o,.95*k],[o+e*.4,.95*k],[o+e*.4,-.05]];return e>0?l.reverse():l},CON(),(i,s)=>{const j=e>0?3-i:i;return j==0?(Math.floor(s/3)%2?Y:K0):j==1?CO:j==2?Y:CO});let x=a,y=b;while(d.h(x)>-.6)x+=1;while(d.h(y)>-.6)y-=1;wall(x,y,o+e*.2)}
    sweep(B,p,d.m-lid,d.m+lid,3,s=>{const l=[[o,d.top],[o,d.top+.5],[o,cl]];return e>0?l.reverse():l},CON(),(i,s)=>(e>0?1-i:i)?WH:Math.floor(s/3)%2?Y:K0)}
   sweep(B,p,d.m-lid,d.m+lid,3,s=>[[-w,cl],[w,cl]],CON(),CO.clone().multiplyScalar(.8));
   for(const f of[-1,1]){const c=p.at(d.m+f*lid),K=new Kit(B,c.x,c.z,c.h+(f<0?Math.PI:0));K.face(0,0,cl,.02,d.w,.95-cl+.0,CON(),CO);K.box(0,0,-.2,d.w+.8,.95,.4,CON(),CO);K.box(0,cl+.02,.06,d.w,.3,.06,FL(),Y);box(c.x,c.z,w+.4,.25,c.h);const t=txt([[d.hi||d.r.hi,.36,.42,'#fff'],[d.n+' · 4.2 m',.78,.27,'#ffe28a']],'#0f5a3a',5.6,1.05);plate(K,0,-.35,.1,5.6,1.05,t);
    // height gauge before the ramp
    const g=p.at(f>0?d.s1+3:d.s0-3),G=new Kit(B,g.x,g.z,g.h);for(const a of[-1,1]){G.box(a*(w+.5),0,0,.2,4.9,.2,MET(),C(0x9aa0a4));pillarHit(G,a*(w+.5),0,.25)}for(let i=0;i<8;i++)G.box(-w+(i+.5)*d.w/8,4.6,0,d.w/8,.28,.2,FL(),i%2?Y:K0)}
   for(let s=d.m-lid+2;s<d.m+lid;s+=4){const c=p.at(s),K=new Kit(B,c.x,c.z,c.h);for(const a of[-1,1])K.box(a*w*.5,cl-.12,0,.3,.1,1.5,GLO(),C(0xffe9c0))}
  }}
 // boards at both ends of the flyovers
 for(const d of DECKS)if(d.top>0)for(const f of[-1,1]){const c=d.path.at(f<0?d.s0-5:d.s1+5),K=new Kit(B,c.x,c.z,c.h+(f<0?Math.PI:0)),x=-(d.w/2+1.9);for(const a of[-1,1])K.box(x+a*1.3,0,0,.12,2.3,.12,MET(),C(0x9aa0a4));plate(K,x,2.2,.08,3.4,1.5,txt([[d.hi||d.r.hi,.35,.3,'#fff'],[d.n,.72,.25,'#fff']],'#12603f',3.4,1.5,{edge:'#fff'}));pillarHit(K,x,0,.5)}
 const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(mur[0],3));G.setAttribute('uv',new T.Float32BufferAttribute(mur[1],2));G.setAttribute('normal',new T.Float32BufferAttribute(mur[2],3));G.setIndex(mur[3]);const t=tex(muralTex());t.wrapS=T.RepeatWrapping;const m=new T.Mesh(G,new T.MeshStandardMaterial({map:t,roughness:.9}));m.receiveShadow=true;scene.add(m)}

/* work you can pick up around the city; each spot sits on the road beside its place */
{const main=ROADS.filter(r=>r.k!='ln'&&!r.path.dk),snap=at=>{let b=1e9,o=at;for(const r of main){const n=r.path.near(...at);if(n.d<b)b=n.d,o=r.path.at(n.i*3,r.w>14?-(r.w/2-3):0)}return[o.x,o.z]},of=id=>PLACES.find(p=>p.id==id).at;
 for(const[id,n,hi,at,job,arg]of JOBDEF(of))PLACES.push({id,c:'j',n,hi,at:snap(at),r:6,job,arg})}
