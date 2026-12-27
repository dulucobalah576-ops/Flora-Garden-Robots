'use strict';
const T=THREE,$=id=>document.getElementById(id),S=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.025,110),R=new T.WebGLRenderer({antialias:true}),V=(...a)=>new T.Vector3(...a),pi=Math.PI,tau=2*pi,{sin,cos,min,max}=Math;
document.body.append(R.domElement);function resize(){R.setPixelRatio(min(devicePixelRatio,1.5,1920/innerWidth));R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}resize();onresize=resize;
S.background=new T.Color(0xb4e3f4);S.fog=new T.FogExp2(0xfff2da,.047);
S.add(new T.HemisphereLight(0xfff9ed,0xb6b997,1.66));let sun=new T.DirectionalLight(0xffebc6,2.05);sun.position.set(-8,13,6);S.add(sun);let rim=new T.DirectionalLight(0xfff2cd,1.2);rim.position.set(2,4,-8);S.add(rim);
let seed=83;function rand(){return(seed=seed*16807%2147483647)/2147483647}const rr=(a,b)=>a+(b-a)*rand(),pick=a=>a[Math.floor(rand()*a.length)],cl=x=>max(0,min(1,x)),ease=x=>cl(x)**2*(3-2*cl(x));
function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
const group=(p,...a)=>add(p,new T.Group(),...a),ball=new T.SphereGeometry(1,18,12),bud=new T.SphereGeometry(1,7,5),cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,20),rod=new T.CylinderGeometry(1,1,1,7),mats=new Map();
function mat(c){if(c.isMaterial)return c;if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.42}));return mats.get(c)}
function mesh(p,g,c,x,y,z,a=1,b=a,d=a){let o=add(p,new T.Mesh(g,mat(c)),x,y,z);o.scale.set(a,b,d);return o}
const ell=(p,c,...a)=>mesh(p,ball,c,...a),box=(p,c,...a)=>mesh(p,cube,c,...a),cy=(p,c,x,y,z,r,h)=>mesh(p,cyl,c,x,y,z,r,h,r);
function span(p,c,a,b,r,g=cyl){let d=b.clone().sub(a),o=mesh(p,g,c,...a.clone().lerp(b,.5).toArray(),r,d.length(),r);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
function curve(p,c,r,...points){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>V(...a))),12,r,6,false),c,0,0,0)}
function ring(p,c,x,y,z,r,w){let o=mesh(p,new T.TorusGeometry(r,w,8,48),c,x,y,z);o.rotation.x=pi/2;return o}
function blade(petal){
 let pos=[],idx=[],n=petal?4:7;
 for(let j=0;j<=n;j++){let u=j/n,w=Math.pow(max(.001,sin(u*pi)),petal?.43:.78)*(petal?.55+.8*u:1);
 for(let i=-1;i<=1;i++){pos.push(i*w,u,(petal?.38*u*u:.16*sin(pi*u))-.12*i*i*w);let k=j*3+i+1;if(j&&i>-1)idx.push(k-4,k-3,k,k-4,k,k-1)}}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g}
