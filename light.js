/* Lighting: contact-hardening sun shadows, horizon-based ambient occlusion, bloom pyramid, mirror pass, filmic tone */
{const C0=THREE.ShaderChunk,k='shadowmap_pars_fragment',s=C0[k],i=s.indexOf('float getShadow('),j=s.indexOf('vec2 cubeToUV');
 // the wider the gap between a thing and its shadow, the softer the edge
 const body=`vec2 vog(int i,float n,float a){float r=sqrt((float(i)+.5)/n),t=float(i)*2.39996+a;return vec2(cos(t),sin(t))*r;}
 float getShadow(sampler2D shadowMap,vec2 shadowMapSize,float shadowBias,float shadowRadius,vec4 shadowCoord){
  vec3 q=shadowCoord.xyz/shadowCoord.w,dx=dFdx(q),dy=dFdy(q);float dt=dx.x*dy.y-dx.y*dy.x;vec2 g=abs(dt)<1e-14?vec2(0.):vec2(dy.y*dx.z-dx.y*dy.z,dx.x*dy.z-dy.x*dx.z)/dt;g=clamp(g,-1.6,1.6);q.z+=shadowBias;
  if(q.x<0.||q.x>1.||q.y<0.||q.y>1.||q.z>1.)return 1.;
  float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,tx=1./shadowMapSize.x,hi=shadowRadius>1.5?1.:0.,bl=0.,ct=0.;
  int nb=hi>.5?10:6,np=hi>.5?22:shadowRadius>.5?12:7;float sr=.62/150.;
  for(int i=0;i<10;i++){if(i>=nb)break;vec2 o=vog(i,float(nb),a)*sr;float d=unpackRGBAToDepth(texture2D(shadowMap,q.xy+o));if(d<q.z+dot(o,g)-.0006){bl+=d;ct+=1.;}}
  if(ct<.5)return 1.;float gap=max(0.,q.z-bl/ct)*419.,w=clamp(gap*.034,.035,.62)/150.;w=max(w,tx*.9);float r=0.;
  for(int i=0;i<22;i++){if(i>=np)break;vec2 o=vog(i,float(np),a)*w;r+=step(q.z+dot(o,g)-.00025,unpackRGBAToDepth(texture2D(shadowMap,q.xy+o)));}
  float e=max(abs(q.x-.5),abs(q.y-.5))*2.;return mix(r/float(np),1.,smoothstep(.9,1.,e));}
 `;if(i>0&&j>i)C0[k]=s.slice(0,i)+body+s.slice(j)}
