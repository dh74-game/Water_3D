// vòng lặp khung hình
let last=0,acc=0,ft=16,n=0;
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000||DT);last=now;acc+=dt*C.ts;amp=C.wv;PW+=dt*C.wsp*C.ts;PC+=dt*C.csp*C.ts;
if(gain)gain.gain.value+=((C.snd?C.vol*(.35+.3*Math.max(0,Math.sin(T*1.8-1))+amp*2):0)-gain.gain.value)*.05;
for(let s=0;acc>=DT&&s<8;s++){brush();wake();step();aerate();acc-=DT}if(acc>DT)acc=0;floats(dt);collide();sway(dt*C.ts);castleSim(dt*C.ts);swim(dt*C.ts);
ft+=(dt*1000-ft)*.05;if(++n%90==0){if(ft>28&&scale>1)scale=Math.max(1,scale*.85);else if(ft<17.5&&scale<maxS)scale=Math.min(maxS,scale*1.08);document.getElementById('fps').textContent=Math.round(1000/ft)+' FPS'}
HM=-9;for(let k=0;k<M;k++){if(b[k]>HM)HM=b[k];px[k*4]=b[k];px[k*4+1]=h[k];px[k*4+2]=foam[k];px[k*4+3]=wet[k]}
gl.activeTexture(33984);gl.texSubImage2D(3553,0,0,0,N,N,6408,5126,px);
gl.activeTexture(33987);for(let k=0;k<M;k++){AEB[k*2]=aer[k];AEB[k*2+1]=res[k]}gl.texSubImage2D(3553,0,0,0,N,N,33319,5126,AEB);
fl.forEach((o,i)=>{const l=o.t==0?.4:o.t==1?.22:.01,c=Math.cos(o.r)*l,s=-Math.sin(o.r)*l;G.set([o.x-c,o.z-s,o.x+c,o.z+s],i*4)});
camera();lampAt(now);{const e=ptr||hv,q=tool&&e&&pick(e);BRU.set(q?[q[0],q[1],BS[tool].R,BS[tool].R*BS[tool].S]:[0,0,0,1])}gl.viewport(0,0,cv.width,cv.height);if(C.dcy){C.tod=(C.tod+dt*C.dcy)%24;if(n%6==0)sync('tod')}sky();gl.clearColor(...SK.BG,1);gl.clear(16640);gl.enable(2929);
weedPass();let fog=[0,0,0];if(UW){const l=SK.AMB,u=SK.SUN;fog=[.06,.3,.34].map((v,i)=>v*Math.min(1.2,l[i]+u[i]*.6));
use(under);gl.uniform3fv(under.u('CX'),UB[0]);gl.uniform3fv(under.u('CY'),UB[1]);gl.uniform3fv(under.u('CZ'),UB[2]);gl.uniform3fv(under.u('FOG'),fog);gl.uniform2f(under.u('RES'),cv.width,cv.height);gl.bindVertexArray(null);gl.drawArrays(4,0,3);drawWeed(fog)}
use(obj);gl.uniform4f(obj.u('UF'),...fog,UW?1:0);gl.bindVertexArray(castle.v);gl.uniform2f(obj.u('TL'),CS?CS.p:0,CS?CS.q:0);gl.uniform1f(obj.u('SQ'),CS?CS.d:0);gl.uniform4f(obj.u('O'),(CASTLE[MAP][0]-.5)*S,.27+(CS?CS.y:0),(CASTLE[MAP][1]-.5)*S,0);gl.drawArrays(4,0,castle.n);gl.uniform1f(obj.u('SQ'),0);
for(const o of fl){const m=M3[o.t];gl.uniform2f(obj.u('TL'),o.p,o.q);gl.bindVertexArray(m.v);gl.uniform4f(obj.u('O'),o.x,o.y-(o.t==1?.06:0),o.z,o.r);gl.drawArrays(4,0,m.n)}
if(UW)return;use(surf);gl.bindVertexArray(grid.v);gl.drawElements(4,id.length,5123,0);
use(wall);gl.uniform1f(wall.u('W'),0);gl.bindVertexArray(walls[0].v);gl.drawArrays(4,0,walls[0].n);
gl.enable(3042);gl.blendFunc(770,771);gl.uniform1f(wall.u('W'),1);gl.bindVertexArray(walls[1].v);gl.drawArrays(4,0,walls[1].n);gl.disable(3042);drawLamp()}