const leaf=blade(false),petal=blade(true),iv=0xffe7b9,green=0x609c28,lime=0xb8ed49,dark=0x282333,bronze=0x855441,gold=0xffbd54,pink=0xff89a3,glow=new T.MeshBasicMaterial({color:0xcaff60});
function sprig(p,c,x,y,z,w,h,angle,tilt=0){let o=mesh(p,leaf,c,x,y,z,w,h,h);o.material.side=T.DoubleSide;o.rotation.set(tilt,0,angle,'ZXY');return o}
function shadow(p,x,z,w,d,opacity=.5){let cv=document.createElement('canvas');cv.width=cv.height=64;let ctx=cv.getContext('2d'),g=ctx.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'#171326');g.addColorStop(.6,'#17132688');g.addColorStop(1,'#17132600');ctx.fillStyle=g;ctx.fillRect(0,0,64,64);let o=mesh(p,new T.PlaneGeometry(),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,opacity,depthWrite:false}),x,.012,z,w,d,1);o.rotation.x=-pi/2;return o}
function robot(x){
 let base=group(S,x,0,8.65),body=group(base,0,1.04,0),head=group(body,0,.76,0),wheels=[],eyes=[],arms=[];
 shadow(base,.09,0,1.68,1.04,.66);
 ell(head,green,0,0,0,.466,.378,.416);ell(head,iv,0,-.055,.166,.425,.29,.302);
 for(let s of [-1,1]){
 ell(head,iv,s*.16,.016,.244,.25,.244,.203);
 let ear=group(head,s*.447,-.119,0);ear.scale.set(1.13,1.12,1.12);ear.rotation.z=-s*1.12;ear.rotation.y=s*.12;
 ell(ear,0x416d21,0,0,0,.105,.12,.118);
 sprig(ear,0x83bd2c,0,0,0,.174,.495,0);
 curve(ear,lime,.007,[0,0,.008],[0,.235,.083],[0,.485,.006]);
 for(let j of [-1,1])for(let y of [.11,.225])curve(ear,lime,.003,[0,y,.081],[j*.077,y+.055,.072],[j*.13,y+.12,.041]);
 let eye=group(head,s*.197,-.04,.443);eye.rotation.y=s*.39;
 for(let i=0;i<6;i++)ell(eye,pink,.085*sin(i*pi/3),.085*cos(i*pi/3),-.003,.061,.06,.03);
 let pupil=group(eye);eyes.push(pupil);ell(pupil,0x160e24,0,0,.028,.064,.068,.043);ell(pupil,0xffffff,-.018,.024,.067,.014);
 curve(eye,bronze,.005,[-.045,.173,-.052],[0,.189,-.058],[.044,.174,-.056]);
 ell(head,0xffab94,s*.273,-.15,.373,.042,.018,.015);
 sprig(head,lime,0,.388,0,.086,.249,-s*1.08,.14);
 sprig(head,iv,0,.191,.415,.034,.124,-s*.63,-.58);
 }
 let mouth=curve(head,bronze,.008,[-.053,-.156,.448],[0,-.171,.445],[.053,-.156,.448]);
 cy(head,green,0,.388,0,.019,.078);let crest=mesh(head,new T.ConeGeometry(.067,.13,16),green,0,.172,.37);crest.rotation.x=pi-.69;
 cy(body,dark,0,.37,0,.082,.17);ell(body,green,0,.202,0,.267,.221,.184);cy(body,dark,0,-.043,0,.121,.19);ell(body,green,0,-.146,0,.185,.135,.128);
 for(let s of [-1,1]){
 curve(body,iv,.022,[0,-.221,.092],[s*.095,-.153,.125],[s*.173,-.086,.05]);
 curve(body,iv,.018,[0,-.016,.083],[s*.092,.044,.14],[s*.205,.091,.102]);
 curve(body,bronze,.029,[s*.19,.09,.121],[s*.18,.358,.143],[s*.172,.397,-.09],[s*.19,.24,-.32]);box(body,gold,s*.19,.265,.153,.064,.05,.025);
 let leg=group(base,s*.22,0,0);ell(leg,dark,-s*.065,.86,0,.104);
 ell(leg,green,-s*.034,.729,0,.122,.211,.124).rotation.z=s*.21;
 ell(leg,dark,0,.55,0,.084);ell(leg,iv,0,.58,.079,.061,.074,.04);ell(leg,bronze,0,.58,.114,.029,.043,.013);
 ell(leg,green,s*.025,.408,0,.119,.166,.145);ell(leg,iv,s*.044,.334,0,.152,.073,.228);
 let wheel=group(leg,s*.044,.212,0);wheels.push(wheel);
 for(let [c,r,w] of [[dark,.21,.175],[lime,.183,.181],[green,.165,.19]])cy(wheel,c,0,0,0,r,w).rotation.z=pi/2;
 for(let a of [-1,1]){let side=group(wheel,a*.097,0,0);side.rotation.y=a*pi/2;for(let j of [-1,1])sprig(side,lime,0,-.081,0,.04,.185,j*.55)}
 shadow(base,s*.264,0,.42,.55,.95);
 let upper=group(body,s*.293,.262,0);ell(upper,green,0,0,0,.102,.128,.114);cy(upper,iv,0,-.155,0,.049,.231);
 let fore=group(upper,0,-.275,0);ell(fore,dark,0,0,0,.064);ell(fore,green,0,-.136,0,.071,.146,.073);cy(fore,iv,0,-.248,0,.056,.045);
 let hand=group(fore,0,-.295,0);ell(hand,dark,0,0,0,.045);ell(hand,iv,0,-.062,0,.063,.07,.04);
 for(let i=-1;i<=1;i++)for(let j=0;j<2;j++)ell(hand,iv,i*.04,-.137-j*.051+.011*Math.abs(i),j*.012,.019,.029,.022);
 ell(hand,iv,-s*.079,-.098,.021,.023,.055,.022).rotation.z=-s*.45;
 arms.push({upper,fore,hand,s})}
 ell(body,0x396c1e,0,.207,.154,.125,.125,.051);ell(body,0x91d926,0,.207,.191,.099,.099,.036);
 for(let s of [-1,1])sprig(body,glow,0,.154,.228,.026,.094,s*.64);
 let pot=group(body,.132,.217,-.369);cy(pot,green,0,0,0,.156,.203);for(let y of [-.091,.09])cy(pot,iv,0,y,0,.174,.052);cy(pot,bronze,0,.12,0,.141,.016);
 for(let i=0;i<7;i++){let g=group(pot);g.rotation.y=i*2.4;sprig(g,lime,0,.12,0,.037,.175+i*.012,.6+i*.08)}
 return {base,body,head,mouth,eyes,wheels,arms}}
const bots=[robot(-1.18),robot(1.18)];
// Garden geometry is batched by shape to keep the petal count independent of draw calls.
let batches=new Map(),tmp=new T.Object3D(),up=V(0,1,0),grass=[0x427838,0x729934,0x78ac40,0x326d42,0x94be48],stone=0xffdaa2,rail=0x205551;
function stamp(g,c,x,y,z,w,h=w,d=w,rx=0,ry=0,rz=0){
 if(!batches.has(g))batches.set(g,[]);tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(rx,ry,rz,'YXZ');tmp.updateMatrix();batches.get(g).push([tmp.matrix.clone(),new T.Color(c)])}
function flush(parent=S){
 for(let [g,arr] of batches){let o=new T.InstancedMesh(g,new T.MeshLambertMaterial({side:g===leaf||g===petal?T.DoubleSide:T.FrontSide}),arr.length);
 arr.forEach(([m,c],i)=>{o.setMatrixAt(i,m);o.setColorAt(i,c)});parent.add(o)}batches.clear()}
