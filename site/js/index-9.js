/* חלון ההנהלה של אור הספר: המספרים נספרים מאפס והטבעת והפסים מתמלאים, פעם אחת כשהכרטיס נכנס למסך */
(()=>{const d=document.querySelector('.dw');if(!d||matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver'in window))return;
const nums=[...d.querySelectorAll('[data-n]')],fmt=n=>n.toLocaleString('en-US');
const put=(el,v)=>{el.textContent=(el.dataset.p||'')+fmt(v)+(el.dataset.s||'')};
d.classList.add('armed');nums.forEach(el=>put(el,0));
new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();
  requestAnimationFrame(()=>{d.classList.remove('armed');const t0=performance.now(),D=1600;
    (function f(t){const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);nums.forEach(el=>put(el,Math.round(+el.dataset.n*e)));if(k<1)requestAnimationFrame(f)})(t0)})
},{threshold:.45}).observe(d)})();
