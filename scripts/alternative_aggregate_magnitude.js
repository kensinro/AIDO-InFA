// Matched draws from matched_label_simulation.js. New computation only; no additional draws.
let seed=987654321;
const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const bin=(n,p)=>{let x=0;for(let i=0;i<n;i++)x+=rand()<p;return x};
const scenarios=[[.2,.8,.05,0],[.2,.8,.05,.05],[.2,.8,.05,.2],[.1,.9,.02,.2]];
const results=[];
for (const [s,h,eta,outside] of scenarios) {
  let certificates=0,coverage=0,empty=0,old=0,global=0,sign=0,direct=0;
  const n=2000,m=400,a=.05/3,theta=h*(1-eta)+(1-h)*eta,truth=s*(2*theta-1);
  const rad=N=>Math.sqrt(Math.log(1/a)/(2*N));
  for(let r=0;r<1000;r++){
    const k=bin(n,s),p=bin(k,h);
    let err=0,win=0;
    for(let j=0;j<m;j++){const w=rand()<h,e=rand()<eta;err+=e;win+=w!==e;}
    const ge=bin(m,s*eta+(1-s)*outside);
    const sL=Math.max(0,k/n-rad(n)), hL=k?Math.max(0,p/k-rad(k)):0, etaU=Math.min(1,err/m+rad(m));
    const b=2*(hL-etaU)-1;
    const L=k?Math.max(-1,Math.min(sL*b,b)):-1;
    certificates+=L>0;coverage+=L<=truth;empty+=k===0;
    const dl=(2*p-k)/n-2*rad(n),su=Math.min(1,k/n+rad(n));
    old+=dl-2*su*etaU>0;global+=dl-2*Math.min(1,ge/m+rad(m))>0;
    sign+=k>0&&Math.max(0,p/k-Math.sqrt(Math.log(40)/(2*k)))-Math.min(1,err/m+Math.sqrt(Math.log(40)/(2*m)))>.5;
    direct+=win/m-Math.sqrt(Math.log(20)/(2*m))>.5;
  }
  results.push({s,h,eta,outside,truth,certificates,coverage,empty,old,global,sign,direct});
}
console.log(JSON.stringify(results,null,2));