function stick(a,b,c,w){let v=b.clone().sub(a),m=new T.Matrix4().compose(a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(up,v.clone().normalize()),V(w,v.length(),w));if(!batches.has(rod))batches.set(rod,[]);batches.get(rod).push([m,new T.Color(c)])}
box(S,0x669544,0,-.135,0,160,.2,160);
const paint=[0xe3c49c,0xf4d7af,0xedd1ac,0xefd6b2,0xeecb9c];
for(let x=-8;x<=8;x++)for(let z=-11;z<=10;z++)if((Math.abs(x)<=6&&Math.abs(z)<=8&&(Math.abs(x)>=4||Math.abs(z)>=6))||(Math.abs(x)<=3&&z>=8)){
 for(let i of [-1,1]) stamp(cube,pick(paint),x,-.047,z+i*.25,.994,.094,.493)}
for(let s of [-1,1]){
 for(let z=-8;z<=8;z++)for(let x of [3.53,6.48])if(x>4||Math.abs(z)<6)stamp(cube,stone,s*x,.026,z,.12,.078,.98);
 for(let x=-3;x<=3;x++)stamp(cube,stone,x,.023,s*5.51,.98,.07,.12);
}
let palettes=[[0xc7144b,0xff4573,0xff8a96],[0x593dcc,0xb079ee,0x7954ba],[0xff8d24,0xffce27,0xffb318],[0xfffaf3,0xffe4d4,0xffc3ec],[0xe73799,0xff80d1,0xffb5ed],[0x507fec,0x78b3f6,0xb796f6]];
function flower(x,y,z,h,k,size){
 let a=rr(0,tau),dx=rr(-.1,.1),dz=rr(-.1,.1),c=pick(palettes[k]),n=[9,5,13,9,6,5][k];
 stick(V(x,y,z),V(x+dx,y+h,z+dz),0x39703a,.009);
 for(let j=0;j<5;j++)stamp(leaf,pick(grass),x+dx*j*.14,y+j*h*.14,z+dz*j*.14,.04+size*.16,.17+size*.56,.2,rr(.6,1.48),a+j*2.4);
 x+=dx;y+=h;z+=dz;
 if(k===1){for(let l=0;l<6;l++)for(let i=0;i<3;i++){let u=l*3+i*2.094;stamp(bud,pick(palettes[1]),x+.034*cos(u),y+.046*l,z+.034*sin(u),.042-l*.003,.053,.042)}return}
 let tilt=rr(.86,1.7);
 for(let layer=0;layer<(k===0?3:k===4?2:1);layer++)
 for(let i=0;i<n;i++){let u=i*tau/n+a+layer*1.5,r=size*(1-layer*.18);
 stamp(petal,layer===2?palettes[k][0]:i%4?c:palettes[k][1],x,y+layer*.018,z,r*(k===2?.18:k===3?.24:.46),r,r,(k===0?1.28:k===4?.84:1.59)-layer*.37+.32*cos(u-a)+rr(-.13,.13),u)}
 stamp(bud,k===2?0x833c1f:0xffb92a,x,y+.027,z,size*.34,size*.26,size*.34)}
function bed(x,z,k,scale=1,ang=0){
 let point=(a,r)=>{let rad=(1.52+[.09,.24,.16,.19,.24,.11][k]*cos(a*[5,3,6,4,5,8][k]))*scale*r,u=rad*cos(a),v=rad*sin(a)*(k%2?1.47:1.13);return[x+u*cos(ang)-v*sin(ang),z+u*sin(ang)+v*cos(ang)]};
 shadow(S,x,z,4*scale,4.8*scale,.36);
 for(let i=0;i<54;i++){let [X,Z]=point(i*tau/54,1);stamp(bud,i%2?0xf1ca91:0xe6b782,X,.066,Z,.145*scale,.125,.154*scale);stamp(bud,0x60402b,(X+x)/2,.018,(Z+z)/2,.84*scale,.11,.86*scale)}
 for(let i=0;i<Math.floor(126*scale);i++){let r=Math.sqrt(rand()),[X,Z]=point(rr(0,tau),r*.94);
 stamp(bud,pick(grass),X,.19,Z,.21,.2,.212);flower(X,.2,Z,rr(.25,.53)+.55*(1-r),r>.83?(k+3)%6:k,rr(.105,.198))}
 flush()}
for(let s of [-1,1])for(let j=0;j<3;j++)bed(s*8.15,(j-1)*5.25,s<0?j:5-j);
for(let s of [-1,1]){bed(s*1.68,3.64,s<0?1:4,.87,pi/2);bed(s*1.68,-3.64,s<0?2:0,.87,pi/2);bed(s*4.5,-10.6,s<0?3:5,1.2,pi/2)}
bed(0,-10.48,4,1.12,pi/2);
for(let i=0;i<3400;i++){let x=rr(-15,15),z=rr(-15,15);if((Math.abs(x)<6.6&&Math.abs(z)<8.56||Math.abs(x)<3.6&&z>8)&&!(Math.abs(x)<3.4&&Math.abs(z)<5.4))continue;
 stamp(leaf,pick(grass),x,-.04,z,.026,rr(.09,.27),.16,rr(0,.9),i);if(i%5===0)stamp(bud,pick([0xfffaf3,0xffda66,0xff89aa]),x,.115,z,.045,.056,.045)}
