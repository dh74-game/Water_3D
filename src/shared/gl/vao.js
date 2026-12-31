// tạo vertex array
function vao(data,sizes){const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array(data),35044);
const st=sizes.reduce((a,c)=>a+c);let off=0;sizes.forEach((s,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,s,5126,false,st*4,off*4);off+=s});const n=data.length/st;data.length=0;return{v,n}}
