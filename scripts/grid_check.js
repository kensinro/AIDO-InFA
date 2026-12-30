let n=0,groups=new Map();const N=20;
for(let p=0;p<=N;p++)for(let m=0;m<=N-p;m++)for(let x=0;x<=p;x++)for(let y=0;y<=m;y++)for(let z=0;z<=N-p-m;z++)for(let e=x+y+z;e<=N;e++){
let d=p-m,t=d-2*x+2*y,L=d-2*Math.min(e,p),U=d+2*Math.min(e,m);
if(t<L||t>U)throw Error("violation");
let k=[p,m,e].join(","),g=groups.get(k)||[Infinity,-Infinity];g[0]=Math.min(g[0],t);g[1]=Math.max(g[1],t);groups.set(k,g);n++}
let tight=0,cert=0;for(const [k,g] of groups){const [p,m,e]=k.split(",").map(Number);const d=p-m,L=d-2*Math.min(e,p),U=d+2*Math.min(e,m);if(g[0]!==L||g[1]!==U)throw Error("not sharp");if(L>0)cert++;if(L>Math.max(-N,d-2*e)||U<Math.min(N,d+2*e))tight++}
console.log({n,groups:groups.size,tight,cert});
