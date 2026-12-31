// phần chìm của vật nổi, chỉ khi nhìn xuyên qua thành bể: vẽ vào cùng lớp ảnh với rong
const hull=prog(COM+`layout(location=0)in vec3 a;layout(location=1)in vec3 m;layout(location=2)in vec3 cl;uniform vec4 O;uniform vec2 TL;out vec3 C,X;
void main(){float c=cos(O.w),s=sin(O.w),a1=cos(TL.x),b1=sin(TL.x),a2=cos(TL.y),b2=sin(TL.y);
mat3 R=mat3(c,0,-s,0,1,0,s,0,c)*mat3(a1,b1,0,-b1,a1,0,0,0,1)*mat3(1,0,0,0,a2,b2,0,-b2,a2);
C=cl*(AMB*1.1+SUN*(.35+.65*max(dot(R*m,L),0.)));X=R*a+O.xyz;gl_Position=P*vec4(X,1);}`,
COM+`in vec3 C,X;out vec4 o;void main(){vec4 d=data(X.xz/14.+.5);float dn=d.r+d.g-X.y;if(dn<=0.||d.g<.02)discard;
vec3 v=normalize(E-X);vec2 inv=1./(v.xz+1e-5),ex=max((7.-X.xz)*inv,(-7.-X.xz)*inv);float side=min(ex.x,ex.y);
if(v.y>0.&&dn/v.y<side)discard;o=vec4(C,clamp(side/4.,.004,1.));}`);
function drawHulls(){use(hull);for(const o of fl){const m=M3[o.t];gl.bindVertexArray(m.v);gl.uniform2f(hull.u('TL'),o.p,o.q);
gl.uniform4f(hull.u('O'),o.x,o.y-(o.t==1?.06:0),o.z,o.r);gl.drawArrays(4,0,m.n)}gl.bindVertexArray(null)}