for(let i=0;i<68;i++){
 let u=i*2.4,r=rr(14.5,26),x=cos(u)*r,z=sin(u)*r,h=rr(3,7),blossom=i%4===1;
 shadow(S,x,z,7,6);stamp(rod,0x77503a,x,h/2,z,.21,h,.21);
 for(let j=0;j<9;j++){let a=j*2.4,X=x+1.44*cos(a),Z=z+1.44*sin(a),Y=h+rr(-.52,1.25);
 stick(V(x,h*.53,z),V(X,Y,Z),0x78543b,.108);
 for(let k=0;k<5;k++)stamp(bud,blossom?pick([0xffaec6,0xf883a5,0xffd2d0]):pick(grass),X+rr(-.82,.82),Y+rr(-.88,.88),Z+rr(-.84,.84),rr(.78,1.48),rr(.77,1.27),1.06)}
}
flush();
for(let h=0;h<10;h++){
 for(let i=0;i<32;i++){
 let a=(h+i/32)*tau/10,r=rr(12.7,14.7),x=r*cos(a),z=r*sin(a);
 if(Math.abs(x)<6&&Math.abs(z)>9)z+=Math.sign(z)*1.25;
 let y=rr(.55,1.32);
 stamp(bud,pick([0x326548,0x498342,0x3b7643]),x,.48,z,1.04,y,1.15);
 for(let j=0;j<7;j++)stamp(bud,pick([0x548b38,0x67a047,0x357848]),x+rr(-.64,.64),y+rr(-.2,.45),z+rr(-.64,.64),.49,.44,.53);
 if(i%2===0)flower(x*.9,.09,z*.9,rr(.54,1.11),h%6,.179)
 }flush()}
// Fountain court
cy(S,stone,0,.18,0,2.06,.39);cy(S,0x59cbd0,0,.396,0,1.95,.04);ring(S,iv,0,.44,0,1.99,.095);cy(S,stone,0,1,0,.235,1.3);
for(let j of [0,1]){let y=1+j*.68;ell(S,stone,0,y,0,.94-j*.45,.18,.94-j*.45);ring(S,iv,0,y+.09,0,.86-j*.45,.066)}
let water=new T.MeshBasicMaterial({color:0xb6faff,transparent:true,opacity:.67}),jets=group(S);
for(let i=0;i<12;i++){let a=group(jets);a.rotation.y=i*tau/12;curve(a,water,.018,[0,1.82,0],[0,2.27,.36],[0,1.96,.89],[0,.41,1.49]);curve(a,water,.024,[0,1.13,.81],[0,1.05,1],[0,.42,1.18])}
for(let s of [-1,1]){
 for(let z of [-5,5]){let x=s*3.27;cy(S,rail,x,1.04,z,.047,2.1);cy(S,rail,x,.17,z,.125,.34);ell(S,iv,x,2.16,z,.164,.251,.164);cy(S,rail,x,2.38,z,.205,.058);ell(S,gold,x,2.47,z,.053)}
 let bench=group(S,s*2.94,0,0);for(let i=0;i<4;i++)box(bench,0xac602f,(i-1.5)*.14,.46,0,.126,.07,1.96);
 for(let i=0;i<3;i++)box(bench,0xb87541,-s*.275,.62+i*.14,0,.064,.118,1.96);
 for(let j of [-1,1])for(let d of [-1,1])box(bench,rail,j*.224,.22,d*.78,.06,.52,.07);
 shadow(bench,0,0,1.27,2.45);
 // Charging bays
 let dock=group(S,s*1.18,0,8.65);cy(dock,rail,0,.018,0,.83,.07);ring(dock,glow,0,.065,0,.766,.026);box(dock,rail,0,.69,.694,.99,1.38,.172);box(dock,iv,0,.88,.58,.86,.87,.1);
 for(let j=0;j<4;j++)box(dock,glow,0,.63+j*.15,.516,.57,.091,.029);
 for(let j of [-1,1])cy(dock,gold,j*.36,.25,.49,.052,.49);
}
for(let s of [-1,1]){cy(S,rail,s*2.54,1.6,9.23,.089,3.2);cy(S,iv,s*2.54,.24,9.23,.192,.48)}
for(let i=-6;i<=6;i++)box(S,rail,i*.435,3.23,8.89,.31,.1,1.91);
box(S,rail,0,3.13,9.23,5.83,.158,.17);
for(let i=0;i<125;i++){let x=rr(-2.94,2.94);stamp(bud,pick(grass),x,3.3,rr(8,9.8),.31,.22,.3);stamp(bud,pick(palettes[4]),x,rr(2.88,3.41),8.03,.092,.132,.089)}
flush();
const flies=[];
for(let i=0;i<32;i++){let b=group(S),wings=[],color=pick([0xff9f16,0x44cdff,0xff4796,0x9563ff,0xffe64f]);
 ell(b,dark,0,0,0,.012,.012,.07);
 for(let s of [-1,1]){let w=group(b);wings.push(w);for(let j of [-1,1]){let r=j<0?.063:.089;
 ell(w,dark,s*r,0,j*.053,r,.006,r*.78);ell(w,color,s*r,.001,j*.053,r*.8,.008,r*.63);ell(w,iv,s*r*1.53,0,j*.055,.012,.009,.014)}}
 flies.push({b,wings,x:i%2?8:-8,z:rr(-8,8)})}
