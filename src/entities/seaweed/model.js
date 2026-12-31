// rong: shader, đung đưa, lớp vẽ riêng
const weed=prog(COM+`layout(location=0)in vec3 a;layout(location=1)in vec3 m;layout(location=2)in vec3 cl;layout(location=3)in float sk;
uniform vec3 JP[6],JD[6];uniform float SC_;out vec3 C,X;
vec3 bone(int i,vec3 v){vec3 d=JD[i],k=cross(vec3(0,1,0),d),o=(v-vec3(0,.0354+.11092*float(i),0))*SC_;return JP[i]+o+cross(k,o)+cross(k,cross(k,o))/(1.+d.y);}
void main(){vec3 v=a*.7;float f=sk*5.;int i=int(min(f,4.));X=mix(bone(i,v),bone(i+1,v),f-float(i));
C=cl*cl;vec3 n=normalize(m+vec3(0,.35,0));C*=AMB*1.25+SUN*(.35+.65*abs(dot(n,L)));gl_Position=P*vec4(X,1);}`,
COM+`uniform float UWM;uniform vec3 FOGC;uniform vec4 LPW;in vec3 C,X;out vec4 o;
void main(){vec3 v=normalize(E-X),c=C;float dl=length(X.xz-LPW.xz);c+=vec3(1.,.15,.08)*LPW.w*exp(-dl*dl*1.5)*.18;
if(UWM>.5){o=vec4(mix(FOGC,tone(c),exp(-length(E-X)*.2)),1);return;}
vec2 inv=1./(v.xz+1e-5),ex=max((7.-X.xz)*inv,(-7.-X.xz)*inv);float path=min(ex.x,ex.y),dn=data(X.xz/14.+.5).r+data(X.xz/14.+.5).g-X.y;
if(v.y>0.)path=min(path,max(dn,0.)/v.y);
o=vec4(c,clamp(path/4.,.004,1.));}`);
const weedM=[];let plants=[],PFB=null;
WEED.forEach(async(t,n)=>{const raw=Uint8Array.from(atob(t),c=>c.charCodeAt(0));WEED[n]=null;const buf=await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
const[nv,ni]=new Uint32Array(buf,0,2);let at=8;const v=gl.createVertexArray();gl.bindVertexArray(v);
const attr=(loc,size,type,len,Arr)=>{const q=gl.createBuffer();gl.bindBuffer(34962,q);gl.bufferData(34962,new Uint8Array(buf,at,len),35044);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,type,true,0,0);at+=len};
attr(0,3,5122,nv*6);const e=gl.createBuffer();gl.bindBuffer(34963,e);gl.bufferData(34963,new Uint8Array(buf,at,ni*2),35044);at+=ni*2;
attr(1,3,5120,nv*3);attr(2,3,5121,nv*3);attr(3,1,5121,nv);gl.bindVertexArray(null);weedM[n]={v,ni}});
// trồng thành từng bụi ở chỗ nước đủ sâu
function plant(){plants=[];let seed=7+MAP;const R=()=>(seed=seed*16807%2147483647)/2147483647;
for(let c=0;c<60&&plants.length<34;c++){const cx=(R()-.5)*12.6,cz=(R()-.5)*12.6;for(let i=0,n=2+R()*4|0;i<n;i++){const x=cx+(R()-.5)*.9,z=cz+(R()-.5)*.9,k=cell(x,z);
if(Math.abs(x)<6.7&&Math.abs(z)<6.7&&h[k]>.45&&plants.length<34)plants.push({x,z,m:plants.length%4,s:1+R()*.9,ph:R()*6.28,a:new Float32Array(24),J:new Float32Array(18),D:new Float32Array(18),sc:1})}}}
// mỗi khớp là một lò xo: dòng nước đẩy nghiêng, lực nổi kéo thẳng; khớp trên trễ hơn khớp dưới
function sway(dt){if(dt<=0)return;const wd=C.wdr*Math.PI/180;for(const p of plants){const k=cell(p.x,p.z),depth=h[k];
const sc=p.sc=Math.max(.15,Math.min(p.s,(depth-.08)/.6));
const sur=Math.sin(T*1.5-(p.x*Math.sin(wd)-p.z*Math.cos(wd))*1.1+p.ph*.3)*(.05+C.wsd*.012);
let fx=(u[k]+u[Math.max(0,k-1)])*.5*1.5+Math.sin(wd)*sur,fz=(w[k]+w[Math.max(0,k-N)])*.5*1.5-Math.cos(wd)*sur;
for(const o of fl){const dx=p.x-o.x,dz=p.z-o.z,d=Math.hypot(dx,dz);if(d<.8){const sp=Math.hypot(o.vx,o.vz),q=(1-d/.8)*Math.min(1,sp)*.8;fx+=(dx/(d||1)*.5+o.vx*.5)*q;fz+=(dz/(d||1)*.5+o.vz*.5)*q}}
let px=p.x,py=b[k]-.02,pz=p.z,below=[0,0];const lay=depth<.2?1.4:0;
for(let j=0;j<6;j++){const i=j*4,a=p.a,tx=Math.max(-1.3,Math.min(1.3,fx*(.35+j*.22)+Math.sin(T*1.9+p.ph+j*.8)*.035*j+lay)),tz=Math.max(-1.3,Math.min(1.3,fz*(.35+j*.22)+Math.cos(T*1.6+p.ph*1.7+j*.7)*.035*j)),st=26-j*3.4;
for(let n=0;n<2;n++){const d=dt/2;a[i+2]+=((tx-a[i])*st-a[i+2]*3.2)*d;a[i+3]+=((tz-a[i+1])*st-a[i+3]*3.2)*d;a[i]+=a[i+2]*d;a[i+1]+=a[i+3]*d}
const l=Math.hypot(a[i],1,a[i+1]),dx=a[i]/l,dy=1/l,dz=a[i+1]/l;
if(j==0){py+=.0354*sc}const t=j*3,J=p.J,D=p.D;J[t]=px;J[t+1]=py;J[t+2]=pz;D[t]=dx;D[t+1]=dy;D[t+2]=dz;px+=dx*.11092*sc;py+=dy*.11092*sc;pz+=dz*.11092*sc}}}
function drawWeed(fog){if(!weedM.length)return;use(weed);gl.uniform1f(weed.u('UWM'),fog?1:0);gl.uniform3fv(weed.u('FOGC'),fog||[0,0,0]);gl.uniform4fv(weed.u('LPW'),LMP);
for(const p of plants){const m=weedM[p.m];if(!m||h[cell(p.x,p.z)]<.1)continue;gl.bindVertexArray(m.v);gl.uniform3fv(weed.u('JP'),p.J);gl.uniform3fv(weed.u('JD'),p.D);gl.uniform1f(weed.u('SC_'),p.sc);gl.drawElements(4,m.ni,5123,0)}
gl.bindVertexArray(null)}
// lớp ảnh riêng cho rong: màu + quãng đường ánh nhìn đi trong nước
function weedPass(){if(!PFB||PFB.w!=cv.width||PFB.h!=cv.height){if(PFB){gl.deleteTexture(PFB.t);gl.deleteRenderbuffer(PFB.r);gl.deleteFramebuffer(PFB.f)}
const t=gl.createTexture();gl.activeTexture(33991);gl.bindTexture(3553,t);gl.texImage2D(3553,0,32856,cv.width,cv.height,0,6408,5121,null);for(const q of[10240,10241])gl.texParameteri(3553,q,9728);for(const q of[10242,10243])gl.texParameteri(3553,q,33071);
const r=gl.createRenderbuffer();gl.bindRenderbuffer(36161,r);gl.renderbufferStorage(36161,33190,cv.width,cv.height);const f=gl.createFramebuffer();gl.bindFramebuffer(36160,f);gl.framebufferTexture2D(36160,36064,3553,t,0);gl.framebufferRenderbuffer(36160,36096,36161,r);PFB={t,r,f,w:cv.width,h:cv.height}}
gl.bindFramebuffer(36160,PFB.f);gl.clearColor(0,0,0,0);gl.clear(16640);if(!UW){drawWeed();drawHulls()}gl.bindFramebuffer(36160,null);gl.clearColor(...SK.BG,1)}
