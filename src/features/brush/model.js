// cọ đổ nước, đào, đắp, khuấy
let ptr=null,pinch=0;const pts=new Map();
let hv=null;const BRU=new Float32Array(4),BS=[0,1,2,3,4].map(()=>({R:.6,S:.5}));
// R: độ rộng cọ (vòng ngoài). S: mức ảnh hưởng (vòng trong = S*R): nhỏ thì nhẹ và lan mềm, lớn thì mạnh và đều tới gần mép
// công cụ: 1 đổ nước, 2 đào (chuột trái) / đắp (chuột phải), 3 làm mượt, 4 khuấy
const clampR=v=>Math.max(.1,Math.min(2.5,v)),clampS=v=>Math.max(.05,Math.min(1,v));
const autoS=maxS;gq.onchange=()=>{maxS=scale=[autoS,Math.min(devicePixelRatio,.75),Math.min(devicePixelRatio,2)][+gq.value];dispatchEvent(new Event('resize'))};
function showBrush(){const b0=BS[tool];bh.hidden=!tool;brR.value=b0.R;brS.value=b0.S;brRv.textContent=b0.R.toFixed(2);brSv.textContent=Math.round(b0.S*100)+'%';brUpL.hidden=tool!=2}
brR.oninput=()=>{BS[tool].R=+brR.value;showBrush()};brS.oninput=()=>{BS[tool].S=+brS.value;showBrush()};
cv.addEventListener('contextmenu',e=>e.preventDefault());
function pick(e){const d=ray(e.clientX,e.clientY);for(let t=4;t<70;t+=.06){const x=eye[0]+d[0]*t,z=eye[2]+d[2]*t;
if(Math.abs(x)<S/2&&Math.abs(z)<S/2){const k=cell(x,z);if(eye[1]+d[1]*t<b[k]+h[k])return[x,z]}}return null}
cv.onpointerleave=()=>hv=null;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);ptr=e;pinch=0};
cv.onpointermove=e=>{if(e.pointerType!='touch')hv=e;const o=pts.get(e.pointerId);if(!o)return;pts.set(e.pointerId,e);
if(pts.size>1){const[a,c]=[...pts.values()],d=Math.hypot(a.clientX-c.clientX,a.clientY-c.clientY);if(pinch)dist=Math.max(9,Math.min(38,dist*pinch/d));pinch=d;ptr=null;return}
ptr=e;if(!tool&&UW){yaw+=(e.clientX-o.clientX)*.005;upit=Math.max(-1,Math.min(1.3,upit+(e.clientY-o.clientY)*.004))}else if(!tool){yaw-=(e.clientX-o.clientX)*.006;pit=Math.max(.3,Math.min(1.45,pit+(e.clientY-o.clientY)*.005))}};
cv.onpointerup=cv.onpointercancel=e=>{pts.delete(e.pointerId);ptr=null;pinch=0};
cv.addEventListener('wheel',e=>{e.preventDefault();const dy=(e.deltaY||e.deltaX)*(e.deltaMode?33:1);
if(UW){dive(-dy*.002);return}
if(!tool||e.ctrlKey||e.metaKey){dist=Math.max(9,Math.min(38,dist+dy*.01));return}
const b0=BS[tool];if(e.shiftKey)b0.S=clampS(b0.S-dy*.0006);else b0.R=clampR(b0.R*Math.exp(-dy*.0012));showBrush()},{passive:false});
function brush(){if(!tool||!ptr)return;const q=pick(ptr);if(!q)return;
const{R,S:str}=BS[tool],c=cell(q[0],q[1]),ci=c%N,cj=c/N|0,r=Math.ceil(R/DX),up=ptr.buttons&2||brUp.checked,soft=[];
for(let j=Math.max(0,cj-r);j<=Math.min(N-1,cj+r);j++)for(let i=Math.max(0,ci-r);i<=Math.min(N-1,ci+r);i++){const k=j*N+i,d=Math.hypot(i-ci,j-cj)*DX;
// đủ lực trong vòng trong, nhạt dần ra vòng ngoài; 50% là lực chuẩn
const f=d<R?sm(R,Math.min(str*R,R-.001),d)*str*2:0;if(!f)continue;
if(tool==1)h[k]+=f*.006;
else if(tool==2)b[k]=up?Math.min(1.1,b[k]+f*.01):Math.max(-2.25,b[k]-f*.01);
else if(tool==3){const at=(x,y)=>b[Math.max(0,Math.min(N-1,y))*N+Math.max(0,Math.min(N-1,x))];
soft.push(k,b[k]+((at(i-2,j)+at(i+2,j)+at(i,j-2)+at(i,j+2)+at(i-1,j-1)+at(i+1,j+1)+at(i-1,j+1)+at(i+1,j-1))/8-b[k])*f*.12)}
else if(h[k]>.01)h[k]=Math.max(0,h[k]+Math.sin(T*14)*f*.01)}
// làm mượt: tính xong cả vùng rồi mới gán để không bị lệch theo thứ tự duyệt
for(let n=0;n<soft.length;n+=2)b[soft[n]]=soft[n+1]}