// Work sites share a local coordinate system. +Z points from the wheels toward the bed.
const patches=[],bins=[],litter=[],timeline=[];
for(let s of [-1,1]){
 let bin=group(S,s*5,0,8.16);bins.push(bin);
 cy(bin,rail,0,.32,0,.325,.65);ring(bin,gold,0,.65,0,.328,.033);cy(bin,0x241d24,0,.653,0,.296,.013);
 for(let i=0;i<16;i++)cy(bin,0x52906b,.317*cos(i*pi/8),.329,.317*sin(i*pi/8),.022,.58);
 let lid=group(bin,0,.68,.34);cy(lid,rail,0,0,-.34,.364,.06);bin.lid=lid;
 shadow(bin,0,0,1.2,1.2);
 let trash=group(S,s*5,0,5.25);trash.rotation.y=s*pi/2;litter.push(trash);
 for(let i=0;i<12;i++){let a=group(trash,rr(-.48,.31),.022+(i%3)*.005,rr(.76,1.26));a.rotation.y=rr(0,tau);sprig(a,pick([0xbd5826,0xe1a12e,0x98532c,0xecc851]),0,0,0,.065,.189,0,1.52);span(a,bronze,V(),V(0,.013,.165),.004);a.home=a.position.clone()}
 for(let j=0;j<3;j++){
 let site=group(S,s*5,0,s<0?5.25-j*5.25:-5.25+j*5.25);site.rotation.y=pi/2*s;
 let tips=[],sick=[],wet=[];
 for(let i=0;i<4;i++){let x=-.485+.237*i,y=.919+.137*sin(i*4+j),z=1.09+.057*cos(i*5),root=V(x,.29,1.83),end=V(x,y,z);
 span(site,0x50772d,root,end,.021);let a=group(site,x,y,z);tips.push(a);
 span(a,0x888539,V(),V(.052,.375,-.133),.014);
 for(let n=0;n<5;n++){let d=n%2?1:-1;sprig(a,n%2?0x89b538:0x4e8929,n*.01,n*.068,-n*.024,.064,.205,d*1.01,-.39)}
 for(let n=0;n<7;n++){let u=.1+n*.125;
 let o=sprig(site,0x94702d,x,.29+u*(y-.29),1.83+u*(z-1.83),.094,.265,n%2?1.13:-1.13,-.31);o.material=o.material.clone();sick.push(o)}
 wet.push(ell(site,0x4b3223,x,.146,1.88,.213,.014,.28))}
 for(let n=0;n<27;n++){
 let xx=rr(-.78,.78);stamp(bud,pick(grass),xx,.266,rr(1.61,1.99),.178,rr(.22,.34),.2);
 if(n%2===0)flower(xx,.27,rr(1.6,1.93),rr(.31,.52),s<0?2-j:5-j,.123)}
 flush(site);patches.push({site,tips,sick,wet})}}
let t=0;
function event(kind,d,x,z,yaw,zone,index=0){timeline.push({t,d,kind,x,z,yaw,zone,index});t+=d}
for(let i of [0,1]){
 let s=i?1:-1,X=s*5,A=s*pi/2;
 event('drive',2,s*1.18,7,pi,'Charging pavilion');event('drive',3.25,X,7,A,'Garden promenade');
 for(let j=0;j<3;j++){
 let idx=i*3+j,z=5.25*(1-j)*-s,name=['Sunflower terrace','Lavender walk','Rose parterre','Blue star meadow','Dahlia court','Moon daisies'][idx];
 event('drive',j===0?(i?9.4:2):4.25,X,z,i&&j?0:pi,name);event('turn',1,X,z,A,name);
 event('trim',6.4,X,z,A,name,idx);
 event('care',4.8,X,z,A,name,idx);event('water',5.3,X,z,A,name,idx);
 if(z===5.25)event('sweep',6,X,z,A,name,i)}
 if(!i){event('drive',2.2,X,-7,pi,'North walk');event('drive',4.25,0,-7,pi/2,'Lotus overlook');event('drive',4.3,X,-7,-pi/2,'North walk');event('drive',9.4,X,7,0,'Compost run')}
 else event('drive',2,X,7,0,'Compost run');
 event('turn',1,X,7,0,'Compost station');event('dump',4.6,X,7,0,'Compost station',i);
 event('drive',3.5,s*1.18,7,-A,'Returning to base');event('drive',2.75,s*1.18,8.65,0,'Charging pavilion');event('turn',1.5,s*1.18,8.65,-A,'Charging pavilion');
 event(i?'done':'swap',i?5:6,s*1.18,8.65,-A,'Charging pavilion')}
const duration=t,swap=timeline.find(e=>e.kind==='swap'),handoff=swap.t+swap.d,tasks=timeline.filter(e=>['water','care','trim','dump','sweep'].includes(e.kind));
const titles={drive:'On the move',turn:'Getting into position',trim:'Pruning stray shoots',care:'Applying plant treatment',water:'Watering the roots',sweep:'Collecting fallen leaves',dump:'Emptying the leaf collector',swap:'Changing shifts',done:'Garden care complete'};
let tool=group(S),scissors=group(tool),nozzle=group(tool),vac=group(tool),jaws=[];
cy(scissors,bronze,0,0,0,.055,.06);
for(let s of [-1,1]){let jaw=group(scissors);jaws.push(jaw);ell(jaw,0xe3ece8,0,0,.068,.029,.016,.181);ell(jaw,0xff762a,0,0,-.149,.038,.026,.094)}
span(nozzle,rail,V(0,0,-.218),V(0,0,.046),.052);span(nozzle,gold,V(),V(0,0,.095),.075);
let wand=span(vac,rail,V(0,0,-.49),V(),.041);box(vac,green,0,0,0,.304,.095,.141);box(vac,dark,0,-.043,0,.318,.03,.157);
let pack=group(S);cy(pack,rail,0,0,0,.196,.376);cy(pack,green,0,0,0,.202,.243);ring(pack,gold,0,.184,0,.19,.018);
let droplets=Array.from({length:112},()=>mesh(S,bud,water,0,0,0,.013)),mist=new T.MeshBasicMaterial({color:0xd6ff85,transparent:true,opacity:.61});
let rain=Array.from({length:48},()=>mesh(S,bud,water,0,0,0,.027));
// A single cached sun map adds contact and leaf shadows without redrawing the whole park.
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-15,right:15,bottom:-15,top:15,near:.1,far:46});sun.shadow.camera.updateProjectionMatrix();
sun.shadow.normalBias=.018;sun.shadow.bias=-.00026;
S.traverse(o=>{if(o.isMesh&&!o.material.transparent){o.receiveShadow=true;if(o.isInstancedMesh||o.parent===S&&o.position.y>.15)o.castShadow=true}});
for(let b of bots)b.base.traverse(o=>o.castShadow=false);
R.shadowMap.needsUpdate=true;
let time=0,running=false,started=false,rate=1,muted=false,lastEvent,mode=0,dist=3.9,az=.52,el=.36,drag,prevTime=0;
const voice=new Audio('request.mp3'),reply=new Audio("reply.mp3");let ac,noise,hum,vol;
function tone(f,d,v=.04,end=f){if(!ac||muted)return;let a=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;a.frequency.setValueAtTime(f,n);a.frequency.exponentialRampToValueAtTime(end,n+d);a.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);a.start();a.stop(n+d)}
function initSound(){ac=new AudioContext();let buf=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),ch=buf.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=rr(-1,1);
 let src=ac.createBufferSource(),filter=ac.createBiquadFilter();filter.type='lowpass';filter.frequency.value=1350;src.buffer=buf;src.loop=true;noise=ac.createGain();noise.gain.value=0;src.connect(filter).connect(noise).connect(ac.destination);src.start();hum=ac.createOscillator();hum.frequency.value=117;vol=ac.createGain();vol.gain.value=0;hum.connect(vol).connect(ac.destination);hum.start()}