const FXS={
 /* ground-truth style ambient occlusion: how much sky each point can see */
 ao:`uniform sampler2D d;uniform vec2 r,tn;uniform float N,F,hq;float lz(float z){return N*F/(F-z*(F-N));}vec3 P(vec2 q){vec2 k=vec2(textureSize(d,0));q=(floor(q*k-.02)+.5)/k;float z=lz(texture2D(d,q).r);return vec3((q*2.-1.)*tn*z,-z);}
 void main(){float z0=texture2D(d,u).r;if(z0>.99999){gl_FragColor=vec4(1.,5000.,0.,1.);return;}vec3 p=P(u);float z=-p.z;vec3 dx=P(u+vec2(r.x,0.))-p,dx2=p-P(u-vec2(r.x,0.)),dy=P(u+vec2(0.,r.y))-p,dy2=p-P(u-vec2(0.,r.y));dx=abs(dx.z)<abs(dx2.z)?dx:dx2;dy=abs(dy.z)<abs(dy2.z)?dy:dy2;vec3 n=normalize(cross(dx,dy)),v=normalize(-p);p+=n*z*.0015;
 float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),b=fract(a*7.13+.37*mod(gl_FragCoord.x+gl_FragCoord.y,2.)),R=1.9,sl=hq>.5?3.:2.,vis=0.;vec2 px=min(vec2(.22),R/(tn*z*2.));
 for(int i=0;i<3;i++){if(float(i)>=sl)break;float f=(float(i)+a)*3.14159/sl;vec2 o=vec2(cos(f),sin(f));vec3 dv=vec3(o,0.),od=dv-dot(dv,v)*v,ax=normalize(cross(dv,v)),pn=n-ax*dot(n,ax);float l=length(pn)+1e-5,cn=clamp(dot(pn,v)/l,0.,1.),g=sign(dot(od,pn))*acos(cn),l0=cos(g+1.5708),l1=cos(g-1.5708),h0=l0,h1=l1;
  for(int j=0;j<6;j++){float s=(float(j)+b)/6.;s=s*s+.004;vec2 q=o*s*px;vec3 e=P(u+q)-p,k=P(u-q)-p;float de=length(e),dk=length(k);h0=max(h0,mix(l0,dot(e/de,v),clamp(1.-de*de/(R*R),0.,1.)));h1=max(h1,mix(l1,dot(k/dk,v),clamp(1.-dk*dk/(R*R),0.,1.)));}
  float A=g+clamp(-acos(clamp(h1,-1.,1.))-g,-1.5708,1.5708),B=g+clamp(acos(clamp(h0,-1.,1.))-g,-1.5708,1.5708);vis+=l*(cn+2.*A*sin(g)-cos(2.*A-g)+cn+2.*B*sin(g)-cos(2.*B-g))*.25;}
 vis=clamp(vis/sl,0.,1.);gl_FragColor=vec4(mix(pow(vis,1.35),1.,smoothstep(80.,170.,z)),z,0.,1.);}`,
 aoBlur:`uniform sampler2D t;uniform vec2 d;void main(){vec2 c=texture2D(t,u).rg;float s=c.r,w=1.;for(int i=1;i<5;i++)for(int k=-1;k<2;k+=2){vec2 q=texture2D(t,u+d*float(i*k)).rg;float g=exp(-float(i*i)*.09-abs(q.g-c.g)/(c.g*.012+.02));s+=q.r*g;w+=g;}gl_FragColor=vec4(s/w,c.g,0.,1.);}`,
 /* only light sources and hot glints pass; everything below stays crisp */
 bright:`uniform sampler2D t;uniform vec2 px;uniform float th;vec3 g(vec2 o){vec3 c=min(texture2D(t,u+o*px).rgb,vec3(14.));float l=max(c.r,max(c.g,c.b)),s=clamp(l-th+.35,0.,.7);s=s*s/1.4;return c*max(s,l-th)/max(l,1e-4);}
 void main(){vec3 s=vec3(0.);float w=0.;for(int i=0;i<4;i++){vec3 c=g(vec2(i<2?-.5:.5,i==0||i==2?-.5:.5)*2.);float k=1./(1.+max(c.r,max(c.g,c.b))*.35);s+=c*k;w+=k;}gl_FragColor=vec4(s/w,1.);}`,
 down:`uniform sampler2D t;uniform vec2 px;vec3 s(float x,float y){return texture2D(t,u+vec2(x,y)*px).rgb;}void main(){vec3 c=s(0.,0.)*.125+(s(-2.,-2.)+s(2.,-2.)+s(-2.,2.)+s(2.,2.))*.03125+(s(0.,-2.)+s(-2.,0.)+s(2.,0.)+s(0.,2.))*.0625+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125;gl_FragColor=vec4(c,1.);}`,
 up:`uniform sampler2D t;uniform vec2 px;uniform float g;vec3 s(float x,float y){return texture2D(t,u+vec2(x,y)*px).rgb;}void main(){vec3 c=s(0.,0.)*4.+(s(-1.,0.)+s(1.,0.)+s(0.,-1.)+s(0.,1.))*2.+s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.);gl_FragColor=vec4(c/16.*g,1.);}`,
 /* ACES filmic curve (Hill fit of the reference and output transforms) */
 tone:`vec3 filmic(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}`,
 /* water on the ground mirrors the street through a second camera below it */
 mirror:`vec3 mirror(vec3 c){vec3 vd=(iv*vec4((u*2.-1.)*tn,-1.,0.)).xyz;if(vd.y>-.004)return c;float tg=-cp.y/vd.y;if(tg>110.||lz(texture2D(dp,u).r)<tg*.985)return c;vec3 g=cp+vd*tg,v=normalize(vd);float dd=dpud(g.xz),pd=max(pud(g.xz)*wet,dd);if(max(pd,wet)<.01)return c;
  vec2 q=g.xz*7.;vec2 w=vec2(sin(q.x*1.3+tm*7.+sin(q.y*1.7+tm*5.)*1.5),cos(q.y*1.2-tm*6.+sin(q.x*2.1)*1.4))*mix(.045,.014,pd)*mix(.12,1.,wet);float f=.05+.95*pow(1.-max(0.,-v.y),4.),m=max(pd,wet*.42)*min(1.,f*1.75)*(1.-smoothstep(60.,110.,tg));
  if(pl>.5){vec4 a=pm*vec4(g,1.);vec2 b=a.xy/a.w+w*(.5/(1.+tg*.12));vec3 R=textureLod(mr,clamp(b,.002,.998),mix(3.4,.35,pd)).rgb;return mix(c,min(R,vec3(8.)),m);}
  vec3 n=normalize(vec3(w.x,1.,w.y)),r=reflect(v,n);r.y=abs(r.y);float s=.22;vec3 p=g+r*s*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  for(int i=0;i<28;i++){p+=r*s;s*=1.17;vec4 a=vp*vec4(p,1.);if(a.w<.1)break;vec2 b=a.xy/a.w*.5+.5;if(b.x<0.||b.x>1.||b.y<0.||b.y>1.)break;float z=lz(texture2D(dp,b).r),d=a.w-z;if(d>0.&&d<s*1.6+.35&&z<900.){float ed=smoothstep(0.,.08,min(min(b.x,1.-b.x),1.-b.y));return mix(c,min(texture2D(t,b).rgb,vec3(5.)),m*ed);}}return c;}`,
 comp(){return `uniform sampler2D t,b,ao,mr;uniform vec2 px;uniform float e,k,sp,as,wet,tm,N,F,pl;uniform sampler2D dp;uniform vec2 tn;uniform vec3 cp;uniform mat4 iv,vp,pm;${PUD}
  float lz(float z){return N*F/(F-z*(F-N));}${this.mirror}${this.tone}
  float occ(){float z=lz(texture2D(dp,u).r),s=0.,w=0.;vec2 q=u/px-.5,f=fract(q),i=(floor(q)+.5)*px;for(int y=0;y<2;y++)for(int x=0;x<2;x++){vec2 o=vec2(x,y),a=texture2D(ao,i+o*px).rg,g=mix(1.-f,f,o);float h=g.x*g.y*exp(-abs(a.g-z)/(z*.02+.03))+1e-4;s+=a.r*h;w+=h;}return s/w;}
  void main(){vec2 q=u-.5;vec3 c;if(sp>.01){vec3 r=vec3(0.);for(int i=0;i<6;i++){r+=texture2D(t,.5+q*(1.-sp*.022*float(i)*dot(q,q)*2.)).rgb;}c=r/6.;}else c=texture2D(t,u).rgb;
  if(as>.5){float o=occ(),l=dot(c,vec3(.3,.59,.11));o=mix(o,1.,smoothstep(.7,2.,l)*.7);vec3 al=clamp(c*1.4,0.,.75);c*=max(vec3(o),((o*(2.0404*al-.3324)-(4.7951*al-.6417))*o+(2.7552*al+.6903))*o);}
  if(as>.5)c=mirror(c);c+=texture2D(b,u).rgb*k;c=filmic(c*e);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.06);c*=1.-dot(q*vec2(1.,.9),q)*.42;c=mix(c*12.92,1.055*pow(max(c,vec3(1e-4)),vec3(1./2.4))-.055,step(.0031308,c));
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`}};
