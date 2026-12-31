// shader mặt nước
const surf=prog(COM+`layout(location=0)in vec2 a;out vec2 q;out vec3 W;void main(){q=a;vec4 d=data(a);W=vec3((a.x-.5)*14.,d.r+(d.g>.002?d.g:0.),(a.y-.5)*14.);gl_Position=P*vec4(W,1);}`,
COM+CAU+SAND+`in vec2 q;in vec3 W;out vec4 o;

void main(){vec4 d=data(q);float H=d.g,g0=texture(Q,q*7.00).r;vec3 c=vec3(0);if(H<max(U2.y,.003))c=sand(q,d.a,g0);
if(H>.002){float e=1./N;vec4 l=data(q-vec2(e,0)),r=data(q+vec2(e,0)),f=data(q-vec2(0,e)),k=data(q+vec2(0,e));
vec2 sl=vec2(r.r+r.g-l.r-l.g,k.r+k.g-f.r-f.g)*N/28.*step(.02,H);sl=clamp(sl,-.6,.6);
vec2 r1=ripple(q);
vec3 n=normalize(vec3(-sl.x-r1.x*U1.w*2.75,1,-sl.y-r1.y*U1.w*2.75)),V=normalize(E-W);
vec3 R=refract(-V,n,.75);vec2 p=q+R.xz/max(-R.y,.3)*H*U1.y*.357;
vec4 fd=data(p);float z=max(fd.g,H*.35);
vec3 fl=sand(p,1.,texture(Q,p*7.00).r)*1.2*caus(p,z);vec2 wp=(p-.5)*14.;
fl*=1.-exp(-z*4.)*.6*SV*U5.z*rings(wp+sunOff()*(z+.03)).x*U4.y*smoothstep(.02,.08,z);
vec2 sp=wp+sunOff()*(z+.03);fl*=mix(vec3(1),vec3(.2,.32,.48),oshade(sp,z));
float th=z/max(V.y,.45);
vec3 wc=fl*exp(-th*AB)+SC*LM*(1.-exp(-th*U1.x*5.15));
vec3 fd3=normalize(vec3(R.x*U1.y*5.,-max(-R.y,.3),R.z*U1.y*5.)),fc;
float tf=fishHit(W,fd3,H/max(-fd3.y,.2),fc);
if(tf<H/max(-fd3.y,.2))wc=tone(fc)*exp(-tf*AB*.45)+SC*LM*(1.-exp(-tf*U1.x*3.));
{vec4 pl=texture(PL,gl_FragCoord.xy/vec2(textureSize(PL,0))+sl*.012+(texture(Q,W.xz*.45+T*.03).rg-.5)*.006);float th=pl.a*4.;
if(pl.a>0.&&(tf>=H/max(-fd3.y,.2)||th<tf))wc=mix(wc,tone(pl.rgb)*exp(-th*AB*.8)+SC*LM*(1.-exp(-th*U1.x*4.)),.85);}
float sea=max(1.-CP.z,step(.18,distance(q,CP.xy))),el=d.r+d.g;
float crest=smoothstep(.006,.035,el)*smoothstep(.015,.09,H)*sea;
crest*=.55+.45*smoothstep(0.,.25,length(sl));
wc+=vec3(.06,.5,.42)*crest*U5.y*LM;
float mk=milk(q);wc=mix(wc,vec3(.72,.87,.89)*LM,mk*.75);
float fr=.02+.7*pow(1.-max(dot(n,V),0.),5.);
wc=mix(wc,SKY,fr);float gs=max(dot(reflect(-L,n),V),0.);wc+=(pow(gs,11./U1.z)*1.8+pow(gs,18.)*.09)*SUN/vec3(.62,.56,.46);
c=mix(c,wc,smoothstep(.002,max(U2.y,.003),H));
float nz=texture(Q,q*9.80+T*.01).r;
float fw=max(fwidth(H),1e-5),edge=(1.-smoothstep(.4,1.3,abs(H-.012)/fw))*.75*smoothstep(.0002,.0012,fw);
float mr=distance(q,CP.xy);if(CP.z>.5&&mr<.18&&H>.02){float ml=abs(mr-.143);edge=1.-smoothstep(.7,1.7,ml/max(fwidth(mr),1e-5));}else if(CP.z>.5&&mr<.18)edge=0.;
float fm=fmask(q);
vec2 rr=rings(W.xz);float ring=rr.x,rim=rr.y;
c*=1.-rim*step(.02,H);
c=mix(c,FC*LM,clamp(max(edge*.85,max(fm,ring*U4.y)),0.,1.));}
if(H<.006){vec2 m=q+(vec2(texture(Q,q*7.00).r,texture(Q,q*7.00+.37).r)-.5)*.022;float v=data(m).a,t=2./N;
float lo=min(min(data(m-vec2(t,0)).a,data(m+vec2(t,0)).a),min(data(m-vec2(0,t)).a,data(m+vec2(0,t)).a)),fv=fwidth(v);
float hl=(1.-smoothstep(.6,1.7,abs(v-.3)/max(fv,1e-4)))*smoothstep(.002,.012,fv)*(1.-smoothstep(.02,.1,lo))*(1.-smoothstep(.002,.006,H))*max(1.-CP.z,step(.18,distance(q,CP.xy)));
c=mix(c,FC*LM,hl*.8);}
float rz=texture(AE,q).g;if(rz>.03){float n1=texture(Q,q*26.60+T*.004).r,n2=texture(Q,q*11.20-T*.006).r;
c=mix(c,FC*LM,smoothstep(.6,.7,n1)*smoothstep(.4,.6,n2)*smoothstep(.03,.35,rz)*(H>.002?.7:.45));}
if(LP.w>0.){vec2 lv=W.xz-LP.xz;float gl1=.55+.9*texture(Q,W.xz*.9+T*.05).r;
c+=vec3(1.,.22,.12)*LP.w*gl1*(.55*exp(-dot(lv,lv)*2.2)+.4*exp(-dot(lv,lv)*26.));}
if(BR.z>0.){float bd=distance(W.xz,BR.xy),px=fwidth(bd)*1.2,bf=1.-smoothstep(BR.w,max(BR.z,BR.w+px),bd);
c=mix(c,vec3(1),.3*bf);c=mix(c,vec3(1),.75*(1.-smoothstep(px*.5,px*1.5,abs(bd-BR.w))));
c=mix(c,vec3(1),.45*(1.-smoothstep(px*.5,px*1.5,abs(bd-BR.z))));}
o=vec4(c,1);}`);