function local(o,x,y,z){return o.localToWorld(V(x,y,z))}
function angle(a,b){return Math.atan2(sin(b-a),cos(b-a))}
function pose(bot,tip,active,dt,drive,work,speaking){
 let {base,body,head,wheels,arms,eyes,mouth}=bot;
 body.position.y=1.04+.008*sin(time*3);head.rotation.x=work?(tip&&tip.y<.4?.46:.25):.042*sin(time*2);
 head.rotation.y=work?-.107:.13*sin(time*1.6);head.rotation.z=.04*sin(time*2.7);
 mouth.scale.y=1+(speaking?.155*Math.abs(sin(time*13)):0);
 for(let eye of eyes)eye.scale.y=.06+.94*cl(Math.abs(time%3.41-1.2)*11);
 for(let w of wheels)if(active&&drive)w.rotation.x+=dt*5.6;
 for(let {upper,fore,hand,s} of arms){
 upper.rotation.set(-.18,.04,s*(.56+.055*sin(time*3)));fore.rotation.set(-.15,0,s*.083);hand.rotation.x=0;
 if(s===-1&&work&&tip){let dir=body.worldToLocal(tip.clone()).sub(upper.position),r=dir.length(),stretch=max(1,r/.661);
 upper.scale.set(1,stretch,1);let theta=Math.acos(cl(r/(.67*stretch)));
 upper.quaternion.setFromUnitVectors(V(0,-1,0),dir.normalize());upper.rotateX(theta);fore.rotation.set(-theta*1.85,0,0);hand.rotation.x=theta*.85}
 else upper.scale.setScalar(1)
 }}
