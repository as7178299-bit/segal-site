/* התפר בין שני המותגים: קצה מחוספס שנחשף בגירוד פעם אחת. בלי JavaScript נשאר תפר ישר ואלכסוני */
(()=>{const el=document.getElementById('dzAlva');if(!el)return;
const R=s=>()=>(s=s*16807%2147483647)/2147483647;
function draw(p){const W=el.offsetWidth,H=el.offsetHeight;if(!W||!H)return;const c=document.createElement('canvas'),d=Math.min(2,devicePixelRatio||1);c.width=W*d;c.height=H*d;const x=c.getContext('2d');x.scale(d,d);const r=R(29),n=240;let big=0;const pts=[];
 for(let i=0;i<=n;i++){const t=i/n;let o=(r()-.5)*3.2+Math.sin(t*7.5)*8;if(r()<.04)big=3+Math.floor(r()*5);if(big>0){o-=6*Math.sin(Math.PI*big/8);big--}pts.push([t,o])}
 x.beginPath();
 if(!matchMedia('(max-width:820px)').matches){x.moveTo(0,0);const lim=p*H;let last=0;for(const[t,o]of pts){const y=H*t;if(y>lim)break;x.lineTo(W*(.535-.07*t)+o,y);last=y}x.lineTo(0,last)}
 else{x.moveTo(0,H);const lim=p*W;let lx=0;for(const[t,o]of pts){const X=W*t;if(X>lim)break;x.lineTo(X,H*(.56-.03*t)+o*.8);lx=X}x.lineTo(lx,H)}
 x.closePath();x.fill();const u='url('+c.toDataURL()+')';el.style.webkitMaskImage=el.style.maskImage=u;el.style.webkitMaskSize=el.style.maskSize='100% 100%';el.classList.add('seam')}
let done=matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver'in window);
if(done)draw(1);else{draw(0);new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();const t0=performance.now(),D=1100;(function f(t){const k=Math.min(1,(t-t0)/D);draw(1-Math.pow(1-k,3));if(k<1)requestAnimationFrame(f);else done=true})(t0)},{threshold:.35}).observe(el)}
let tm;addEventListener('resize',()=>{clearTimeout(tm);tm=setTimeout(()=>{if(done)draw(1)},150)})})();
