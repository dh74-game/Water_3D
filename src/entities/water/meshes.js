// lưới mặt nước và thành bể
const g=[];for(let j=0;j<N;j++)for(let i=0;i<N;i++)g.push(i/(N-1),j/(N-1));
const id=[];for(let j=0;j<N-1;j++)for(let i=0;i<N-1;i++){const k=j*N+i;id.push(k,k+N,k+1,k+1,k+N,k+N+1)}
const grid=vao(g,[2]);gl.bindBuffer(34963,gl.createBuffer());gl.bufferData(34963,new Uint16Array(id),35044);
const IDN=id.length;id.length=0;
const walls=[0,1].map(lv=>{const a=[];for(const e of[t=>[t,0],t=>[1,t],t=>[1-t,1],t=>[0,1-t]])for(let i=0;i<N-1;i++){const p=e(i/(N-1)),q=e((i+1)/(N-1));
a.push(...p,lv,...q,lv,...p,lv+1,...p,lv+1,...q,lv,...q,lv+1)}return vao(a,[3])});