function simulate(dt){
 let e=timeline.find(a=>time<a.t+a.d)||timeline.at(-1),k=e.kind,q=cl((time-e.t)/e.d),who=time>=handoff?1:0,b=bots[who],other=bots[1-who],p=timeline[timeline.indexOf(e)-1],origin=V(p&&p.kind!=='swap'?p.x:who?1.18:-1.18,0,p&&p.kind!=='swap'?p.z:8.65),old=p&&p.kind!=='swap'?p.yaw:who?-pi/2:pi;
 let a=k==='drive'?ease((q-.14)/.86):ease(q);let prevPos=b.base.position.clone();
 b.base.position.copy(origin.lerp(V(e.x,0,e.z),a));b.base.rotation.y=old+angle(old,e.yaw)*ease(q/(k==='drive'?.24:1));
 other.base.position.set(who?-1.18:1.18,0,8.65);
 other.base.rotation.y=who?pi/2+pi/2*ease((time-handoff)/2):k==='swap'&&q>.12?pi+pi/2*ease((q-.12)*3):pi;
 for(let bot of bots){let d=bot.base.position.distanceTo(V(bot===bots[0]?-1.18:1.18,0,8.65));bot.base.position.y=.057*ease((1.03-d)*4)}
 let work=['trim','care','water','sweep','dump'].includes(k),cut=k==='trim',sweep=k==='sweep',dump=k==='dump',spray=k==='care'||k==='water',u=q*4,i=min(3,Math.floor(u)),f=u-i;
 let patch=patches[e.index],tip=patch.tips[i],x=-.48+.73*(.5-.5*cos(q*tau)),y=1.02,z=.83;
 if(cut){let v=patch.tips[max(0,i-1)].position.clone().lerp(tip.position,ease(f*3));x=v.x;y=.937+.137*(sin(max(0,i-1)*4+e.index%3)*(1-ease(f*3))+sin(i*4+e.index%3)*ease(f*3));z=v.z-.106}
 let trash=litter[who],item=trash.children[min(11,Math.floor(q*12))],j=item.parent.children.indexOf(item);
 if(sweep){let v=trash.children[max(0,j-1)].home.clone().lerp(item.home,ease((q*12-j)*1.7));x=v.x;y=.111;z=v.z}
 if(dump){x=-.21+.2*ease(q*3);y=1.1+.14*sin(q*pi);z=.72+.4*ease(q*3)}
 tool.position.copy(local(b.base,x,y,z));tool.rotation.y=b.base.rotation.y;
 scissors.visible=cut;vac.visible=sweep;nozzle.visible=spray;
 jaws.forEach((jaw,h)=>jaw.rotation.y=(h?1:-1)*(.028+.49*(1-ease((f-.37)*5)+ease((f-.7)*4))));
 let wrist=local(b.base,x,y,z-.161);
 if(sweep){wrist=local(b.base,x*.59,.81,.48);let dir=tool.worldToLocal(wrist.clone());wand.position.copy(dir).multiplyScalar(.5);wand.scale.y=dir.length();wand.quaternion.setFromUnitVectors(up,dir.normalize())}
 if(dump)wrist=local(b.base,x,y,z-.19);
 let speaking=k==='swap'&&q<.63;
 pose(b,wrist,true,0,false,work,speaking);if(dt&&k==='drive')for(let wheel of b.wheels)wheel.rotation.x+=prevPos.distanceTo(b.base.position)/.21;pose(other,null,false,dt,false,false,k==='swap'&&q>.66&&q<.87);
 pack.visible=(time>=timeline.find(v=>v.kind==='sweep'&&v.index===who).t&&time<timeline.find(v=>v.kind==='dump'&&v.index===who).t+4.6);
 pack.position.copy(dump?tool.position:local(b.base,-.212,1.147,-.334));pack.rotation.set(dump?2.56*sin(pi*ease((q-.1)*1.05)):0,b.base.rotation.y,0);
 bins.forEach((bin,h)=>bin.lid.rotation.x=dump&&h===who?1.75*min(ease(q*5),ease((1-q)*6)):0);
 for(let a of tasks){let r=(time-a.t)/a.d,P=patches[a.index];
 if(a.kind==='trim')P.tips.forEach((g,n)=>{let m=cl((r*4-n-.55)*2.1);g.visible=m<1;g.position.y=.919+.137*sin(n*4+a.index%3)-m*m*.64;g.rotation.x=-m*2});
 if(a.kind==='care')P.sick.forEach((o,n)=>o.material.color.set(0x94702d).lerp(new T.Color(0x68b83b),ease(r*1.6-n*.019)));
 if(a.kind==='water')P.wet.forEach(o=>o.scale.x=.005+.224*ease(r));
 if(a.kind==='sweep'){let h=a.index,g=litter[h],out=timeline.find(v=>v.kind==='dump'&&v.index===h),v=(time-out.t)/out.d;
 g.children.forEach((o,n)=>{let m=cl((r*12-n-.47)*2),w=cl((v-.29-n*.027)*4);o.position.copy(o.home);o.position.y+=m*.091;o.scale.setScalar(1-m);o.visible=m<1||w>0;
 if(w>0){let pt=V(out.x+.11*sin(n*5),1.16-.486*w*w,8.16+.126*cos(n*3));o.position.copy(g.worldToLocal(pt));o.scale.setScalar(.72);o.rotation.x=(1-w)*5}})}
 }
 droplets.forEach((o,n)=>{o.visible=spray;if(!spray)return;let m=(time*1.81+n*.618)%1,h=k==='care',w=h?.37:.17;
 o.material=h?mist:water;o.scale.setScalar(h?.013+m*.028:.014);o.position.copy(local(b.base,x+sin(n*34)*m*w,y+m*(h?.12:.55)-m*m*(h?.46:1.37)+cos(n*21)*m*w*.54,z+.095+m*(h?.61:.97)+sin(n)*.073*m))});
 rain.forEach((o,n)=>{let m=(time*1.1+n/48)%1,u=n*pi/6;o.position.set(sin(u)*1.51*m,1.82+2.45*m-3.84*m*m,cos(u)*1.51*m)});
 flies.forEach(({b,wings,x,z},n)=>{let l=time*.78+n*27;b.position.set(x+1.33*sin(l),1.36+.46*sin(l*1.74),z+1.03*cos(l));b.rotation.y=l+pi/2;wings.forEach((o,i)=>o.rotation.z=(i?1:-1)*(.42+.78*sin(time*19+n)))});
 let phrase=k==='swap'?(q<.63?'I need to recharge. Can you take over for me?':q>.66&&q<.94?'Okay!':''):'';
 if(phrase!==$('say').textContent&&running&&!muted){
 if(phrase.startsWith('I')){voice.currentTime=0;voice.play().catch(()=>{})}
 if(phrase==='Okay!'){tone(740,.12);reply.currentTime=0;reply.play().catch(()=>{})}}
 $('say').textContent=phrase;
 if(ac){let go=running&&!muted;
 noise.gain.setTargetAtTime(go?(sweep?.118:spray?.073:.009):0,ac.currentTime,.05);vol.gain.setTargetAtTime(go&&k==='drive'?.019:0,ac.currentTime,.08);
 if(go&&cut&&f>=.55&&f-dt/1.6<.55){tone(3250,.083,.074,289);tone(1700,.14,.031,880)}
 if(go&&Math.floor(time/7)!==Math.floor(prevTime/7))tone(2350,.25,.019,3890);
 if(go&&e!==lastEvent)tone(640,.16,.032,950)}
 let remaining=who?max(12,100-88*(time-handoff)/(duration-handoff-5)):max(12,100-88*time/swap.t);
 if(k==='swap')remaining=12+q*9;
 if(k==='done')remaining=12+88*q;
 let charge=who?min(100,12+(time-swap.t)*1.53):100;
 $('power').innerHTML='A &nbsp;<b>'+Math.round(who?charge:remaining)+'%</b> '+(who||k==='swap'?'⚡':'')+' &nbsp; · &nbsp; B &nbsp;<b>'+Math.round(who?remaining:100)+'%</b> '+(!who||k==='done'?'⚡':'');
 $('zone').textContent=(who?'B':'A')+'   /   '+e.zone;$('job').textContent=titles[k];$('count').textContent=tasks.filter(a=>time>=a.t+a.d).length+' / '+tasks.length+' tasks';$('line').style.width=100*time/duration+'%';
 camera(b,e,q,dt);lastEvent=e;prevTime=time
}
let look=V(),introTime=0;
function camera(bot,e,q,dt){
 let o=bot.base,k=e.kind,eye=local(o,2.68,1.7+.45*q,3.65),target=local(o,0,1.08,.08);
 if(k==='trim'){eye=local(o,-3.36+.92*q,1.53+.68*q,1.39);target=local(o,-.08,1.14,.76)}
 if(k==='care'||k==='water'){eye=local(o,k==='care'?3.12:-3.08,1.69+.81*q,1.59-q*.71);target=local(o,0,1.13,.96)}
 if(k==='sweep'){eye=local(o,-1.63,.38+.8*q,1.95);target=local(o,-.09,.382,.83)}
 if(k==='dump'){eye=local(o,2.94,2.04,2.05);target=local(o,0,1.13,.71)}
 if(k==='drive'||k==='turn'){
 let offset=V(2.21,1.43,3.53).applyAxisAngle(up,e.yaw);if(e.zone==='Compost run')offset.set(-2.59,1.88,-3.69);
 if(k==='turn')offset.set(2.8,1.49,2.85).applyAxisAngle(up,e.yaw);
 eye=target.clone().add(offset)}
 if(k==='swap'||k==='done'||e.zone==='Charging pavilion'||e.zone==='Returning to base'&&q>.65){target=V(0,1.17,8.49);eye=V(.51-q,1.64,3.46)}
 if(mode===0&&cam.aspect<1.42)eye.sub(target).multiplyScalar(1.42/cam.aspect).add(target);
 if(mode===1)eye=local(o,dist*cos(el)*sin(az),1+dist*sin(el),dist*cos(el)*cos(az)),target=local(o,0,1,0);
 S.fog.density=mode===2?.011:.047;if(mode===2)eye=V(0,30,10).multiplyScalar(max(1,1.19/cam.aspect)),target=V(0,0,.84);
 if(mode===3)eye=local(o,1.74,2.59,-3.75),target=local(o,0,1,.41);
 if(!started){bot=bots[0];bot.head.rotation.y=.105*sin(introTime*1.1);bot.head.rotation.z=.044*sin(introTime*1.9);for(let eye of bot.eyes)eye.scale.y=.06+.94*cl(Math.abs(introTime%3.76-1.6)*11);bot.base.position.set(-5,0,1.31);bot.base.rotation.y=.285;let small=cam.aspect<1.05;
 eye=V(-4.69+.25*sin(introTime*.31),1.5,small?6.53:5.48);target=V(small?-5:-5-min(1.32,cam.aspect*.71),small?.49:1.13,1.31)}
 let easeCam=!dt||!started||mode===1||e!==lastEvent?1:1-Math.exp(-dt*5);
 cam.position.lerp(eye,easeCam);look.lerp(target,easeCam);cam.lookAt(look)}
