/* Original pixel sprites. Render every pose from the same model, with integer coordinates. */
() => {
let seed=582,rand=()=>((seed=seed*16807%2147483647)/2147483647),R=n=>Math.floor(rand()*n),pick=a=>a[R(a.length)]
let files={},c,g
function start(w,h){c=document.createElement('canvas');c.width=w;c.height=h;g=c.getContext('2d')}
function save(key){files[key]=c.toDataURL().split(',')[1]}
function box(x,y,w,h,k){g.fillStyle='#'+k;g.fillRect(Math.round(x),Math.round(y),w,h)}
function dot(x,y,k){box(x,y,1,1,k)}
function line(x,y,a,b,k){let n=Math.max(Math.abs(x-a),Math.abs(y-b),1);for(let i=0;i<=n;i++)dot(x+(a-x)*i/n,y+(b-y)*i/n,k)}
function oval(x,y,w,h,k){for(let i=-h;i<=h;i++){let a=Math.round(w*Math.sqrt(1-(i/(h+.3))**2));box(x-a,y+i,2*a+1,1,k)}}
const ink='292637',hair='423343',skin='ce774b',lit='ffa961',red='d44336',gold='ffc85a',shirt='39405a'
function basket(x,y){
 box(x-4,y,9,9,'553237');box(x-3,y+1,7,7,'ad6135')
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)box(x-3+i*2+j%2,y+2+j*2,2,1,'e69c48')
 box(x-5,y,11,2,'693c31');box(x-5,y,10,1,gold)
}
function rice(x,y){
 for(let i=-3;i<=3;i++){
 line(x-i,y,x+i*2,y-10,'ae642e')
 for(let j=0;j<5;j++)box(x+i*2+Math.sign(i)*Math.round(j/2),y-10-j+Math.abs(i),2,2,j%2?gold:'e99b31')
 dot(x+i*2,y-11,'ffed95')
 }
 box(x-3,y-4,7,2,red)
}
for(let load=0;load<2;load++){
start(120,128)
for(let d=0;d<4;d++)for(let f=0;f<5;f++){
 g.save();g.translate(12+24*f,32*d)
 if(d===3)g.scale(-1,1)
 let side=d%2,up=d===2,s=[0,1,0,-1,0][f],y=15+Math.abs(s),x=side?1:0
 function pack(){if(load)rice(side?-2:0,y+5);basket(side?-6:0,y-1)}
 if(!up)pack()
 for(let i of [-1,1]){
 let a=side?i*s*3-1:i*3-1,b=29-(i*s<0?2:0)
 box(a-1,22,4,b-21,ink);box(a,24,2,b-24,skin);box(a,b-1,3,1,lit)
 box(a-1,21,4,5,shirt);box(a-1,25,4,1,ink)
 }
 box(-4,y-1,9,9,ink);box(-3,y,7,6,shirt)
 box(-4,y+6,9,2,red);box(-4,y+6,6,1,'ff8041');box(-4,y+7,2,3,red)
 for(let i of [-1,1]){
 if(side&&i===1)continue
 let a=side?-s*3-1:i*5-1
 box(a-1,y,4,6,ink);box(a,y,2,3,shirt);box(a-1,y+3,4,1,red);box(a,y+4,2,3,skin);dot(a,y+5,lit)
 }
 oval(x,y-6,6,6,ink);box(x-4,y-12,8,2,ink);box(x-2,y-14,3,2,ink);dot(x-3,y-14,hair)
 box(x-4,y-10,5,2,hair);box(x-5,y-9,2,2,'79504b');box(x-3,y-11,4,1,'79504b')
 if(!up){
 let a=side?1:-4
 box(a,y-6,side?6:9,5,skin);box(a+1,y-5,side?5:7,4,lit);box(a+1,y-1,side?4:6,1,skin)
 for(let j of side?[4]:[-2,2])box(j,y-5,1,2,ink)
 box(a,y-7,2,3,ink);dot(a+3,y-6,ink);box(a-1,y-4,2,2,skin)
 }else pack()
 g.restore()
}
save(load?'carry':'hero')
}
start(24,24);rice(12,21);save('rice')
start(16,16);basket(8,6);save('basket')
start(56,32)
box(3,18,50,11,'583237');oval(4,22,4,6,'a35d39')
for(let i=0;i<65;i++)box(8+R(39),19+R(9),R(7)+1,1,pick(['784238','984f35','412f35']))
box(4,13,46,8,'d8914a')
for(let x of [4,50])oval(x,17,4,4,'d8914a')
for(let x of [11,27,43]){oval(x,17,6,3,'f6bc65');oval(x,16,6,3,'723937');oval(x,17,5,2,'352437')}
save('mortar')
start(8,32);box(2,2,4,28,'673734');box(3,2,2,27,'d38749');for(let y of [1,23]){box(1,y,6,7,'854236');box(2,y,3,7,'d38749');box(2,y,1,6,gold)}save('pestle')
const leaf=['203650','25465a','2b5d59','437758','638f50','90a748','b4c653','ddda70']
function foliage(x,y,r,l){
 for(let i=0;i<r*r*1.7;i++){
 let a=rand()*6.283,t=Math.sqrt(rand()),u=Math.cos(a)*t,v=Math.sin(a)*t
 let k=leaf[Math.max(0,Math.min(7,l+Math.floor(-v*1.7-u*.65+rand()*1.7)))]
 box(x+u*r,y+v*r*.83,1+R(4),1+R(3),k)
 }
}
for(let n=0;n<4;n++){
 start(96,112)
 for(let x of [-18,-8,12,16])for(let j=0;j<4;j++)line(45+j,81,48+x,102+R(4),'493441')
 box(42,40,12,63,'392e42')
 for(let i=0;i<90;i++){let x=42+R(10);box(x,64+R(29),1,1+R(11),x<46?pick(['8c5542','bc7346']):'5e3a3b')}
 for(let i=0;i<7;i++){let u=R(47)-23;for(let j=0;j<4;j++)line(46+j,90,u+46+j,54,'483141')}
 for(let [x,y,r,l] of [[45,50,30,1],[23,57,17,2],[70,54,19,2],[33,44,23,3],[62,36,24,3],[42,24,23,4],[21,37,13,4],[50,44,12,4],[63,22,12,5],[34,18,14,5]])foliage(x+R(7)-3,y+R(7)-3,r,l-(n===2?2:n===1?1:0))
 save('tree'+n)
}
start(48,32);foliage(29,15,14,3);foliage(14,19,12,4);save('bush')
start(144,96)
box(16,43,112,43,'462e36')
for(let x=17;x<128;x+=3){box(x,58,2,26,pick(['88513b','9c603c','aa7046']));box(x,59,2,9,'68403b')}
for(let x of [15,45,74,98,125]){box(x,51,4,38,'542e32');box(x,59,1,28,'d18548')}
box(76,60,21,26,'251f32');box(74,83,26,4,'955135');box(73,87,28,3,'6d3732')
for(let i=0;i<48;i++){let a=Math.floor(i*.6);box(31-a,12+i,82+2*a,1,i>42?'683838':'b66032')}
for(let i=0;i<1700;i++){let y=R(40),x=32-Math.floor(y*.6)+R(80+Math.floor(y*1.2));line(x,y+12,x+(x<72?-4:4),y+19+R(5),pick(y<18?['ffcf70','e9a54c','be7138']:['9a4e32','de9143','f0ad53','ae6434']))}
box(26,10,92,4,'8e4836');box(26,10,92,1,'ffc668');save('house')
start(512,320)
for(let y=0;y<320;y++)for(let x=0;x<512;x++){
 let a=Math.sin(x*.029)+Math.sin(y*.047+x*.013)+Math.cos(x*.07-y*.09)*.25+rand()*.24
 let trail=Math.min(Math.abs(y-167-21*Math.sin(x*.022)),Math.hypot((x-209)*.85,y-110)*.37)
 dot(x,y,trail<19+a*4+rand()*4?pick(['c99461','cb9864','cb9864','d19e69']):['82934d','96a14f','a8ac54','b4b458','bebe64'][Math.max(0,Math.min(4,Math.floor(a+2)))])
}
for(let i=0;i<4200;i++){
 let x=R(512),y=R(320)
 if(Math.abs(y-167-21*Math.sin(x*.022))<24){box(x,y,1+R(5),1,pick(['b77c54','e2b67b']));continue}
 for(let j=0;j<3;j++)line(x+j,y,x+j*2-1,y-R(5),pick(['858e46','cad36a','9caa53','d1cc69']))
 if(R(18)===0)box(x,y-3,2,2,pick(['ffeaa1','fff5ce','e47a55']))
}
save('ground')
return files
}

