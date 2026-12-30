let seed=987654321;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};const bin=(n,p)=>{let x=0;for(let i=0;i<n;i++)x+=rand()<p;return x};
const a=.05/3,n=2000,m=400,R=1000;let out=[];
for(const [s,h,eta,outside] of [[.2,.8,.05,0],[.2,.8,.05,.05],[.2,.8,.05,.2],[.1,.9,.02,.2]]){
let truth=s*(2*h-1)*(1-2*eta),cover=0,cert=0,gcert=0,gcover=0;
for(let r=0;r<R;r++){let k=bin(n,s),p=bin(k,h),dh=(2*p-k)/n,su=Math.min(1,k/n+Math.sqrt(Math.log(1/a)/(2*n))),eu=Math.min(1,bin(m,eta)/m+Math.sqrt(Math.log(1/a)/(2*m))),gu=Math.min(1,bin(m,s*eta+(1-s)*outside)/m+Math.sqrt(Math.log(1/a)/(2*m))),dl=dh-Math.sqrt(2*Math.log(1/a)/n),L=dl-2*su*eu,G=dl-2*gu;cover+=L<=truth;cert+=L>0;gcert+=G>0;gcover+=G<=truth}out.push({s,h,eta,outside,truth,cover,cert,gcert,gcover})}console.log(out)
