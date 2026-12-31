// cầm quả bóng kéo đi rồi thả tay để ném: chuột trái (hoặc ngón tay) ngay trên bóng
let grab=null,fly=null;
const ball=()=>fl.find(o=>o.t==3);
function onBall(e){const o=ball();if(!o||UW)return false;
const v=[o.x,o.y+.035,o.z,1],c=[0,1,2,3].map(r=>v.reduce((a,q,i)=>a+P[i*4+r]*q,0)),R=cv.getBoundingClientRect();
return c[3]>0&&Math.hypot(e.clientX-R.left-(c[0]/c[3]+1)/2*R.width,e.clientY-R.top-(1-c[1]/c[3])/2*R.height)<(e.pointerType=='touch'?44:28)}
// điểm dưới con trỏ, trên mặt phẳng ngang ở độ cao đang cầm
function holdPoint(e){const d=ray(e.clientX,e.clientY),t=(.55-eye[1])/Math.min(d[1],-.05),m=S/2-.2;
return[Math.max(-m,Math.min(m,eye[0]+d[0]*t)),Math.max(-m,Math.min(m,eye[2]+d[2]*t))]}
const down0=cv.onpointerdown,move0=cv.onpointermove,up0=cv.onpointerup;
cv.onpointerdown=e=>{if(e.button==0&&onBall(e)){const o=ball();cv.setPointerCapture(e.pointerId);
grab={id:e.pointerId,trail:[[performance.now(),o.x,o.z]]};fly={x:o.x,y:o.y,z:o.z,vx:0,vy:0,vz:0};cv.style.cursor='grabbing';return}down0(e)};
cv.onpointermove=e=>{if(!grab){cv.style.cursor=onBall(e)?'grab':'';move0(e);return}if(e.pointerId!=grab.id)return;
[fly.x,fly.z]=holdPoint(e);const now=performance.now();grab.trail.push([now,fly.x,fly.z]);while(grab.trail.length>2&&now-grab.trail[0][0]>120)grab.trail.shift()};
cv.onpointerup=cv.onpointercancel=e=>{if(!grab||e.pointerId!=grab.id){up0(e);return}
const[t0,x0,z0]=grab.trail[0],dt=Math.max(.05,(performance.now()-t0)/1000),k=Math.min(1,7/(Math.hypot(fly.x-x0,fly.z-z0)/dt||1));
fly.vx=(fly.x-x0)/dt*k;fly.vz=(fly.z-z0)/dt*k;fly.vy=1.2+Math.hypot(fly.vx,fly.vz)*.25;grab=null;cv.style.cursor=''};
// bóng chạm nước: ấn lõm giữa và đẩy nước ra vành ngoài, tổng lượng nước không đổi
function splash(x,z,power){const c=cell(x,z),ci=c%N,cj=c/N|0,r=Math.ceil(.5/DX),ring=[];let got=0;
for(let j=Math.max(0,cj-r);j<=Math.min(N-1,cj+r);j++)for(let i=Math.max(0,ci-r);i<=Math.min(N-1,ci+r);i++){const k=j*N+i,d=Math.hypot(i-ci,j-cj)*DX;
if(d<.22){const v=Math.min(h[k]*.5,power*(1-d/.22));h[k]-=v;got+=v;foam[k]=Math.min(1,foam[k]+power*3)}else if(d<.45&&h[k]>.02)ring.push(k)}
for(const k of ring)h[k]+=got/ring.length}
const floats0=floats;
floats=function(dt){floats0(dt);const o=ball();if(!fly||!o)return;
if(!grab){const m=S/2-.2;fly.vy-=6*dt;fly.x+=fly.vx*dt;fly.y+=fly.vy*dt;fly.z+=fly.vz*dt;
if(Math.abs(fly.x)>m){fly.x=Math.sign(fly.x)*m;fly.vx*=-.6}if(Math.abs(fly.z)>m){fly.z=Math.sign(fly.z)*m;fly.vz*=-.6}
const k=cell(fly.x,fly.z),top=b[k]+h[k]+.045;
if(fly.y<=top&&fly.vy<0){const hit=-fly.vy;if(h[k]>.03)splash(fly.x,fly.z,Math.min(.12,hit*.03));fly.y=top;fly.vy=hit*.4;fly.vx*=.65;fly.vz*=.65;
if(hit<.8){Object.assign(o,{x:fly.x,y:top,z:fly.z,vx:fly.vx,vz:fly.vz,vy:0});fly=null;return}}}
else fly.y+=(.55-fly.y)*Math.min(1,dt*12);
Object.assign(o,{x:fly.x,y:fly.y,z:fly.z,vx:fly.vx,vz:fly.vz,vy:0,fw:0});o.r+=Math.hypot(fly.vx,fly.vz)*dt*4;
G.set([o.x-.005,o.z,o.x+.005,o.z],fl.indexOf(o)*4)};
const reset0=rs.onclick;rs.onclick=()=>{grab=fly=null;reset0()};