function frame(now){let dt=min(.2,(now-frame.last)/1000||0);frame.last=now;
 if(!started)introTime+=dt;
 if(running)time=min(duration,time+dt*(time>=swap.t-.4&&time<handoff?1:rate));
 if(running||!started||dirty){simulate(running?time-prevTime:0);R.render(S,cam);dirty=false}
 if(time===duration&&running){pausePlay();$('pause').textContent='Replay'}
 requestAnimationFrame(frame)}
let dirty=true;
function restart(){time=prevTime=0;lastEvent=null;running=true;voice.pause();reply.pause();$('pause').textContent='Pause';dirty=true}
function pausePlay(){if(time===duration&&!running){restart();return}running=!running;dirty=true;$('pause').textContent=running?'Pause':'Resume';if(!running){voice.pause();reply.pause()}else{if(lastEvent?.kind==='swap'&&time-swap.t<3.5&&!muted)voice.play();if(lastEvent?.kind==='swap'&&time-swap.t>3.96&&time-swap.t<4.94&&!muted)reply.play()}}
$('start').onclick=()=>{started=true;$('intro').style.display='none';$('hud').style.display='block';restart();initSound()};
$('pause').onclick=pausePlay;$('reset').onclick=restart;
$('sound').onclick=()=>{muted=!muted;reply.muted=voice.muted=muted;if(muted)reply.pause();$('sound').textContent=muted?'Sound off':'Sound on';dirty=true};
$('speed').onclick=()=>{rate=rate===4?1:rate*2;$('speed').textContent=rate+'×'};
$('view').onchange=()=>{mode=$('view').selectedIndex;lastEvent=null;dirty=true};
let canvas=R.domElement;canvas.onpointerdown=e=>{if(!started)return;drag=e;canvas.setPointerCapture(e.pointerId)};canvas.onpointerup=canvas.onpointercancel=()=>drag=null;
canvas.onpointermove=e=>{if(!drag)return;mode=$('view').selectedIndex=1;az-=(e.clientX-drag.clientX)*.009;el=min(1.5,max(-.17,el+(e.clientY-drag.clientY)*.008));drag=e;dirty=true};
canvas.onwheel=e=>{if(!started)return;mode=$('view').selectedIndex=1;dist=max(1.55,min(12,dist+e.deltaY*.004));dirty=true};
addEventListener('resize',()=>dirty=true);
addEventListener('keydown',e=>{if(e.code==='Space'&&started&&e.target.tagName!=='SELECT'){e.preventDefault();pausePlay()}});
requestAnimationFrame(frame)
